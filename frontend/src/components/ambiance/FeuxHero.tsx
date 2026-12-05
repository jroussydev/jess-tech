// FeuxHero.tsx : feu d'artifice limité au hero, en janvier
// Rendu par VagueHero, donc présent automatiquement dans tous les heros.
import ClientOnly from "../ClientOnly";
import Ambiance from "./Ambiance";
import { saisonActuelle } from "./saison";

function Feux() {
  if (saisonActuelle() !== "nouvel-an") return null;
  // zIndex 0 : derrière .hero__container (z-10), donc derrière le texte
  return <Ambiance effet="feux" section zIndex={0} />;
}

export default function FeuxHero() {
  return (
    <ClientOnly>
      <Feux />
    </ClientOnly>
  );
}
