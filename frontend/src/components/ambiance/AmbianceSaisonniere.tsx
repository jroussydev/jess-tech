// AmbianceSaisonniere.tsx : effets sur tout le site selon la période
// Placé une seule fois dans root.tsx.
import ClientOnly from "../ClientOnly";
import Ambiance from "./Ambiance";
import { saisonActuelle } from "./saison";

function Effets() {
  const saison = saisonActuelle();

  // Novembre-décembre : lucioles
  const lucioles = saison === "hiver";
  // Novembre à fin janvier : traînée d'étincelles derrière le curseur
  const curseur = saison === "hiver" || saison === "nouvel-an";

  return (
    <>
      {lucioles && <Ambiance effet="lucioles" />}
      {curseur && <Ambiance effet="curseur" />}
    </>
  );
}

export default function AmbianceSaisonniere() {
  // La date n'est connue que dans le navigateur (pas au prerendering)
  return (
    <ClientOnly>
      <Effets />
    </ClientOnly>
  );
}
