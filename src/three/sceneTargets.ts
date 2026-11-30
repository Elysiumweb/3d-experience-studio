export interface EmblemPose {
  x: number;
  y: number;
  z: number;
  scale: number;
  explode: number;
  tilt: number;
  camX: number;
  camY: number;
  camZ: number;
}

interface ResponsivePose {
  desktop: EmblemPose;
  mobile: EmblemPose;
}

const P = (
  x: number,
  y: number,
  scale: number,
  explode: number,
  tilt = 0,
  z = 0,
  camX = 0,
  camY = 0,
  camZ = 9.2
): EmblemPose => ({ x, y, z, scale, explode, tilt, camX, camY, camZ });

export const ROUTE_POSES: Record<string, ResponsivePose> = {
  "/": {
    desktop: P(2.48, 0.04, 0.94, 0, -0.16, 0, 0, 0.04, 9.1),
    mobile: P(0, 1.25, 0.58, 0, 0, 0, 0, 0.15, 8.6),
  },
  "/equipe": {
    desktop: P(2.85, 0.35, 0.84, 0.36, 0.38, -0.4, 0.45, 0.15, 9.4),
    mobile: P(0.25, 1.2, 0.46, 0.38, 0.2, -0.3, 0, 0.2, 9.8),
  },
  "/resultats": {
    desktop: P(2.95, 0.28, 0.8, 0.58, -0.45, -0.5, -0.4, 0.2, 9.6),
    mobile: P(-0.2, 1.15, 0.45, 0.56, -0.25, -0.3, 0, 0.2, 9.8),
  },
  "/boutique": {
    desktop: P(3.05, 0.42, 0.82, 0.16, 0.55, -0.3, 0.35, -0.1, 9.2),
    mobile: P(0, 1.2, 0.46, 0.18, 0.3, -0.3, 0, 0.1, 9.6),
  },
  "/recrutement": {
    desktop: P(2.55, 0.12, 0.94, 1.28, -0.28, -0.2, -0.35, -0.15, 9.5),
    mobile: P(0, 1.1, 0.5, 1.05, -0.15, -0.2, 0, 0.1, 9.8),
  },
};

export interface HomeChapter {
  id: string;
  label: string;
  pose: EmblemPose;
}

export const HOME_CHAPTERS: readonly HomeChapter[] = [
  { id: "hero", label: "01 · Sanctuaire", pose: P(2.48, 0.04, 0.94, 0, -0.16, 0, 0, 0.04, 9.1) },
  { id: "manifeste", label: "02 · L'Éclat", pose: P(-2.15, 0.15, 0.86, 0.95, 0.52, -0.6, -0.6, 0.2, 9.5) },
  { id: "poles", label: "03 · Les Pôles", pose: P(2.65, 0.22, 0.82, 0.48, -0.62, -0.8, 0.55, -0.1, 9.7) },
  { id: "preuves", label: "04 · Palmarès", pose: P(2.8, 0.35, 0.78, 0.72, 0.32, -0.9, -0.45, 0.25, 9.9) },
  { id: "boutique", label: "05 · Armure", pose: P(-2.45, 0.1, 0.84, 0.24, -0.42, -0.5, 0.4, 0.05, 9.3) },
  { id: "communaute", label: "06 · La Légion", pose: P(0.1, 0.12, 0.92, 0.12, 0.18, -1.1, 0, 0.15, 9.4) },
];

const FALLBACK_POSE = ROUTE_POSES["/equipe"]!;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpPose(a: EmblemPose, b: EmblemPose, t: number): EmblemPose {
  const k = Math.max(0, Math.min(1, t));
  return {
    x: lerp(a.x, b.x, k),
    y: lerp(a.y, b.y, k),
    z: lerp(a.z, b.z, k),
    scale: lerp(a.scale, b.scale, k),
    explode: lerp(a.explode, b.explode, k),
    tilt: lerp(a.tilt, b.tilt, k),
    camX: lerp(a.camX, b.camX, k),
    camY: lerp(a.camY, b.camY, k),
    camZ: lerp(a.camZ, b.camZ, k),
  };
}

export function sceneTargetFor(
  pathname: string,
  portrait: boolean,
  scrollProgress = 0
): { pose: EmblemPose; chapterLabel: string } {
  const clean = pathname && pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const section = clean.length > 1 ? `/${clean.split("/")[1]}` : "/";

  if (clean === "/" && !portrait) {
    const clamped = Math.max(0, Math.min(1, scrollProgress));
    const span = HOME_CHAPTERS.length - 1;
    const exact = clamped * span;
    const idx = Math.min(span - 1, Math.floor(exact));
    const frac = exact - idx;
    const from = HOME_CHAPTERS[idx]!;
    const to = HOME_CHAPTERS[idx + 1]!;
    const activeIdx = Math.min(span, Math.round(exact));
    return {
      pose: lerpPose(from.pose, to.pose, frac),
      chapterLabel: HOME_CHAPTERS[activeIdx]!.label,
    };
  }

  const entry = ROUTE_POSES[clean] ?? ROUTE_POSES[section] ?? FALLBACK_POSE;
  const base = portrait ? entry.mobile : entry.desktop;
  const extraExplode = Math.min(Math.max(0, scrollProgress) * 1.15, 1.35);
  return {
    pose: { ...base, explode: base.explode + extraExplode },
    chapterLabel:
      clean === "/"
        ? "01 · Sanctuaire"
        : clean.slice(1).charAt(0).toUpperCase() + clean.slice(2),
  };
}