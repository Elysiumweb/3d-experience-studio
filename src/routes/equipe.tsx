import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/site/Button";
import { PageHero, Reveal, TiltCard } from "@/components/site/MotionPrimitives";
import { SAMPLE_PLAYERS } from "@/data/elysium";

export const Route = createFileRoute("/equipe")({
  head: () => ({
    meta: [
      { title: "L'Équipe — ELYSIUM Esport" },
      {
        name: "description",
        content: "Découvrez les rosters EVA et Rocket League de l'équipe esport française Elysium.",
      },
      { property: "og:title", content: "L'Équipe — ELYSIUM Esport" },
      { property: "og:description", content: "Rosters officiels EVA et Rocket League d'Elysium." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EquipePage,
});

type GameFilter = "Tous" | "EVA" | "Rocket League";

function EquipePage() {
  const [filter, setFilter] = useState<GameFilter>("Tous");
  const visible =
    filter === "Tous" ? SAMPLE_PLAYERS : SAMPLE_PLAYERS.filter((p) => p.game === filter);

  return (
    <div className="min-h-[80vh] bg-transparent pb-16">
      <PageHero
        eyebrow="Effectifs 2026"
        title="L'Équipe"
        subtitle="Nos joueurs engagés sous les couleurs obsidienne et or divin sur EVA et Rocket League."
      >
        <div className="flex flex-wrap gap-2.5">
          {(["Tous", "EVA", "Rocket League"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`clip-blade-sm px-5 py-2.5 font-label text-xs font-semibold uppercase tracking-[0.24em] transition-colors ${
                filter === tab
                  ? "bg-gold text-primary-foreground"
                  : "border border-border bg-background/50 text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((player, idx) => (
            <Reveal key={player.id} delay={idx * 70}>
              <TiltCard max={9} className="panel-interactive clip-blade flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <span
                    className={`clip-blade-sm border px-2.5 py-1 font-label text-[0.65rem] font-semibold uppercase tracking-[0.22em] ${
                      player.game === "EVA"
                        ? "border-primary/45 bg-primary/10 text-primary"
                        : "border-ember/50 bg-ember/15 text-ember"
                    }`}
                  >
                    {player.game}
                  </span>
                  <img
                    src="/brand/logo-icon-gold.png"
                    alt=""
                    aria-hidden="true"
                    className="h-7 w-7 object-contain opacity-80"
                  />
                </div>
                <h2 className="mt-6 font-display text-2xl font-black uppercase text-foreground">
                  {player.pseudo}
                </h2>
                <p className="mt-1 font-label text-xs uppercase tracking-[0.26em] text-primary">
                  {player.role} · {player.roster}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {player.bio}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <div className="panel clip-blade mt-14 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow mb-2">Recrutement ouvert</p>
            <p className="font-display text-xl font-bold uppercase text-foreground">
              Prêt à gagner ta place sous l&apos;écusson Elysium ?
            </p>
          </div>
          <Button variant="gold" size="lg" asChild>
            <Link to="/recrutement">
              Postuler <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}