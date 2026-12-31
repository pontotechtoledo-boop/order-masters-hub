import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing-page";

export const Route = createFileRoute("/planos")({staticData:{sitemap:true},
  head: () => ({ meta: [
    { title: "Service Pro OS | Emissão de ordens de serviço" },
    { name: "description", content: "Emita ordens de serviço com cliente, aparelho, fotos e valores em um só lugar. Compre o acesso vitalício por R$ 37,00 em pagamento único." },
    { property: "og:title", content: "Service Pro OS" },
    { property: "og:description", content: "Emita sua OS no celular ou computador. Pagamento único, sem mensalidade." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: LandingPage,
});

