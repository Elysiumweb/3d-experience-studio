export const DISCORD_URL = "https://discord.gg/RH3ZZkMJsw";
export const TWITCH_URL = "https://www.twitch.tv/elysiumxeva";
export const YOUTUBE_URL = "https://www.youtube.com/@elysiumfr";

export const SOCIALS = [
  { name: "X", handle: "@ElysiumxEVA", url: "https://x.com/ElysiumxEVA" },
  { name: "Instagram", handle: "@elysiumxeva", url: "https://www.instagram.com/elysiumxeva/" },
  { name: "TikTok", handle: "@elysiumxeva", url: "https://www.tiktok.com/@elysiumxeva" },
  { name: "Twitch", handle: "elysiumxeva", url: TWITCH_URL },
  { name: "YouTube", handle: "@elysiumfr", url: YOUTUBE_URL },
  { name: "Discord", handle: "Serveur officiel", url: DISCORD_URL },
] as const;

export interface RosterPlayer {
  id: string;
  pseudo: string;
  role: string;
  game: "EVA" | "Rocket League";
  roster: string;
  bio: string;
}

export const SAMPLE_PLAYERS: readonly RosterPlayer[] = [
  { id: "p1", pseudo: "Kaelen", role: "IGL / Entry", game: "EVA", roster: "Elysium Alpha", bio: "Capitaine du pôle EVA, spécialiste des prises de zones rapides." },
  { id: "p2", pseudo: "Valkyr", role: "Flex / Support", game: "EVA", roster: "Elysium Alpha", bio: "Couverture tactique et contrôle de l'arène sous pression." },
  { id: "p3", pseudo: "Aether", role: "Striker", game: "Rocket League", roster: "Elysium RL", bio: "Mécaniques aériennes et pression offensive constante en 3v3." },
  { id: "p4", pseudo: "Solis", role: "Third Man", game: "Rocket League", roster: "Elysium RL", bio: "Relance propre et verrouillage défensif sur les transitions." },
];

export interface MatchEntry {
  id: string;
  game: "EVA" | "Rocket League";
  roster: string;
  opponent: string;
  competition: string;
  date: string;
  status: "upcoming" | "finished";
  scoreUs?: number;
  scoreThem?: number;
}

export const SAMPLE_MATCHES: readonly MatchEntry[] = [
  { id: "m1", game: "EVA", roster: "Elysium Alpha", opponent: "Aegis Vanguard", competition: "EVA National League", date: "12 déc. 2026 · 20h30", status: "upcoming" },
  { id: "m2", game: "Rocket League", roster: "Elysium RL", opponent: "Nova Apex", competition: "RLCS Open Qualifier FR", date: "28 nov. 2026", status: "finished", scoreUs: 3, scoreThem: 1 },
  { id: "m3", game: "EVA", roster: "Elysium Alpha", opponent: "Kronos Arena", competition: "EVA Cup Automne", date: "21 nov. 2026", status: "finished", scoreUs: 16, scoreThem: 11 },
  { id: "m4", game: "Rocket League", roster: "Elysium RL", opponent: "Pulse Esport", competition: "French Trophy", date: "14 nov. 2026", status: "finished", scoreUs: 3, scoreThem: 2 },
];

export const SHOP_ITEMS = [
  {
    id: "jersey-2026",
    badge: "Maillot officiel",
    name: "Maillot officiel Elysium 2026",
    price: "49,90 €",
    description:
      "Un maillot sublimé léger et respirant, conçu pour la compétition comme pour soutenir Elysium au quotidien.",
    image: "https://i.ibb.co/ZR8f8kCd/13.jpg",
    url: "https://eliminate.fr/elysium",
    cta: "Acheter le maillot — 49,90 €",
    features: ["Maille respirante 100 % polyester européen", "Fabriqué et assemblé en France", "Tailles XS à 6XL"],
  },
  {
    id: "sleeves-2026",
    badge: "Accessoire officiel",
    name: "Manchettes Elysium 2026",
    price: "19,90 € / 29,90 €",
    description:
      "Les couleurs du maillot au bout des bras, à l'unité (19,90 €) ou par paire (29,90 €).",
    image: "https://i.ibb.co/tShCYSk/12.jpg",
    url: "https://eliminate.fr/produit/elysium-manchette-2026/",
    cta: "Acheter les manchettes",
    features: ["Glisse fluide compétition", "Finition obsidienne & or divin", "Disponible à l'unité ou en paire"],
  },
] as const;

export const OPEN_ROLES = [
  { id: "r1", game: "EVA", title: "Joueur compétitif EVA", summary: "Niveau ligue nationale, disponibilité 3 soirs/semaine en arène." },
  { id: "r2", game: "Rocket League", title: "Joueur 3v3 — GC3 / SSL", summary: "Mentalité équipe, expérience tournois FR/EU et replays structurés." },
  { id: "r3", game: "Staff", title: "Coach / Analyste", summary: "Préparation tactique, revue de matchs et suivi de progression." },
] as const;