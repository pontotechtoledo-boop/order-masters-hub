import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { MAX_REMINDERS_PER_SEND } from "@/lib/purchase-reminders";
import type { ReminderCandidate, ReminderResult } from "@/lib/purchase-reminders.server";
export type { ReminderCandidate, ReminderResult };

async function isPlatformOwner(supabase: any): Promise<boolean> {
  const { data, error } = await supabase.rpc("is_platform_owner");
  if (error) throw new Error("Não foi possível confirmar seu acesso.");
  return Boolean(data);
}

export const listPurchaseReminders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    if (!(await isPlatformOwner(context.supabase))) return { allowed: false, gmailConnected: false, candidates: [] as ReminderCandidate[] };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { loadReminderCandidates } = await import("@/lib/purchase-reminders.server");
    return { allowed: true, gmailConnected: Boolean(process.env["GOOGLE_MAIL_API_KEY"]), candidates: await loadReminderCandidates(supabaseAdmin) };
  });

const sendInput = z.object({
  purchaseIds: z.array(z.string().uuid()).min(1).max(MAX_REMINDERS_PER_SEND),
  confirmed: z.literal(true),
});

export const sendPurchaseReminders = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value) => sendInput.parse(value))
  .handler(async ({ data, context }) => {
    if (!(await isPlatformOwner(context.supabase))) return { allowed: false, results: [] as ReminderResult[] };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { deliverReminder, reminderOperations } = await import("@/lib/purchase-reminders.server");
    const operations = reminderOperations(supabaseAdmin);
    const results: ReminderResult[] = [];
    for (const id of new Set(data.purchaseIds)) results.push(await deliverReminder(id, operations));
    return { allowed: true, results };
  });
