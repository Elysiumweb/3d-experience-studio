import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/actus")({
  head: () => ({
    meta: [
      { title: "Actualités — ELYSIUM Esport" },
      { name: "description", content: "Annonces, résultats, coulisses et interviews de l'équipe" },
      { property: "og:title", content: "Actualités — ELYSIUM Esport" },
      { property: "og:description", content: "Annonces, résultats, coulisses et interviews de l'équipe" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActusPage,
});

function ActusPage() {
  return <span>Actualités — salle 3D Elysium</span>;
}
