import type { SupabaseClient } from "@supabase/supabase-js";
import { AUTOMATIC_REMINDERS_BATCH_SIZE, REMINDER_DELAY_MS, REMINDER_SUBJECT, isReminderCandidate, isReminderDue, reminderHtml, reminderPlainText, type PurchaseReminderRow } from "./purchase-reminders";
import { ReminderDeliveryError, sendGmailReminder } from "./gmail-reminders.server";
import { reminderUnsubscribeUrl } from "./reminder-unsubscribe.server";

export type ReminderCandidate = { id: string; email: string; fullName: string; company: string; createdAt: string };
export type ReminderResult = { id: string; ok: boolean; message: string };
type Purchase = Omit<PurchaseReminderRow, "reminded_at">;
type DB = SupabaseClient<any>;
const columns = "id,email,full_name,company_name,status,environment,paid_at,created_at";
const normalized = (email: string) => email.trim().toLowerCase();
const emailPattern = (email: string) => normalized(email).replace(/[\\%_]/g, "\\$&");

// All checks are narrow per-email reads, never whole-table downloads.
export async function resolveReminderCandidate(db: DB, id: string): Promise<ReminderCandidate | null> {
  const { data: purchase, error } = await db.from("public_subscription_purchases").select(columns).eq("id", id).maybeSingle();
  if (error) throw new Error("Não foi possível conferir a compra.");
  if (!purchase || !isReminderCandidate({ ...purchase, reminded_at: null }) || !isReminderDue(purchase.created_at)) return null;
  const pattern = emailPattern(purchase.email);
  const [paid, canonical, history] = await Promise.all([
    db.from("public_subscription_purchases").select("id").eq("environment", "live").ilike("email", pattern).or("paid_at.not.is.null,status.in.(paid,activated)").limit(1),
    db.from("public_subscription_purchases").select("id").eq("environment", "live").ilike("email", pattern).order("created_at").order("id").limit(1),
    db.from("purchase_reminders").select("status,public_subscription_purchases!inner(email)").ilike("public_subscription_purchases.email", pattern).neq("status", "failed").limit(1),
  ]);
  if (paid.error || canonical.error || history.error) throw new Error("Não foi possível conferir pagamentos e lembretes anteriores.");
  if (paid.data?.length || history.data?.length || canonical.data?.[0]?.id !== purchase.id) return null;
  return { id: purchase.id, email: normalized(purchase.email), fullName: purchase.full_name, company: purchase.company_name, createdAt: purchase.created_at };
}

export async function loadReminderCandidates(db: DB): Promise<ReminderCandidate[]> {
  const { data, error } = await db.from("public_subscription_purchases").select(columns)
    .eq("environment", "live").in("status", ["pending", "revoked"]).is("paid_at", null)
    .lte("created_at", new Date(Date.now() - REMINDER_DELAY_MS).toISOString()).order("created_at", { ascending: false }).order("id").limit(100);
  if (error) throw new Error("Não foi possível consultar compras pendentes.");
  const result: ReminderCandidate[] = [];
  for (const purchase of (data ?? []) as Purchase[]) {
    const candidate = await resolveReminderCandidate(db, purchase.id);
    if (candidate) result.push(candidate);
    if (result.length === 30) break;
  }
  return result;
}

// A unique purchase claim prevents manual and scheduled requests sending together.
// Unknown outcomes stay blocked: Gmail has no idempotency key for messages/send.
export async function claimReminder(db: DB, id: string): Promise<boolean> {
  const { error } = await db.from("purchase_reminders").insert({ purchase_id: id, status: "processing", detail: "Envio reservado; não repetir sem confirmação." });
  if (!error) return true;
  if (error.code !== "23505") throw new Error("Não foi possível reservar o lembrete.");
  const retry = await db.from("purchase_reminders").update({ status: "processing", detail: "Nova tentativa manual após recusa confirmada." }).eq("purchase_id", id).eq("status", "failed").select("purchase_id").maybeSingle();
  if (retry.error) throw new Error("Não foi possível reservar uma nova tentativa.");
  return Boolean(retry.data);
}

export interface ReminderOperations {
  resolve(id: string): Promise<ReminderCandidate | null>;
  claim(id: string): Promise<boolean>;
  canSend(candidate: ReminderCandidate): Promise<boolean>;
  finish(id: string, status: string, messageId: string | null, detail: string): Promise<void>;
  send(candidate: ReminderCandidate): Promise<{ messageId: string }>;
}

export async function deliverReminder(id: string, operations: ReminderOperations): Promise<ReminderResult> {
  const candidate = await operations.resolve(id);
  if (!candidate || !(await operations.claim(candidate.id))) return { id, ok: false, message: "Compra paga, ainda não elegível ou lembrete já reservado/enviado." };
  try {
    if (!(await operations.canSend(candidate))) {
      await operations.finish(id, "skipped", null, "Compra paga ou contato descadastrado antes do envio.");
      return { id, ok: false, message: "Envio cancelado: compra paga ou contato descadastrado." };
    }
    const { messageId } = await operations.send(candidate);
    await operations.finish(id, "sent", messageId, "Aceito pelo Gmail.");
    return { id, ok: true, message: "Lembrete aceito pelo Gmail." };
  } catch (error) {
    const rejected = error instanceof ReminderDeliveryError && error.rejected;
    await operations.finish(id, rejected ? "failed" : "uncertain", null, rejected ? "Gmail recusou o envio; nova tentativa manual permitida." : "Envio não confirmado. Conferir Gmail antes de qualquer nova tentativa.");
    return { id, ok: false, message: rejected ? "O Gmail recusou o envio. Confira a conexão antes de tentar novamente." : "Envio não confirmado; bloqueado para evitar duplicação. Confira o Gmail." };
  }
}

export function reminderOperations(db: DB): ReminderOperations {
  return {
    resolve: (id) => resolveReminderCandidate(db, id),
    claim: (id) => claimReminder(db, id),
    canSend: async (candidate) => {
      const [paid, optedOut] = await Promise.all([
        db.from("public_subscription_purchases").select("id").eq("environment", "live").ilike("email", emailPattern(candidate.email)).or("paid_at.not.is.null,status.in.(paid,activated)").limit(1),
        db.from("purchase_reminders").select("purchase_id,public_subscription_purchases!inner(email)").eq("status", "unsubscribed").ilike("public_subscription_purchases.email", emailPattern(candidate.email)).limit(1),
      ]);
      if (paid.error || optedOut.error) throw new Error("Falha na última conferência; envio cancelado.");
      return !paid.data?.length && !optedOut.data?.length;
    },
    finish: async (id, status, messageId, detail) => {
      const { error } = await db.from("purchase_reminders").update({ status, provider_message_id: messageId, detail, sent_at: new Date().toISOString() }).eq("purchase_id", id).eq("status", "processing");
      if (error) throw new Error("Não foi possível registrar o resultado do envio.");
    },
    send: (candidate) => {
      const url = reminderUnsubscribeUrl(candidate.id);
      return sendGmailReminder({ to: candidate.email, subject: REMINDER_SUBJECT, text: reminderPlainText(candidate.fullName, url), html: reminderHtml(candidate.fullName, url), unsubscribeUrl: url });
    },
  };
}

export async function automaticReminderBatch(db: DB, input: { enabled: boolean; since: string }) {
  if (!input.enabled) return { enabled: false, processed: 0, sent: 0 };
  const { data, error } = await db.from("public_subscription_purchases")
    .select("id,purchase_reminders(purchase_id)").eq("environment", "live")
    .in("status", ["pending", "revoked"]).is("paid_at", null).is("purchase_reminders.purchase_id", null)
    .gte("created_at", input.since).lte("created_at", new Date(Date.now() - REMINDER_DELAY_MS).toISOString())
    .order("created_at").order("id").limit(AUTOMATIC_REMINDERS_BATCH_SIZE);
  if (error) throw new Error("Não foi possível consultar os lembretes automáticos.");
  const operations = reminderOperations(db);
  let sent = 0;
  for (const row of data ?? []) {
    const result = await deliverReminder(row.id, operations);
    if (result.ok) sent++;
    else {
      // Consume permanently ineligible attempts to avoid starving later purchases.
      const { error: markError } = await db.from("purchase_reminders").insert({ purchase_id: row.id, status: "skipped", detail: "Tentativa não elegível ou outra compra do mesmo contato já processada." });
      if (markError && markError.code !== "23505") throw new Error("Não foi possível registrar a tentativa ignorada.");
    }
  }
  return { enabled: true, processed: data?.length ?? 0, sent };
}