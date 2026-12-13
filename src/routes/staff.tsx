import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/staff")({
  head: () => ({
    meta: [
      { title: "Staff & encadrement — ELYSIUM Esport" },
      { name: "description", content: "Managers, coachs et membres du bureau qui accompagnent les joueurs et développent le projet Elysium." },
      { property: "og:title", content: "Staff & encadrement — ELYSIUM Esport" },
      { property: "og:description", content: "Managers, coachs et membres du bureau qui accompagnent les joueurs et développent le projet Elysium." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StaffPage,
});

function StaffPage() {
  return <span>Staff & encadrement — salle 3D Elysium</span>;
}
