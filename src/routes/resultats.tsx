import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/resultats")({
  head: () => ({
    meta: [
      { title: "Résultats — ELYSIUM Esport" },
      {
        name: "description",
        content: "Tous les matchs à venir et résultats officiels d'Elysium sur EVA et Rocket League.",
      },
      { property: "og:title", content: "Résultats — ELYSIUM Esport" },
      { property: "og:description", content: "Calendrier et scores officiels d'Elysium." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResultatsPage,
});

function ResultatsPage() {
  return <span>Résultats Elysium 3D</span>;
}