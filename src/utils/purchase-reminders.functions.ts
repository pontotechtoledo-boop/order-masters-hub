import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  MAX_REMINDERS_PER_SEND,
  REMINDER_SUBJECT,
  isReminderCandidate,
  reminderHtml,
  type PurchaseReminderRow,
} from "@/lib/purchase-reminders";

export type ReminderCandidate = {
  id: string;
  email: string;
  fullName: string;
  company: string;
  createdAt: string;
};

export type ReminderResult = { id: string; ok: boolean; message: string };

// O acesso é decidido no banco, pela tabela de proprietários da plataforma.
async function isPlatformOwner(supabase: any): Promise<boolean> {
  const { data, error } = await supabase.rpc("is_platform_owner");
  if (error) throw new Error("Não foi possível confirmar seu acesso.");
  return Boolean(data);
}

async function loadCandidates(supabaseAdmin: any): Promise<ReminderCandidate[]> {
  const [pending, paid, reminders] = await Promise.all([
    supabaseAdmin
      .from("public_subscription_purchases")
      .select("id,email,full_name,company_name,status,environment,paid_at,created_at")
      .eq("environment", "live")
      .in("status", ["pending", "revoked"]),
    supabaseAdmin.from("public_subscription_purchases").select("email").in("status", ["paid", "activated"]),
    supabaseAdmin.from("purchase_reminders").select("purchase_id,sent_at,status"),
  ]);
  if (pending.error) throw new Error("Não foi possível consultar as compras pendentes.");

  const paidEmails = new Set<string>((paid.data ?? []).map((row: any) => String(row.email).trim().toLowerCase()));
  // Só um envio bem-sucedido tira a pessoa da lista; uma falha pode ser tentada de novo.
  const reminded = new Map(
    (reminders.data ?? [])
      .filter((row: any) => row.status === "sent")
      .map((row: any) => [String(row.purchase_id), String(row.sent_at)]),
  );

  const rows: PurchaseReminderRow[] = (pending.data ?? []).map((row: any) => ({
    id: String(row.id),
    email: String(row.email),
    full_name: String(row.full_name ?? ""),
    company_name: String(row.company_name ?? ""),
    status: String(row.status),
    environment: String(row.environment),
    paid_at: row.paid_at ? String(row.paid_at) : null,
    created_at: String(row.created_at),
    reminded_at: reminded.get(String(row.id)) ?? null,
  }));

  return rows
    .filter((row) => isReminderCandidate(row, paidEmails))
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .map((row) => ({
      id: row.id,
      email: row.email,
      fullName: row.full_name,
      company: row.company_name,
      createdAt: row.created_at,
    }));
}

export const listPurchaseReminders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    if (!(await isPlatformOwner(context.supabase))) return { allowed: false, candidates: [] as ReminderCandidate[] };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    return { allowed: true, candidates: await loadCandidates(supabaseAdmin) };
  });

const sendInput = z.object({
  purchaseIds: z.array(z.string().uuid()).min(1).max(MAX_REMINDERS_PER_SEND),
});

export const sendPurchaseReminders = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value) => sendInput.parse(value))
  .handler(async ({ data, context }) => {
    if (!(await isPlatformOwner(context.supabase))) return { allowed: false, results: [] as ReminderResult[] };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { sendBrevoEmail } = await import("@/lib/brevo-email.server");

    // Reconfere a elegibilidade no servidor: a lista da tela pode estar desatualizada.
    const eligible = new Set((await loadCandidates(supabaseAdmin)).map((candidate) => candidate.id));
    const results: ReminderResult[] = [];

    for (const purchaseId of new Set(data.purchaseIds)) {
      if (!eligible.has(purchaseId)) {
        results.push({ id: purchaseId, ok: false, message: "Esta compra já foi paga ou já recebeu o lembrete." });
        continue;
      }
      const { data: purchase } = await supabaseAdmin
        .from("public_subscription_purchases")
        .select("id,email,full_name")
        .eq("id", purchaseId)
        .maybeSingle();
      if (!purchase) {
        results.push({ id: purchaseId, ok: false, message: "Compra não encontrada." });
        continue;
      }
      try {
        const { messageId } = await sendBrevoEmail({
          to: purchase.email,
          subject: REMINDER_SUBJECT,
          html: reminderHtml(purchase.full_name),
        });
        await supabaseAdmin
          .from("purchase_reminders")
          .insert({ purchase_id: purchaseId, provider_message_id: messageId, status: "sent" });
        results.push({ id: purchaseId, ok: true, message: "Lembrete enviado." });
      } catch (error) {
        const detail = (error instanceof Error ? error.message : "Falha desconhecida.").slice(0, 500);
        await supabaseAdmin.from("purchase_reminders").insert({ purchase_id: purchaseId, status: "failed", detail });
        results.push({ id: purchaseId, ok: false, message: detail });
      }
    }

    return { allowed: true, results };
  });
