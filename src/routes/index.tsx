import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarClock,
  ExternalLink,
  PlayCircle,
  Radio,
  Shirt,
  Swords,
  Trophy,
  Users,
  Youtube,
} from "lucide-react";
import { Button } from "@/components/site/Button";
import {
  Reveal,
  RiseTitle,
  SectionHeader,
  TiltCard,
} from "@/components/site/MotionPrimitives";
import {
  DISCORD_URL,
  SAMPLE_MATCHES,
  SAMPLE_PLAYERS,
  SHOP_ITEMS,
  SOCIALS,
  TWITCH_URL,
  YOUTUBE_URL,
} from "@/data/elysium";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ELYSIUM — Équipe Esport Française · Not given. Earned." },
      {
        name: "description",
        content:
          "Équipe esport française engagée sur EVA et Rocket League. Découvrez notre emblème 3D, nos pôles compétitifs, résultats et maillot officiel 2026.",
      },
      { property: "og:title", content: "ELYSIUM — Not given. Earned." },
      {
        property: "og:description",
        content: "Équipe esport française EVA & Rocket League — Obsidienne & Or Divin.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const nextMatch = SAMPLE_MATCHES.find((m) => m.status === "upcoming");
  const finished = SAMPLE_MATCHES.filter((m) => m.status === "finished");
  const wins = finished.filter((m) => (m.scoreUs ?? 0) > (m.scoreThem ?? 0)).length;
  const winRate = finished.length ? Math.round((wins / finished.length) * 100) : 0;
  const jersey = SHOP_ITEMS[0]!;

  return (
    <div className="bg-transparent">
      {/* HERO MONUMENTAL */}
      <section className="relative flex min-h-[92svh] items-end pb-16 pt-28 sm:items-center sm:pb-12">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow mb-6">Esport Team — Est. 2026</p>
            <h1 className="font-display text-[clamp(3.2rem,12vw,7.4rem)] font-black uppercase leading-[0.86]">
              <RiseTitle text="ELYSIUM" className="text-gold" />
            </h1>
            <p className="mt-5 font-display text-lg font-semibold uppercase tracking-[0.4em] text-primary sm:text-2xl">
              Not given. Earned.
            </p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Équipe esport française. Une place réservée aux héros et aux guerriers qui ont prouvé
              leur valeur.
            </p>
            <div className="mt-10 flex flex-col gap-3.5 sm:flex-row">
              <Button variant="gold" size="xl" asChild>
                <Link to="/recrutement">
                  Nous rejoindre <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </Button>
              <Button variant="frame" size="xl" asChild>
                <Link to="/resultats">Voir les résultats</Link>
              </Button>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
          aria-hidden="true"
        >
          <span className="font-label text-[0.6rem] uppercase tracking-[0.38em] text-primary/70">
            Défiler
          </span>
          <span className="h-10 w-px bg-gradient-to-b from-primary to-transparent" />
        </div>
      </section>

      {/* À LA UNE — PROCHAIN MATCH */}
      {nextMatch && (
        <section className="border-y border-border/60 bg-background/65 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
            <div className="mb-5 flex items-center gap-3">
              <Radio className="text-primary" size={16} aria-hidden="true" />
              <h2 className="eyebrow">À la une</h2>
              <div className="gold-line flex-1 opacity-45" />
              <Link
                to="/resultats"
                className="font-label text-xs uppercase tracking-[0.22em] text-primary hover:underline"
              >
                Tous les matchs →
              </Link>
            </div>
            <div className="panel-interactive clip-blade-sm flex flex-col items-center justify-between gap-6 p-6 sm:flex-row">
              <div className="flex items-center gap-4">
                <img
                  src="/brand/logo-icon-gold.png"
                  alt="Elysium"
                  className="h-12 w-12 object-contain"
                />
                <span className="font-display text-xl font-black text-primary">VS</span>
                <div className="clip-blade-sm flex h-12 w-12 items-center justify-center border border-border bg-background/75 font-display text-xs font-bold uppercase text-muted-foreground">
                  {nextMatch.opponent.slice(0, 2)}
                </div>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="font-label text-xs uppercase tracking-[0.3em] text-primary">
                  Prochain match · {nextMatch.game}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-foreground">
                  {nextMatch.roster} vs {nextMatch.opponent}
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {nextMatch.date} · {nextMatch.competition}
                </p>
              </div>
              <Button variant="frame" size="sm" asChild>
                <a href={TWITCH_URL} target="_blank" rel="noopener noreferrer">
                  <PlayCircle size={14} aria-hidden="true" /> Suivre en live
                </a>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* MANIFESTE */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <TiltCard max={9} className="panel clip-blade mx-auto aspect-square max-w-sm p-10">
                <img
                  src="/brand/logo-vertical-gold.png"
                  alt="Emblème vertical Elysium"
                  className="tilt-pop h-full w-full animate-float-slow object-contain"
                />
              </TiltCard>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <p className="eyebrow mb-4">L&apos;ELYSIUM</p>
              <h2 className="font-display text-4xl font-black uppercase leading-[1.02] sm:text-5xl lg:text-6xl">
                Not given. <span className="text-gold">Earned.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Dans la mythologie grecque, l&apos;Elysium est la demeure des hommes vertueux après
                la mort. Un paradis réservé aux héros et aux guerriers qui ont prouvé leur valeur.
                Rien n&apos;est donné. Tout se mérite. C&apos;est le standard pour lequel nous nous
                battons.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* NOS PÔLES */}
      <section className="border-t border-border/50 bg-background/45 py-20 backdrop-blur-sm sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Nos jeux"
            title="Deux arènes, un seul écusson"
            action={<Swords className="text-primary" size={20} aria-hidden="true" />}
          />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Reveal>
              <TiltCard max={8} className="panel-interactive clip-blade flex h-full flex-col p-8">
                <div className="flex items-start justify-between">
                  <p className="font-display text-4xl font-black text-primary">EVA</p>
                  <span className="clip-blade-sm border border-primary/40 bg-primary/10 px-3 py-1 font-label text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-primary">
                    Team EVA
                  </span>
                </div>
                <p className="mt-2 font-label text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Esports Virtual Arenas
                </p>
                <p className="mt-5 flex-1 leading-relaxed text-muted-foreground">
                  Esport virtuel en arène. Notre roster EVA représente Elysium en compétition
                  nationale avec rigueur et intensité physique.
                </p>
                <Link
                  to="/equipe"
                  className="mt-7 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.24em] text-primary hover:underline"
                >
                  Découvrir l&apos;équipe <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </TiltCard>
            </Reveal>

            <Reveal delay={100}>
              <TiltCard max={8} className="panel-interactive clip-blade flex h-full flex-col p-8">
                <div className="flex items-start justify-between">
                  <p className="font-display text-4xl font-black text-foreground">RL</p>
                  <span className="clip-blade-sm border border-ember/50 bg-ember/15 px-3 py-1 font-label text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ember">
                    Team Rocket League
                  </span>
                </div>
                <p className="mt-2 font-label text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Football de voitures
                </p>
                <p className="mt-5 flex-1 leading-relaxed text-muted-foreground">
                  Nouveau pôle Rocket League, même exigence, même écusson. Mécaniques rapides et
                  structure collective orientée tournois.
                </p>
                <Link
                  to="/equipe"
                  className="mt-7 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.24em] text-primary hover:underline"
                >
                  Découvrir l&apos;équipe <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </TiltCard>
            </Reveal>

            <Reveal delay={200}>
              <div className="panel clip-blade flex h-full flex-col justify-center p-8">
                <p className="eyebrow mb-3">Elysium · 2026</p>
                <p className="font-display text-xl font-bold uppercase text-foreground">
                  Discipline. Impact. Héritage.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Entraînements encadrés, analyse de replays et identité commune sur chaque scène
                  compétitive.
                </p>
                <div className="gold-line my-6 opacity-50" />
                <p className="font-label text-xs uppercase tracking-[0.3em] text-primary/80">
                  Not given. Earned.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* LES PREUVES — BENTO */}
      <section className="border-t border-border/50 bg-background/65 py-20 backdrop-blur-md sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Les preuves"
            action={<Trophy className="text-primary" size={20} aria-hidden="true" />}
          />
          <div className="grid gap-8 lg:grid-cols-6">
            <Reveal className="lg:col-span-4 lg:row-span-2">
              <article className="panel-interactive clip-blade relative flex h-full min-h-[360px] flex-col overflow-hidden p-8 lg:p-10">
                <img
                  src="https://images.pexels.com/photos/9072212/pexels-photo-9072212.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-20 saturate-50"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40"
                  aria-hidden="true"
                />
                <div className="relative flex flex-1 flex-col justify-between gap-8">
                  <p className="eyebrow flex items-center gap-2">
                    <CalendarClock size={14} aria-hidden="true" /> Prochain rendez-vous
                  </p>
                  {nextMatch && (
                    <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
                      <div className="flex flex-col items-center gap-2">
                        <img
                          src="/brand/logo-icon-gold.png"
                          alt="Elysium"
                          className="h-16 w-16 object-contain"
                        />
                        <span className="font-display text-sm uppercase tracking-[0.22em]">
                          {nextMatch.roster}
                        </span>
                      </div>
                      <span className="font-display text-4xl font-black text-primary">VS</span>
                      <div className="flex flex-col items-center gap-2">
                        <div className="clip-blade-sm flex h-16 w-16 items-center justify-center border border-border bg-background/80 font-display text-lg font-bold text-muted-foreground">
                          {nextMatch.opponent.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="font-display text-sm uppercase tracking-[0.22em]">
                          {nextMatch.opponent}
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-5">
                    <span className="font-label text-xs uppercase tracking-[0.25em] text-muted-foreground">
                      {nextMatch?.competition} · {nextMatch?.date}
                    </span>
                    <Button variant="gold" size="sm" asChild>
                      <Link to="/resultats">Calendrier & scores</Link>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-2">
              <article className="panel-interactive clip-blade-sm flex h-full flex-col p-8">
                <p className="eyebrow mb-4 flex items-center gap-2">
                  <Trophy size={13} aria-hidden="true" /> Palmarès
                </p>
                <p className="font-display text-5xl font-black text-primary">
                  {winRate}
                  <span className="text-2xl">%</span>
                </p>
                <p className="mt-1 font-label text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  Taux de victoire récent
                </p>
                <div className="mt-6 flex gap-6">
                  <div>
                    <p className="font-display text-xl font-bold text-victory">{wins}</p>
                    <p className="font-label text-xs uppercase tracking-widest text-muted-foreground">
                      Victoires
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-destructive">
                      {finished.length - wins}
                    </p>
                    <p className="font-label text-xs uppercase tracking-widest text-muted-foreground">
                      Défaites
                    </p>
                  </div>
                </div>
                <Link
                  to="/resultats"
                  className="mt-auto pt-6 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.24em] text-primary hover:underline"
                >
                  Tous les résultats <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>

            <Reveal delay={180} className="lg:col-span-2">
              <article className="panel-interactive clip-blade-sm flex h-full flex-col p-8">
                <p className="eyebrow mb-4 flex items-center gap-2">
                  <Users size={13} aria-hidden="true" /> Effectif
                </p>
                <p className="font-display text-5xl font-black text-foreground">
                  {SAMPLE_PLAYERS.length}
                </p>
                <p className="mt-1 font-label text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  Joueurs engagés
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SAMPLE_PLAYERS.map((p) => (
                    <span
                      key={p.id}
                      className="border border-border bg-primary/5 px-2.5 py-1 font-display text-xs uppercase tracking-wider text-foreground/85"
                    >
                      {p.pseudo}
                    </span>
                  ))}
                </div>
                <Link
                  to="/equipe"
                  className="mt-auto pt-6 inline-flex items-center gap-2 font-display text-xs uppercase tracking-[0.24em] text-primary hover:underline"
                >
                  Voir l&apos;effectif <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BOUTIQUE OFFICIELLE */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <TiltCard max={4} className="panel clip-blade grid overflow-hidden md:grid-cols-2">
              <div className="relative aspect-square bg-background/75">
                <img
                  src={jersey.image}
                  alt={jersey.name}
                  loading="lazy"
                  className="h-full w-full object-contain p-4"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <div className="mb-4 flex items-center gap-2.5 text-primary">
                  <Shirt size={18} aria-hidden="true" />
                  <p className="eyebrow">Official merch · 2026</p>
                </div>
                <h2 className="font-display text-3xl font-black uppercase text-foreground sm:text-4xl">
                  {jersey.name}
                </h2>
                <p className="mt-3 font-display text-2xl font-black text-primary">{jersey.price}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{jersey.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button variant="gold" size="lg" asChild>
                    <Link to="/boutique">
                      Voir la boutique <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* LIVE & COMMUNAUTÉ */}
      <section className="relative overflow-hidden border-t border-border/50 bg-background/65 py-20 backdrop-blur-md">
        <div className="pattern-overlay" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow="Live & Communauté"
            action={
              <div className="flex flex-wrap gap-3">
                <Button variant="gold" size="sm" asChild>
                  <a href={TWITCH_URL} target="_blank" rel="noopener noreferrer">
                    <PlayCircle size={14} aria-hidden="true" /> Twitch
                  </a>
                </Button>
                <Button variant="frame" size="sm" asChild>
                  <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
                    <Youtube size={14} aria-hidden="true" /> YouTube
                  </a>
                </Button>
              </div>
            }
          />

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="panel clip-blade-sm flex flex-col justify-between p-8 lg:col-span-5">
              <div>
                <p className="eyebrow mb-3">Discord Officiel</p>
                <h3 className="font-display text-2xl font-black uppercase text-foreground">
                  Rejoins la communauté Elysium
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Annonces de matchs en direct, recrutements, scrims et échanges avec les joueurs et
                  le staff.
                </p>
              </div>
              <div className="mt-7">
                <Button variant="discord" size="lg" className="w-full" asChild>
                  <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
                    Rejoindre le serveur Discord <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="panel-interactive clip-blade-sm flex flex-col justify-between p-6"
                >
                  <span className="font-display text-lg font-bold uppercase text-foreground">
                    {s.name}
                  </span>
                  <span className="mt-4 flex items-center justify-between font-label text-xs uppercase tracking-[0.2em] text-primary">
                    {s.handle} <ExternalLink size={12} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
