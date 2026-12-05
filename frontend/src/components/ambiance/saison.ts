// saison.ts : le calendrier des ambiances
// Pour tester une période sans attendre, ajoute à l'URL :
//   ?ambiance=hiver    → lucioles + étincelles (novembre-décembre)
//   ?ambiance=nouvel-an → feu d'artifice dans les heros (janvier)
//   ?ambiance=aucune   → rien

export type Saison = "hiver" | "nouvel-an" | null;

export function saisonActuelle(): Saison {
  const test = new URLSearchParams(window.location.search).get("ambiance");
  if (test === "hiver" || test === "nouvel-an") return test;
  if (test === "aucune") return null;

  const mois = new Date().getMonth(); // 0 = janvier, 10 = novembre, 11 = décembre
  if (mois === 10 || mois === 11) return "hiver";
  if (mois === 0) return "nouvel-an";
  return null;
}
