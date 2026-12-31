import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/reembolso")({staticData:{sitemap:false},
  beforeLoad: () => {
    throw redirect({ to: "/landingpage", statusCode: 301 });
  },
});
