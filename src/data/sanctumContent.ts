import type { StationId } from "@/three/sanctumFlight";

export interface PosterCopy {
  eyebrow: string;
  headline: string;
  subline: string;
  accent: string;
}

export const SANCTUM_POSTERS: Partial<Record<StationId, PosterCopy>> = {
  manifeste: {
    eyebrow: "L'ELYSIUM",
    headline: "L'ELYSIUM",
    subline:
      "Dans la mythologie grecque, l'Elysium est la demeure des hommes vertueux après la mort. Un paradis réservé aux héros et aux guerriers qui ont prouvé leur valeur.",
    accent: "#dbb965",
  },
  actus: {
    eyebrow: "Actualités",
    headline: "Actualités",
    subline: "Annonces, résultats, coulisses et interviews de l'équipe",
    accent: "#dbb965",
  },
  medias: {
    eyebrow: "Médiathèque",
    headline: "Médiathèque",
    subline: "Photos, vidéos, replays et clips de l'équipe",
    accent: "#d8c388",
  },
  staff: {
    eyebrow: "Staff & encadrement",
    headline: "Staff\n& encadrement",
    subline:
      "Managers, coachs et membres du bureau qui accompagnent les joueurs et développent le projet Elysium.",
    accent: "#dbb965",
  },
  adversaires: {
    eyebrow: "Adversaires",
    headline: "Adversaires",
    subline: "Bilan complet par adversaire, logos et historique des confrontations.",
    accent: "#f06a38",
  },
  competitions: {
    eyebrow: "Classement & compétitions",
    headline: "Classement\n& compétitions",
    subline: "Les compétitions disputées par Elysium, leur saison et notre position au classement.",
    accent: "#dbb965",
  },
  statistiques: {
    eyebrow: "Statistiques d'équipe",
    headline: "Statistiques\nd'équipe",
    subline: "Résultats, séries et historique à partir du score",
    accent: "#d8c388",
  },
  calendrier: {
    eyebrow: "Calendrier communautaire",
    headline: "Calendrier\ncommunautaire",
    subline: "Tournois, événements, streams et sessions ouvertes",
    accent: "#dbb965",
  },
  partenaires: {
    eyebrow: "Nos partenaires",
    headline: "Nos\npartenaires",
    subline: "Les entreprises qui soutiennent Elysium et partagent nos valeurs d'excellence.",
    accent: "#dbb965",
  },
  presse: {
    eyebrow: "Espace presse & médias",
    headline: "Espace\npresse & médias",
    subline: "Logos, charte et visuels téléchargeables pour les médias et partenaires.",
    accent: "#d8c388",
  },
  "a-propos": {
    eyebrow: "À propos d'Elysium",
    headline: "À\npropos d'Elysium",
    subline: "Histoire, valeurs, organisation — l'association derrière l'écusson.",
    accent: "#dbb965",
  },
  support: {
    eyebrow: "Support",
    headline: "Support",
    subline: "Une question, un problème ? Notre équipe vous répond en direct.",
    accent: "#d8c388",
  },
  soutenir: {
    eyebrow: "Soutien à l'association",
    headline: "Soutien\nà l'association",
    subline:
      "Chaque don finance directement la structure : matériel, déplacements en LAN, inscriptions aux compétitions et vie de la communauté.",
    accent: "#dbb965",
  },
};

export const PARTNER_TIERS = [
  {
    id: "bronze",
    label: "BRONZE",
    price: "196 € HT",
    engagement: "Sans engagement",
    description: "Logo sur le site web et mentions dans les publications.",
  },
  {
    id: "argent",
    label: "ARGENT",
    price: "356 € HT",
    engagement: "3 mois minimum",
    description: "Logo site web, présence sur les streams, accès aux événements.",
  },
  {
    id: "gold",
    label: "GOLD",
    price: "676 € HT",
    engagement: "6 mois minimum",
    description: "Visibilité maximale : logo sur maillots, réseaux sociaux, événements exclusifs.",
  },
] as const;

export const ABOUT_VALUES = [
  {
    title: "Excellence",
    text: "Nous ne participons pas, nous gagnons. Chaque entraînement, chaque match, chaque contenu doit porter l'écusson au plus haut.",
  },
  {
    title: "Intégrité",
    text: "Fair-play, respect et transparence. Les comptes de l'association sont présentés chaque année à l'assemblée générale.",
  },
  {
    title: "Communauté",
    text: "Une communauté soudée de joueurs, fans et partenaires. L'esport se vit ensemble, sur le serveur comme en arène.",
  },
] as const;

export const DONATION_USES = [
  {
    title: "Matériel & serveurs",
    text: "Périphériques, licences, serveurs d'entraînement et outils de production pour les streams.",
  },
  {
    title: "Déplacements en LAN",
    text: "Transport, hébergement et repas des joueurs lors des tournois en présentiel.",
  },
  {
    title: "Inscriptions & compétitions",
    text: "Frais d'inscription aux ligues et tournois officiels sur EVA et Rocket League.",
  },
  {
    title: "Vie de la communauté",
    text: "Événements Discord, lots pour les tournois communautaires et créations visuelles.",
  },
] as const;
