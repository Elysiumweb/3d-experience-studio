import { useEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function RiseTitle({ text, className }: { text: string; className?: string }) {
  return (
    <span className="inline-block">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split("").map((ch, i) => (
          <span
            key={i}
            className={cn("rise-letter", className)}
            style={{ "--i": i } as CSSProperties}
          >
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </span>
    </span>
  );
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : "false"}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

interface TiltCardProps extends HTMLAttributes<HTMLDivElement> {
  max?: number;
  glare?: boolean;
}

export function TiltCard({
  className,
  children,
  max = 8,
  glare = true,
  ...rest
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
    el.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.dataset["active"] = "true";
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.dataset["active"] = "false";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("tilt relative overflow-hidden", className)}
      {...rest}
    >
      {children}
      {glare && <div className="tilt-glare" />}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  action,
  className,
}: {
  eyebrow: string;
  title?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-10", className)}>
      <div className="flex flex-wrap items-center gap-4">
        <p className="eyebrow">{eyebrow}</p>
        <div className="gold-line flex-1 opacity-55" />
        {action}
      </div>
      {title && (
        <h2 className="mt-4 font-display text-3xl font-black uppercase tracking-wide text-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative flex min-h-[46vh] items-end pb-12 pt-32 sm:items-center sm:pt-36">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="font-display text-[clamp(2.4rem,7vw,5.4rem)] font-black uppercase leading-[0.94]">
          <RiseTitle text={title} className="text-gold" />
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{subtitle}</p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}