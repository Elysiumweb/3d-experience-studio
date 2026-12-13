import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/presse")({
  head: () => ({
    meta: [
      { title: "Espace presse & médias — ELYSIUM Esport" },
      { name: "description", content: "Logos, charte et visuels téléchargeables pour les médias et partenaires." },
      { property: "og:title", content: "Espace presse & médias — ELYSIUM Esport" },
      { property: "og:description", content: "Logos, charte et visuels téléchargeables pour les médias et partenaires." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PressePage,
});

function PressePage() {
  return <span>Espace presse & médias — salle 3D Elysium</span>;
}
