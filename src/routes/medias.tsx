import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/medias")({
  head: () => ({
    meta: [
      { title: "Médiathèque — ELYSIUM Esport" },
      { name: "description", content: "Photos, vidéos, replays et clips de l'équipe" },
      { property: "og:title", content: "Médiathèque — ELYSIUM Esport" },
      { property: "og:description", content: "Photos, vidéos, replays et clips de l'équipe" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MediasPage,
});

function MediasPage() {
  return <span>Médiathèque — salle 3D Elysium</span>;
}
