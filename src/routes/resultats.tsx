import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Reveal } from "@/components/site/MotionPrimitives";
import { SAMPLE_MATCHES } from "@/data/elysium";

export const Route = createFileRoute("/resultats")({
  head: () => ({
    meta: [
      { title: "Résultats — ELYSIUM Esport" },
      {
        name: "description",
        content: "Tous les matchs à venir et résultats officiels d'Elysium sur EVA et Rocket League.",
      },
      { property: "og:title", content: "Résultats — ELYSIUM Esport" },
      { property: "og:description", content: "Calendrier et scores officiels d'Elysium." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResultatsPage,
});

function ResultatsPage() {
  const [game, setGame] = useState<"Tous" | "EVA" | "Rocket League">("Tous");
  const list = game === "Tous" ? SAMPLE_MATCHES : SAMPLE_MATCHES.filter((m) => m.game === game);

  return (
    <div className="min-h-[80vh] bg-transparent pb-16">
      <PageHero
        eyebrow="Saison 2026"
        title="Résultats"
        subtitle="Suivez les scores officiels et prochains affrontements d'Elysium en compétition."
      >
        <div className="flex flex-wrap gap-2.5">
          {(["Tous", "EVA", "Rocket League"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setGame(tab)}
              className={`clip-blade-sm px-5 py-2.5 font-label text-xs font-semibold uppercase tracking-[0.24em] transition-colors ${
                game === tab
                  ? "bg-gold text-primary-foreground"
                  : "border border-border bg-background/50 text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl space-y-4 px-5 sm:px-8">
        {list.map((m, idx) => {
          const isWin = m.status === "finished" && (m.scoreUs ?? 0) > (m.scoreThem ?? 0);
          return (
            <Reveal key={m.id} delay={idx * 60}>
              <article className="panel-interactive clip-blade-sm flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <p className="font-label text-xs uppercase tracking-[0.28em] text-primary">
                    {m.game} · {m.competition}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-foreground">
                    {m.roster} <span className="text-primary">vs</span> {m.opponent}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{m.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  {m.status === "finished" ? (
                    <>
                      <span className="font-display text-2xl font-black text-foreground">
                        {m.scoreUs} — {m.scoreThem}
                      </span>
                      <span
                        className={`clip-blade-sm border px-3 py-1 font-label text-xs font-bold uppercase tracking-[0.22em] ${
                          isWin
                            ? "border-victory/50 bg-victory/15 text-victory"
                            : "border-destructive/50 bg-destructive/15 text-destructive"
                        }`}
                      >
                        {isWin ? "Victoire" : "Défaite"}
                      </span>
                    </>
                  ) : (
                    <span className="clip-blade-sm border border-primary/45 bg-primary/10 px-3.5 py-1.5 font-label text-xs font-bold uppercase tracking-[0.22em] text-primary">
                      À venir
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>
    </div>
  );
}