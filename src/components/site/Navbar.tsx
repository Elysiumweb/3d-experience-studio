import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./Button";
import { useSceneControl } from "@/three/SceneContext";
import { MAX_FLIGHT_INDEX } from "@/three/sanctumFlight";

const NAV_LINKS = [
  { index: 0, to: "/", label: "Sanctuaire" },
  { index: 2, to: "/", label: "Pôles" },
  { index: 3, to: "/equipe", label: "Équipe" },
  { index: 4, to: "/resultats", label: "Résultats" },
  { index: 5, to: "/boutique", label: "Boutique" },
] as const;

export function Navbar() {
  const navigate = useNavigate();
  const { inspectMode, activeStationIndex, flyToStation } = useSceneControl();
  const [open, setOpen] = useState(false);

  const goTo = (index: number, to: "/" | "/equipe" | "/resultats" | "/boutique" | "/recrutement") => {
    flyToStation(index);
    setOpen(false);
    void navigate({ to });
  };

  const progress = (activeStationIndex / MAX_FLIGHT_INDEX) * 100;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b border-border/40 bg-background/55 backdrop-blur-md transition-opacity duration-400 ${
        inspectMode ? "opacity-25 hover:opacity-100" : "opacity-100"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-8">
        <button
          type="button"
          onClick={() => goTo(0, "/")}
          className="flex items-center gap-3 focus-visible:outline-none"
          aria-label="Elysium — Accueil"
        >
          <img
            src="/brand/logo-horizontal-white.png"
            alt="Elysium Esport"
            className="h-6 w-auto object-contain sm:h-7"
          />
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((item) => {
            const active = activeStationIndex === item.index;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => goTo(item.index, item.to)}
                className={`group relative py-2 font-label text-xs font-semibold uppercase tracking-[0.26em] transition-colors ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                <span
                  className={`pointer-events-none absolute bottom-0 left-0 h-px bg-primary transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="gold" size="sm" onClick={() => goTo(6, "/recrutement")}>
            Nous rejoindre <ArrowRight size={14} aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          className="clip-blade-sm inline-flex h-10 w-10 items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95 px-5 py-5 backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            {NAV_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => goTo(item.index, item.to)}
                className={`border-b border-border/50 py-3 text-left font-display text-sm font-bold uppercase tracking-widest ${
                  activeStationIndex === item.index ? "text-primary" : "text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4">
              <Button
                variant="gold"
                size="md"
                className="w-full"
                onClick={() => goTo(6, "/recrutement")}
              >
                Nous rejoindre <ArrowRight size={14} aria-hidden="true" />
              </Button>
            </div>
          </nav>
        </div>
      )}

      <div className="pointer-events-none h-px w-full bg-border/30">
        <div
          className="h-full bg-primary transition-[width] duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}