import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SubscriptionPage, billingQueryOptions } from "@/components/subscription-page";

export const Route = createFileRoute("/_authenticated/assinatura")({staticData:{sitemap:false},
  head: () => ({ meta: [
    { title: "Minha licença | Service Pro OS" },
    { name: "description", content: "Consulte sua licença vitalícia Service Pro OS, seus comprovantes de pagamento e gerencie a cobrança." },
    { property: "og:title", content: "Minha licença Service Pro OS" },
    { property: "og:description", content: "Acesso vitalício com pagamento único, comprovantes e gestão de cobrança." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(billingQueryOptions()),
  component: Page,
});
function Page() {
  return <main className="min-h-screen bg-background px-4 py-6 sm:px-8"><div className="mx-auto max-w-5xl"><nav className="mb-8 flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-2 font-display font-semibold"><Wrench className="size-5 text-primary" />Service Pro OS</div><Button variant="outline" asChild><Link to="/dashboard"><ArrowLeft />Voltar ao painel</Link></Button></nav><SubscriptionPage /></div></main>;
}