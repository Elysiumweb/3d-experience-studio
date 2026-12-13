import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/statistiques")({
  head: () => ({
    meta: [
      { title: "Statistiques d'équipe — ELYSIUM Esport" },
      { name: "description", content: "Résultats, séries et historique à partir du score" },
      { property: "og:title", content: "Statistiques d'équipe — ELYSIUM Esport" },
      { property: "og:description", content: "Résultats, séries et historique à partir du score" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StatistiquesPage,
});

function StatistiquesPage() {
  return <span>Statistiques d'équipe — salle 3D Elysium</span>;
}
