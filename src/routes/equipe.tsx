import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/equipe")({
  head: () => ({
    meta: [
      { title: "L'Équipe — ELYSIUM Esport" },
      {
        name: "description",
        content: "Découvrez les rosters EVA et Rocket League de l'équipe esport française Elysium.",
      },
      { property: "og:title", content: "L'Équipe — ELYSIUM Esport" },
      { property: "og:description", content: "Rosters officiels EVA et Rocket League d'Elysium." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EquipePage,
});

function EquipePage() {
  return <span>Équipe Elysium 3D</span>;
}