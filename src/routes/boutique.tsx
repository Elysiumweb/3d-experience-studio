import { createFileRoute } from "@tanstack/react-router";
import { Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/site/Button";
import { PageHero, Reveal, TiltCard } from "@/components/site/MotionPrimitives";
import { SHOP_ITEMS } from "@/data/elysium";

export const Route = createFileRoute("/boutique")({
  head: () => ({
    meta: [
      { title: "Boutique Officielle — ELYSIUM Esport" },
      {
        name: "description",
        content: "Portez les couleurs d'Elysium : maillot officiel 2026 et manchettes de compétition.",
      },
      { property: "og:title", content: "Boutique Officielle — ELYSIUM Esport" },
      { property: "og:description", content: "Maillot officiel et manchettes Elysium 2026." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BoutiquePage,
});

function BoutiquePage() {
  return (
    <div className="min-h-[80vh] bg-transparent pb-16">
      <PageHero
        eyebrow="Official Merch · 2026"
        title="Boutique"
        subtitle="Portez nos couleurs. Le maillot officiel et les manchettes Elysium 2026 sont disponibles dès maintenant."
      />

      <section className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8">
        {SHOP_ITEMS.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 90}>
            <TiltCard max={4} className="panel clip-blade grid overflow-hidden lg:grid-cols-12">
              <div className="relative min-h-[340px] bg-background/75 lg:col-span-6">
                <img
                  src={item.image}
                  alt={item.name}
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-contain p-6"
                />
                <span className="clip-blade-sm absolute left-5 top-5 bg-background/85 px-3 py-1.5 font-label text-[0.68rem] font-bold uppercase tracking-[0.24em] text-primary backdrop-blur">
                  {item.badge}
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6">
                <h2 className="font-display text-3xl font-black uppercase text-foreground">
                  {item.name}
                </h2>
                <p className="mt-3 font-display text-2xl font-black text-primary">{item.price}</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">{item.description}</p>
                <ul className="mt-6 space-y-2.5 text-sm text-foreground/85">
                  {item.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <Check size={15} className="text-primary" aria-hidden="true" />
                      {feat}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button variant="gold" size="lg" asChild>
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      {item.cta} <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  </Button>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Commande et paiement sécurisés sur eliminate.fr.
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </section>
    </div>
  );
}