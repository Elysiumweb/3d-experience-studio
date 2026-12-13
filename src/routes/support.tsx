import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support — ELYSIUM Esport" },
      { name: "description", content: "Une question, un problème ? Notre équipe vous répond en direct." },
      { property: "og:title", content: "Support — ELYSIUM Esport" },
      { property: "og:description", content: "Une question, un problème ? Notre équipe vous répond en direct." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SupportPage,
});

function SupportPage() {
  return <span>Support — salle 3D Elysium</span>;
}
