import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./Button";
import { useSceneControl } from "@/three/SceneContext";

const NAV_LINKS = [
  { to: "/", label: "Accueil" },
  { to: "/equipe", label: "Équipe" },
  { to: "/resultats", label: "Résultats" },
  { to: "/boutique", label: "Boutique" },
] as const;

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { inspectMode, setInspectMode } = useSceneControl();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(100, Math.max(0, (y / max) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-border bg-background/82 backdrop-blur-xl"
          : "bg-gradient-to-b from-background/80 to-transparent"
      } ${inspectMode ? "opacity-35 hover:opacity-100" : "opacity-100"}`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => setInspectMode(false)}
          className="flex items-center gap-3 focus-visible:outline-none"
          aria-label="Elysium — Accueil"
        >
          <img
            src="/brand/logo-horizontal-white.png"
            alt="Elysium Esport"
            className="h-7 w-auto object-contain sm:h-8"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setInspectMode(false)}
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
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="gold" size="sm" asChild>
            <Link to="/recrutement" onClick={() => setInspectMode(false)}>
              Nous rejoindre <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          className="clip-blade-sm inline-flex h-11 w-11 items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background/95 px-5 py-6 backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setInspectMode(false)}
                className={`border-b border-border/50 py-3.5 font-display text-base font-bold uppercase tracking-widest ${
                  pathname === item.to ? "text-primary" : "text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4">
              <Button variant="gold" size="md" className="w-full" asChild>
                <Link to="/recrutement" onClick={() => setInspectMode(false)}>
                  Nous rejoindre <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}

      <div className="pointer-events-none h-px w-full bg-border/30">
        <div
          className="h-full bg-primary transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}