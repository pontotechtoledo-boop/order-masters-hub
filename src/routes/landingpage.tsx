import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing-page";

export const Route = createFileRoute("/landingpage")({staticData:{sitemap:true},
  head: () => ({ meta: [
    { title: "Service Pro OS | Sistema para assistência técnica" },
    { name: "description", content: "Ordens de serviço, garantias, estoque e financeiro para assistências técnicas. Acesso vitalício por R$ 127,00 em pagamento único. Garantia de 7 dias." },
    { property: "og:title", content: "Service Pro OS | Sistema para assistência técnica" },
    { property: "og:description", content: "Gestão completa com acesso vitalício por R$ 127,00 e garantia de 7 dias." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: LandingPage,
});
