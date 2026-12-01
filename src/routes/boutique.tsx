import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/boutique")({
  head: () => ({
    meta: [
      { title: "Boutique Officielle — ELYSIUM Esport" },
      {
        name: "description",
        content: "Portez les couleurs d'Elysium : maillot officiel 2026 et manchettes de compétition.",
      },
      { property: "og:title", content: "Boutique Officielle — ELYSIUM Esport" },
      { property: "og:description", content: "Maillot officiel et manchettes Elysium 2026." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BoutiquePage,
});

function BoutiquePage() {
  return <span>Boutique Elysium 3D</span>;
}