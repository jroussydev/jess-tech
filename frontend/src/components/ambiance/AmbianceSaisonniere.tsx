// AmbianceSaisonniere.tsx : la traînée d'étincelles du curseur, toute l'année, sur tout le site
// (les effets du calendrier, eux, sont dans les heros : voir AmbianceHero.tsx)
// Placé une seule fois dans root.tsx.
import ClientOnly from "../ClientOnly";
import Ambiance from "./Ambiance";
import { useCurseurActif } from "./saison";

function Curseur() {
  if (!useCurseurActif()) return null;
  return <Ambiance effet="curseur" />;
}

export default function AmbianceSaisonniere() {
  // Le choix « couper les effets » n'est connu que dans le navigateur (pas au prerendering)
  return (
    <ClientOnly>
      <Curseur />
    </ClientOnly>
  );
}
