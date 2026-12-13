import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/soutenir")({
  head: () => ({
    meta: [
      { title: "Soutenir Elysium — ELYSIUM Esport" },
      { name: "description", content: "Chaque don finance directement la structure : matériel, déplacements en LAN, inscriptions aux compétitions et vie de la communauté." },
      { property: "og:title", content: "Soutenir Elysium — ELYSIUM Esport" },
      { property: "og:description", content: "Chaque don finance directement la structure : matériel, déplacements en LAN, inscriptions aux compétitions et vie de la communauté." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SoutenirPage,
});

function SoutenirPage() {
  return <span>Soutenir Elysium — salle 3D Elysium</span>;
}
