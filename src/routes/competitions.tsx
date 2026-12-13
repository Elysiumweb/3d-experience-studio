import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/competitions")({
  head: () => ({
    meta: [
      { title: "Classement & compétitions — ELYSIUM Esport" },
      { name: "description", content: "Les compétitions disputées par Elysium, leur saison et notre position au classement." },
      { property: "og:title", content: "Classement & compétitions — ELYSIUM Esport" },
      { property: "og:description", content: "Les compétitions disputées par Elysium, leur saison et notre position au classement." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CompetitionsPage,
});

function CompetitionsPage() {
  return <span>Classement & compétitions — salle 3D Elysium</span>;
}
