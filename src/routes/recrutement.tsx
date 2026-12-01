import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/recrutement")({
  head: () => ({
    meta: [
      { title: "Recrutement — ELYSIUM Esport" },
      {
        name: "description",
        content: "Postulez pour rejoindre les rosters EVA, Rocket League ou le staff d'Elysium Esport.",
      },
      { property: "og:title", content: "Recrutement — ELYSIUM Esport" },
      { property: "og:description", content: "Rejoignez Elysium Esport — Not given. Earned." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RecrutementPage,
});

function RecrutementPage() {
  return <span>Recrutement Elysium 3D</span>;
}