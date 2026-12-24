import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing-page";

export const Route = createFileRoute("/landingpage")({staticData:{sitemap:true},
  head: () => ({ meta: [
    { title: "Service Pro OS | Sistema para assistência técnica" },
    { name: "description", content: "Emissão de ordens de serviço com fotos e PDF para assistências técnicas. Acesso vitalício por R$ 37,00 em pagamento único. Garantia de 7 dias." },
    { property: "og:title", content: "Service Pro OS | Sistema para assistência técnica" },
    { property: "og:description", content: "Emissão de OS com acesso vitalício por R$ 37,00 e garantia de 7 dias." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: LandingPage,
});
