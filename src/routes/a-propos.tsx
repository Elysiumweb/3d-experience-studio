import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos d'Elysium — ELYSIUM Esport" },
      { name: "description", content: "Histoire, valeurs, organisation — l'association derrière l'écusson." },
      { property: "og:title", content: "À propos d'Elysium — ELYSIUM Esport" },
      { property: "og:description", content: "Histoire, valeurs, organisation — l'association derrière l'écusson." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AProposPage,
});

function AProposPage() {
  return <span>À propos d'Elysium — salle 3D Elysium</span>;
}
