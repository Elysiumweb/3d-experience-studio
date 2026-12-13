import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/partenaires")({
  head: () => ({
    meta: [
      { title: "Nos partenaires — ELYSIUM Esport" },
      { name: "description", content: "Les entreprises qui soutiennent Elysium et partagent nos valeurs d'excellence." },
      { property: "og:title", content: "Nos partenaires — ELYSIUM Esport" },
      { property: "og:description", content: "Les entreprises qui soutiennent Elysium et partagent nos valeurs d'excellence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PartenairesPage,
});

function PartenairesPage() {
  return <span>Nos partenaires — salle 3D Elysium</span>;
}
