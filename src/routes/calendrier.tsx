import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/calendrier")({
  head: () => ({
    meta: [
      { title: "Calendrier communautaire — ELYSIUM Esport" },
      { name: "description", content: "Tournois, événements, streams et sessions ouvertes" },
      { property: "og:title", content: "Calendrier communautaire — ELYSIUM Esport" },
      { property: "og:description", content: "Tournois, événements, streams et sessions ouvertes" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CalendrierPage,
});

function CalendrierPage() {
  return <span>Calendrier communautaire — salle 3D Elysium</span>;
}
