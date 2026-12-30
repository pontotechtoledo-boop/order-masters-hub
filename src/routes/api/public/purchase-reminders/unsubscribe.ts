import { createFileRoute } from "@tanstack/react-router";
import { validReminderUnsubscribe } from "@/lib/reminder-unsubscribe.server";

function page(content: string) {
  return new Response(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Lembretes · Service Pro OS</title></head><body><main><h1>Service Pro OS</h1>${content}</main></body></html>`, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer", "Content-Security-Policy": "default-src 'none'; form-action 'self'; frame-ancestors 'none'" } });
}

function capability(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("purchase") ?? "";
  const token = url.searchParams.get("token") ?? "";
  return validReminderUnsubscribe(id, token) ? id : null;
}

export const Route = createFileRoute("/api/public/purchase-reminders/unsubscribe")({
  staticData: { sitemap: false },
  server: { handlers: {
    GET: async ({ request }) => {
      if (!capability(request)) return new Response("Link inválido", { status: 400 });
      // GET never changes consent: mail scanners can safely visit this link.
      return page('<p>Não deseja receber lembretes para concluir sua compra?</p><form method="post"><button type="submit">Não receber lembretes de compra</button></form><p>Isso não altera sua compra nem os e-mails de pagamento e acesso.</p>');
    },
    POST: async ({ request }) => {
      const id = capability(request);
      if (!id) return new Response("Link inválido", { status: 400 });
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("purchase_reminders").upsert({ purchase_id: id, status: "unsubscribed", detail: "Contato confirmou o descadastro dos lembretes de compra." }, { onConflict: "purchase_id" });
      if (error) return new Response("Não foi possível confirmar agora. Tente novamente.", { status: 500 });
      return page("<p>Você não receberá mais lembretes de compra do Service Pro OS.</p><p>Os avisos de pagamento e acesso continuam separados.</p>");
    },
  } },
});