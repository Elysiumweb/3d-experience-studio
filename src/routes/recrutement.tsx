import { createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/site/Button";
import { PageHero, Reveal } from "@/components/site/MotionPrimitives";
import { OPEN_ROLES } from "@/data/elysium";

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
  const [pseudo, setPseudo] = useState("");
  const [discord, setDiscord] = useState("");
  const [role, setRole] = useState<string>(OPEN_ROLES[0].title);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!pseudo.trim() || !discord.trim() || message.trim().length < 15) {
      setError("Renseignez votre pseudo, identifiant Discord et une courte présentation (15 caractères min.).");
      return;
    }
    setError("");
    setSubmitted(true);
    toast.success("Candidature enregistrée localement. Rejoignez aussi le Discord pour un suivi rapide.");
  };

  return (
    <div className="min-h-[80vh] bg-transparent pb-16">
      <PageHero
        eyebrow="Not given. Earned."
        title="Recrutement"
        subtitle="Vous visez l'excellence sur EVA, Rocket League ou l'encadrement sportif ? Montrez-nous ce que vous valez."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          {OPEN_ROLES.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70}>
              <div className="panel-interactive clip-blade-sm p-6">
                <p className="eyebrow mb-2">{item.game}</p>
                <h2 className="font-display text-lg font-bold uppercase text-foreground">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="lg:col-span-7">
          <form onSubmit={onSubmit} className="panel clip-blade space-y-5 p-8 sm:p-10" noValidate>
            <p className="eyebrow">Candidature</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="font-label text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Pseudo
                </span>
                <input
                  type="text"
                  value={pseudo}
                  onChange={(e) => setPseudo(e.target.value)}
                  placeholder="Ex. Kaelen"
                  className="mt-2 w-full border border-input bg-background/70 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="font-label text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Discord
                </span>
                <input
                  type="text"
                  value={discord}
                  onChange={(e) => setDiscord(e.target.value)}
                  placeholder="pseudo_discord"
                  className="mt-2 w-full border border-input bg-background/70 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="block">
              <span className="font-label text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Poste visé
              </span>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-2 w-full border border-input bg-background/90 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
              >
                {OPEN_ROLES.map((r) => (
                  <option key={r.id} value={r.title}>
                    {r.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-label text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Expérience & motivations
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Rang, disponibilités, expérience compétitive..."
                className="mt-2 w-full border border-input bg-background/70 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none"
              />
            </label>

            {error && <p className="text-sm text-destructive">{error}</p>}
            {submitted && !error && (
              <p className="text-sm text-victory">
                Merci {pseudo}, votre candidature pour « {role} » est prête.
              </p>
            )}

            <Button type="submit" variant="gold" size="lg">
              Envoyer ma candidature <Send size={15} aria-hidden="true" />
            </Button>
          </form>
        </Reveal>
      </section>
    </div>
  );
}