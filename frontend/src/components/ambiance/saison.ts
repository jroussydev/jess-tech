// saison.ts : le calendrier des ambiances, leurs messages, et le choix « couper les effets »
// - Les effets du calendrier s'affichent uniquement dans les heros (derrière le texte).
// - La traînée d'étincelles du curseur est active toute l'année, sur tout le site.
//
// Pour tester sans attendre, ajoute à l'URL :
//   ?ambiance=noel, ?ambiance=printemps…  → une période du calendrier (avec sa bulle)
//   ?ambiance=papillons, ?ambiance=feux… → un effet seul
//   ?ambiance=aucune                     → rien
// Le paramètre de test passe avant le bouton « Couper les effets ».
import { useSyncExternalStore } from "react";
import { PRESETS, type Effet } from "./presets";

export type Ambiance = {
  id: string;
  /** Effets affichés dans les heros, derrière le texte */
  effets: Effet[];
  /** Texte de la bulle d'accueil (sous « Bonjour et bienvenue chez Jess Tech ! ») */
  message?: string;
};

type Periode = Ambiance & {
  /** [mois, jour] inclus, mois de 1 à 12 */
  du: [number, number];
  au: [number, number];
};

/* ---------- Le calendrier ----------
   Les périodes sont lues dans l'ordre : la première qui correspond gagne.
   En dehors de ces dates, le site s'affiche sans effet. */

const CALENDRIER: Periode[] = [
  {
    id: "nouvel-an",
    du: [1, 1], au: [1, 7],
    effets: ["feux"],
    message: "Meilleurs vœux pour cette nouvelle année ! Que vos projets prennent leur envol. Bonne navigation 🤗",
  },
  {
    id: "saint-valentin",
    du: [2, 1], au: [2, 15],
    effets: ["coeurs"],
    message: "Un peu d'amour pour la Saint-Valentin… et pour les beaux projets web ! Bonne navigation 🤗",
  },
  {
    id: "printemps",
    du: [3, 20], au: [4, 20],
    effets: ["papillons"],
    message: "Le printemps est arrivé : le moment idéal pour donner un coup de frais à votre site. Bonne navigation 🤗",
  },
  {
    id: "fete-nationale",
    du: [7, 13], au: [7, 14],
    effets: ["lanternes"],
    message: "Des lanternes s'élèvent pour la fête nationale. Bon 14 Juillet et bonne navigation 🤗",
  },
  {
    id: "ete",
    du: [7, 15], au: [8, 15],
    effets: ["bulles"],
    message: "C'est l'été ! Je vous souhaite de belles vacances, et je reste joignable si besoin. Bonne navigation 🤗",
  },
  {
    id: "rentree",
    du: [9, 1], au: [9, 15],
    effets: ["avions"],
    message: "C'est la rentrée : l'occasion parfaite pour lancer votre projet de site. Bonne navigation 🤗",
  },
  {
    id: "automne",
    du: [10, 15], au: [10, 31],
    effets: ["feuilles"],
    message: "L'automne s'installe, les feuilles tombent… et les idées poussent ! Bonne navigation 🤗",
  },
  {
    id: "noel",
    du: [12, 8], au: [12, 31],
    effets: ["lucioles"],
    message: "Les effets lumineux sont de sortie pour les fêtes. Bonne navigation et passez de bonnes fêtes 🤗",
  },
];

function ambianceParDate(d = new Date()): Ambiance | null {
  const jour = (d.getMonth() + 1) * 100 + d.getDate(); // 8 décembre → 1208
  return CALENDRIER.find(({ du, au }) => jour >= du[0] * 100 + du[1] && jour <= au[0] * 100 + au[1]) ?? null;
}

// undefined : pas de paramètre de test dans l'URL
function ambianceDeTest(): Ambiance | null | undefined {
  const test = new URLSearchParams(window.location.search).get("ambiance");
  if (!test) return undefined;
  if (test === "aucune") return null;

  const periode = CALENDRIER.find((p) => p.id === test);
  if (periode) return periode;

  if (test in PRESETS) {
    const effet = test as Effet;
    // Le curseur est déjà actif toute l'année : rien à ajouter dans les heros
    return { id: "test", effets: effet === "curseur" ? [] : [effet] };
  }
  return undefined;
}

/* ---------- « Couper les effets » (retenu dans le navigateur du visiteur) ---------- */

const CLE_COUPURE = "jt-ambiance-coupee";
const abonnes = new Set<() => void>();

function effetsCoupes(): boolean {
  try {
    return localStorage.getItem(CLE_COUPURE) === "1";
  } catch {
    return false; // stockage indisponible (navigation privée stricte…)
  }
}

export function couperEffets() {
  try {
    localStorage.setItem(CLE_COUPURE, "1");
  } catch {
    /* tant pis : la coupure vaudra pour cette page seulement */
  }
  abonnes.forEach((prevenir) => prevenir());
}

function abonner(prevenir: () => void) {
  abonnes.add(prevenir);
  return () => {
    abonnes.delete(prevenir);
  };
}

/**
 * L'ambiance du jour, ou null si aucune période en cours ou si le visiteur a coupé les effets.
 * À utiliser uniquement dans le navigateur (à l'intérieur de <ClientOnly>).
 */
export function useAmbiance(): Ambiance | null {
  const coupes = useSyncExternalStore(abonner, effetsCoupes, () => false);
  const test = ambianceDeTest();
  if (test !== undefined) return test;
  return coupes ? null : ambianceParDate();
}

/**
 * La traînée d'étincelles du curseur : toute l'année,
 * sauf si le visiteur a coupé les effets (ou avec ?ambiance=aucune).
 */
export function useCurseurActif(): boolean {
  const coupes = useSyncExternalStore(abonner, effetsCoupes, () => false);
  const test = ambianceDeTest();
  if (test === null) return false;
  if (test !== undefined) return true;
  return !coupes;
}
