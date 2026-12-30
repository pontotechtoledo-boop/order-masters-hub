import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";

const jobInput = z.object({ enabled: z.boolean(), since: z.string().datetime() }).strict();

export const Route = createFileRoute("/api/public/jobs/purchase-reminders")({
  staticData: { sitemap: false },
  server: { handlers: { POST: async ({ request }) => {
    const authFailure = await authenticateCronRequest(request);
    if (authFailure) return authFailure;
    const parsed = jobInput.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return new Response("Pedido inválido", { status: 400 });
    if (!parsed.data.enabled) return Response.json({ enabled: false, processed: 0, sent: 0 });
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { automaticReminderBatch } = await import("@/lib/purchase-reminders.server");
      return Response.json(await automaticReminderBatch(supabaseAdmin, parsed.data));
    } catch (error) {
      console.error("Purchase reminder job failed", error instanceof Error ? error.message : "Unknown failure");
      return new Response("Não foi possível concluir a verificação", { status: 500 });
    }
  } } },
});