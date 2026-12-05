/* =========================================================
   Vague décorative en bas des heros
   ---------------------------------------------------------
   Par défaut : la vague dorée du hero d'accueil.
   Pour une vague propre à une page, il suffira d'écrire :
   <VagueHero src="/decorations/vagues/ma-nouvelle-vague.webp" />

   En janvier, ajoute aussi le feu d'artifice dans le hero (FeuxHero).
   ========================================================= */

import FeuxHero from "../ambiance/FeuxHero";

type VagueHeroProps = {
  src?: string;
  className?: string;
};

export default function VagueHero({
  src = "/decorations/vagues/vague_longue_dore_hero.webp",
  className = "",
}: VagueHeroProps) {
  return (
    <>
      <FeuxHero />
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={`hero__wave ${className}`}
      />
    </>
  );
}
