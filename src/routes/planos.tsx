import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing-page";

export const Route = createFileRoute("/planos")({staticData:{sitemap:true},
  head: () => ({ meta: [
    { title: "Service Pro OS | Emissão de ordens de serviço" },
    { name: "description", content: "Emita ordens de serviço com cliente, aparelho, fotos e valores em um só lugar. Compre o acesso vitalício por R$ 37,00 com 7 dias de garantia." },
    { property: "og:title", content: "Service Pro OS" },
    { property: "og:description", content: "Emita sua OS no celular ou computador. Garantia de 7 dias." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: LandingPage,
});

