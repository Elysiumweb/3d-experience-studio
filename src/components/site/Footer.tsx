import { Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { DISCORD_URL, SOCIALS } from "@/data/elysium";

export function Footer() {
  return (
    <footer className="relative z-10 mt-24 overflow-hidden border-t border-border bg-background/85 backdrop-blur-xl">
      <div className="overflow-hidden border-b border-border/60 py-5 select-none" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-3xl font-black uppercase sm:text-5xl">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className={i % 2 === 1 ? "text-outline" : "text-gold"}>
              Not given. Earned.
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <Link to="/" aria-label="Elysium — Accueil" className="inline-block">
            <img src="/brand/wordmark-gold.png" alt="Elysium" className="h-7 w-auto" />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Équipe esport française engagée sur EVA et Rocket League. Une place réservée aux héros
            et aux guerriers qui ont prouvé leur valeur.
          </p>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="clip-blade-sm inline-flex items-center gap-3 border border-discord/45 bg-discord/15 px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-foreground transition-colors hover:border-discord hover:bg-discord/25"
          >
            Rejoindre le Discord <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        <nav className="space-y-3 md:col-span-3" aria-label="Navigation pied de page">
          <p className="eyebrow">Navigation</p>
          <ul className="space-y-2.5 font-label text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-primary">Accueil</Link>
            </li>
            <li>
              <Link to="/equipe" className="hover:text-primary">Équipe</Link>
            </li>
            <li>
              <Link to="/resultats" className="hover:text-primary">Résultats</Link>
            </li>
            <li>
              <Link to="/boutique" className="text-primary hover:underline">Boutique</Link>
            </li>
            <li>
              <Link to="/recrutement" className="hover:text-primary">Recrutement</Link>
            </li>
          </ul>
        </nav>

        <div className="space-y-3 md:col-span-4">
          <p className="eyebrow">Suivez-nous</p>
          <div className="grid grid-cols-2 gap-2.5">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-interactive clip-blade-sm flex items-center justify-between px-3.5 py-2.5 font-label text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary"
              >
                <span>{s.name}</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border/50 px-5 py-5 text-center font-label text-[0.7rem] uppercase tracking-[0.26em] text-muted-foreground sm:px-8">
        © 2026 ELYSIUM ESPORT — NOT GIVEN. EARNED.
      </div>
    </footer>
  );
}