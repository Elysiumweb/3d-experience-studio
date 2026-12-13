import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/adversaires")({
  head: () => ({
    meta: [
      { title: "Adversaires — ELYSIUM Esport" },
      { name: "description", content: "Bilan complet par adversaire, logos et historique des confrontations." },
      { property: "og:title", content: "Adversaires — ELYSIUM Esport" },
      { property: "og:description", content: "Bilan complet par adversaire, logos et historique des confrontations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdversairesPage,
});

function AdversairesPage() {
  return <span>Adversaires — salle 3D Elysium</span>;
}
