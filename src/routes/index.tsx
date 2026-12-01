import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ELYSIUM — Équipe Esport Française · Not given. Earned." },
      {
        name: "description",
        content:
          "Équipe esport française engagée sur EVA et Rocket League. Découvrez notre emblème 3D, nos pôles compétitifs, résultats et maillot officiel 2026.",
      },
      { property: "og:title", content: "ELYSIUM — Not given. Earned." },
      {
        property: "og:description",
        content: "Équipe esport française EVA & Rocket League — Obsidienne & Or Divin.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <span>Sanctuaire 3D Elysium</span>;
}
