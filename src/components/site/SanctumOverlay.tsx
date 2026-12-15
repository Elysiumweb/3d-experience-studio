import { ArrowDown, ArrowRight, Check, ExternalLink, PlayCircle, Send, Youtube } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "./Button";
import { RiseTitle } from "./MotionPrimitives";
import {
  DISCORD_URL,
  OPEN_ROLES,
  SAMPLE_MATCHES,
  SAMPLE_PLAYERS,
  SHOP_ITEMS,
  SOCIALS,
  TWITCH_URL,
  YOUTUBE_URL,
} from "@/data/elysium";
import { useSceneControl } from "@/three/SceneContext";
import { stationIndexForId } from "@/three/sanctumFlight";
import { ABOUT_VALUES, DONATION_USES, PARTNER_TIERS, SANCTUM_POSTERS } from "@/data/sanctumContent";

export function SanctumOverlay() {
  const { activeStation, inspectMode, flyToStation } = useSceneControl();
  const [teamFilter, setTeamFilter] = useState<"Tous" | "EVA" | "Rocket League">("Tous");
  const [shopIdx, setShopIdx] = useState(0);
  const [pseudo, setPseudo] = useState("");
  const [discord, setDiscord] = useState("");
  const [role, setRole] = useState<string>(OPEN_ROLES[0].title);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (inspectMode) return null;

  const players =
    teamFilter === "Tous" ? SAMPLE_PLAYERS : SAMPLE_PLAYERS.filter((p) => p.game === teamFilter);
  const item = SHOP_ITEMS[shopIdx] ?? SHOP_ITEMS[0];
  const poster = SANCTUM_POSTERS[activeStation.id];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!pseudo.trim() || !discord.trim() || message.trim().length < 15) {
      setError("Renseignez pseudo, Discord et présentation (15 caractères min.).");
      return;
    }
    setError("");
    setSubmitted(true);
    toast.success("Candidature enregistrée localement. Rejoignez aussi le Discord.");
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-end px-4 pb-16 pt-20 sm:px-8 sm:pb-20 md:justify-center">
      <div className="mx-auto w-full max-w-7xl">
        {/* 01 · SANCTUAIRE */}
        {activeStation.id === "sanctuaire" && (
          <div key="sanctuaire" className="pointer-events-auto max-w-xl">
            <p className="eyebrow mb-3 sm:mb-4">Esport Team — Est. 2026</p>
            <h1 className="whitespace-nowrap font-display text-[clamp(2.6rem,6.4vw,5.5rem)] font-black uppercase leading-[0.88]">
              <RiseTitle text="ELYSIUM" className="text-gold" />
            </h1>
            <p className="mt-3 font-display text-sm font-semibold uppercase tracking-[0.38em] text-primary sm:mt-4 sm:text-xl">
              Not given. Earned.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Équipe esport française EVA &amp; Rocket League. Faites défiler pour traverser le
              sanctuaire 3D ou cliquez sur le logo pour éclater ses éclats.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Button variant="gold" size="md" onClick={() => flyToStation(1)}>
                Explorer l&apos;univers 3D <ArrowDown size={15} aria-hidden="true" />
              </Button>
              <Button variant="frame" size="md" onClick={() => flyToStation(stationIndexForId("recrutement"))}>
                Nous rejoindre
              </Button>
            </div>
          </div>
        )}

        {/* 02 · L'ÉCLAT (MANIFESTE) */}
        {activeStation.id === "manifeste" && (
          <div key="manifeste" className="pointer-events-auto ml-auto max-w-lg">
            <div className="panel clip-blade p-6 sm:p-8">
              <p className="eyebrow mb-2">02 · L&apos;Elysium</p>
              <h2 className="font-display text-2xl font-black uppercase leading-tight sm:text-4xl">
                Not given. <span className="text-gold">Earned.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Dans la mythologie grecque, l&apos;Elysium est la demeure des héros et des guerriers
                qui ont prouvé leur valeur. Rien n&apos;est donné. Tout se mérite.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button variant="gold" size="sm" onClick={() => flyToStation(2)}>
                  Découvrir nos pôles <ArrowRight size={14} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* 03 · LES PÔLES */}
        {activeStation.id === "poles" && (
          <div key="poles" className="pointer-events-auto mx-auto mt-auto max-w-2xl md:mt-64">
            <div className="panel clip-blade-sm flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="eyebrow">03 · Nos deux arènes</p>
                <p className="mt-1 font-display text-base font-bold uppercase text-foreground sm:text-lg">
                  EVA · Esports Virtual Arenas &amp; Rocket League
                </p>
              </div>
              <Button variant="gold" size="sm" onClick={() => flyToStation(stationIndexForId("equipe"))}>
                Voir l&apos;effectif <ArrowRight size={14} aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {/* 04 · L'ÉQUIPE */}
        {activeStation.id === "equipe" && (
          <div key="equipe" className="pointer-events-auto max-w-2xl md:mt-52">
            <div className="panel clip-blade p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="eyebrow">04 · Effectifs 2026</p>
                  <h2 className="font-display text-xl font-black uppercase text-foreground sm:text-2xl">
                    Les Joueurs
                  </h2>
                </div>
                <div className="flex gap-1.5">
                  {(["Tous", "EVA", "Rocket League"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setTeamFilter(tab)}
                      className={`clip-blade-sm px-3 py-1.5 font-label text-[0.65rem] font-semibold uppercase tracking-[0.2em] transition-colors ${
                        teamFilter === tab
                          ? "bg-gold text-primary-foreground"
                          : "border border-border text-muted-foreground hover:text-primary"
                      }`}
                    >
                      {tab === "Rocket League" ? "RL" : tab}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {players.map((p) => (
                  <div key={p.id} className="border border-border/70 bg-background/60 p-3">
                    <p className="font-label text-[0.6rem] uppercase tracking-[0.22em] text-primary">
                      {p.game}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold uppercase text-foreground">
                      {p.pseudo}
                    </p>
                    <p className="text-xs text-muted-foreground">{p.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 05 · RÉSULTATS */}
        {activeStation.id === "resultats" && (
          <div key="resultats" className="pointer-events-auto max-w-lg">
            <div className="panel clip-blade p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="eyebrow">05 · Saison 2026</p>
                  <h2 className="font-display text-xl font-black uppercase text-foreground sm:text-2xl">
                    Matchs &amp; Palmarès
                  </h2>
                </div>
                <a
                  href={TWITCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-xs uppercase tracking-[0.2em] text-primary hover:underline"
                >
                  <PlayCircle size={14} aria-hidden="true" /> Live
                </a>
              </div>
              <div className="mt-4 space-y-2.5">
                {SAMPLE_MATCHES.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between gap-3 border border-border/60 bg-background/65 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="font-label text-[0.6rem] uppercase tracking-[0.22em] text-primary">
                        {m.game} · {m.competition}
                      </p>
                      <p className="font-display text-xs font-bold text-foreground sm:text-sm">
                        {m.roster} vs {m.opponent}
                      </p>
                    </div>
                    {m.status === "finished" ? (
                      <span className="font-display text-sm font-black text-victory">
                        {m.scoreUs}—{m.scoreThem}
                      </span>
                    ) : (
                      <span className="font-label text-[0.62rem] font-bold uppercase tracking-[0.2em] text-primary">
                        {m.date.split("·")[0]}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 06 · BOUTIQUE */}
        {activeStation.id === "boutique" && (
          <div key="boutique" className="pointer-events-auto ml-auto max-w-lg">
            <div data-spatial-scroll className="panel clip-blade max-h-[65vh] overflow-y-auto p-5 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <p className="eyebrow">06 · Official Merch 2026</p>
                <div className="flex gap-1.5">
                  {SHOP_ITEMS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setShopIdx(idx)}
                      className={`clip-blade-sm px-2.5 py-1 font-label text-[0.62rem] font-semibold uppercase tracking-[0.2em] ${
                        shopIdx === idx
                          ? "bg-gold text-primary-foreground"
                          : "border border-border text-muted-foreground hover:text-primary"
                      }`}
                    >
                      {idx === 0 ? "Maillot" : "Manchettes"}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 shrink-0 border border-border/60 bg-background/80 object-contain p-1.5 sm:h-28 sm:w-28"
                />
                <div>
                  <h2 className="font-display text-lg font-black uppercase text-foreground sm:text-xl">
                    {item.name}
                  </h2>
                  <p className="mt-1 font-display text-lg font-black text-primary">{item.price}</p>
                  <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                    {item.features.slice(0, 2).map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <Check size={12} className="text-primary" aria-hidden="true" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Button variant="gold" size="sm" asChild>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.cta} <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </Button>
                <span className="text-[0.7rem] text-muted-foreground">eliminate.fr</span>
              </div>
            </div>
          </div>
        )}

        {/* SALLES ÉDITORIALES (textes d'origine) */}
        {poster && activeStation.id !== "manifeste" && (
          <div key={activeStation.id} className="pointer-events-auto max-w-lg">
            <div data-spatial-scroll className="panel clip-blade max-h-[65vh] overflow-y-auto p-5 sm:p-7">
              <p className="eyebrow">{activeStation.code} · {poster.eyebrow}</p>
              <h2 className="mt-2 font-display text-xl font-black uppercase text-foreground sm:text-3xl">
                {poster.eyebrow}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {poster.subline}
              </p>
              {["actus", "medias", "staff", "adversaires", "competitions", "statistiques", "calendrier"].includes(activeStation.id) && (
                <p className="mt-4 border-t border-border pt-3 text-xs text-muted-foreground">Les archives d’origine ne sont pas encore connectées à cette salle.</p>
              )}
              {activeStation.id === "medias" && (
                <div className="mt-4 flex gap-2">
                  <Button variant="frame" size="sm" asChild><a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">YouTube <ExternalLink size={12} /></a></Button>
                  <Button variant="frame" size="sm" asChild><a href={TWITCH_URL} target="_blank" rel="noopener noreferrer">Twitch <ExternalLink size={12} /></a></Button>
                </div>
              )}
              {activeStation.id === "partenaires" && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {PARTNER_TIERS.map((tier) => (
                    <div key={tier.id} className="border border-border/70 bg-background/60 p-2.5">
                      <p className="font-label text-[0.6rem] uppercase tracking-[0.22em] text-primary">{tier.label}</p>
                      <p className="font-display text-xs font-bold text-foreground sm:text-sm">{tier.price}</p>
                      <p className="text-[0.65rem] text-muted-foreground">/ mois</p>
                      <p className="text-[0.65rem] text-muted-foreground">{tier.engagement}</p>
                    </div>
                  ))}
                </div>
              )}
              {activeStation.id === "a-propos" && (
                <div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Elysium est née en 2026 d'une conviction simple : rien n'est donné, tout se mérite. Des arènes physique du EVA au terrain virtuel de Rocket League, l'association construit un esport exigeant, porté par des bénévoles et des joueurs qui partagent le même standard.</p>
                <ul className="mt-4 space-y-2">
                  {ABOUT_VALUES.map((v) => (
                    <li key={v.title} className="border-l border-primary/50 pl-3 text-xs text-muted-foreground">
                      <span className="font-display font-bold uppercase text-foreground">{v.title}</span> — {v.text}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Elysium est une association loi 1901 (RNA : W772011943) composée d'un bureau, de manageurs, de joueurs et de bénévoles. Chaque pôle (EVA, Rocket League) dispose de son propre encadrement.</p>
                </div>
              )}
              {activeStation.id === "soutenir" && (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {DONATION_USES.map((u) => (
                    <div key={u.title} className="border border-border/70 bg-background/60 p-2.5">
                      <p className="font-display text-[0.7rem] font-bold uppercase text-foreground">{u.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{u.text}</p>
                    </div>
                  ))}
                </div>
              )}
              {activeStation.id === "soutenir" && (
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">100 % des dons sont affectés au fonctionnement sportif et associatif d'Elysium. Aucun reversement personnel.</p>
              )}
              {activeStation.id === "support" && (
                <div className="mt-5">
                  <Button variant="discord" size="sm" asChild>
                    <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
                      Réponse la plus rapide : Discord <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              )}
              {activeStation.id === "presse" && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {["logo-horizontal-white.png", "logo-vertical-gold.png", "logo-icon-gold.png", "wordmark-gold.png"].map((f) => (
                    <a key={f} href={`/brand/${f}`} download className="clip-blade-sm border border-border px-2.5 py-1 font-label text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground hover:text-primary">
                      {f.replace(".png", "")}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 07 · LA LÉGION (RECRUTEMENT & COMMUNAUTÉ) */}
        {activeStation.id === "recrutement" && (
          <div key="recrutement" className="pointer-events-auto max-w-lg">
            <div className="panel clip-blade p-5 sm:p-6">
              <p className="eyebrow">07 · La Légion</p>
              <h2 className="mt-1 font-display text-xl font-black uppercase text-foreground sm:text-2xl">
                Rejoindre Elysium
              </h2>
              <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={pseudo}
                    onChange={(e) => setPseudo(e.target.value)}
                    placeholder="Pseudo"
                    aria-label="Pseudo"
                    className="w-full border border-input bg-background/75 px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                  <input
                    type="text"
                    value={discord}
                    onChange={(e) => setDiscord(e.target.value)}
                    placeholder="Discord"
                    aria-label="Identifiant Discord"
                    className="w-full border border-input bg-background/75 px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  aria-label="Poste visé"
                  className="w-full border border-input bg-background/90 px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                >
                  {OPEN_ROLES.map((r) => (
                    <option key={r.id} value={r.title}>
                      {r.title}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Rang, disponibilités, expérience..."
                  aria-label="Expérience et motivations"
                  className="w-full border border-input bg-background/75 px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none"
                />
                {error && <p className="text-xs text-destructive">{error}</p>}
                {submitted && !error && (
                  <p className="text-xs text-victory">
                    Merci {pseudo}, candidature prête pour « {role} ».
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Button type="submit" variant="gold" size="sm">
                    Postuler <Send size={13} aria-hidden="true" />
                  </Button>
                  <Button variant="discord" size="sm" asChild>
                    <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
                      Discord <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </Button>
                  <Button variant="frame" size="sm" asChild>
                    <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
                      <Youtube size={13} aria-hidden="true" /> YT
                    </a>
                  </Button>
                </div>
              </form>
              <div className="mt-4 flex flex-wrap gap-3 border-t border-border/50 pt-3 font-label text-[0.62rem] uppercase tracking-[0.22em] text-muted-foreground">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}