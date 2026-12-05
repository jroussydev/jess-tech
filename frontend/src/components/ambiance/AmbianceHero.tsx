// AmbianceHero.tsx : les effets du calendrier, limités au hero et derrière le texte
// Rendu par VagueHero, donc présent automatiquement dans tous les heros.
import ClientOnly from "../ClientOnly";
import Ambiance from "./Ambiance";
import { useAmbiance } from "./saison";

function EffetsHero() {
  const ambiance = useAmbiance();
  if (!ambiance) return null;

  // zIndex 0 : derrière .hero__container (z-10), donc derrière le texte
  return (
    <>
      {ambiance.effets.map((effet) => (
        <Ambiance key={effet} effet={effet} section zIndex={0} />
      ))}
    </>
  );
}

export default function AmbianceHero() {
  return (
    <ClientOnly>
      <EffetsHero />
    </ClientOnly>
  );
}
