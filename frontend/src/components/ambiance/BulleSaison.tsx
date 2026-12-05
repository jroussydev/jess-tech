// BulleSaison.tsx : bulle d'accueil saisonnière du hero de la page d'accueil
// - Ordinateur (≥ 1024 px) : posée sur la photo, pointe vers Jess
// - Mobile et tablette : petit bandeau en bas de l'écran
// Une seule fois par visite, uniquement quand un effet est actif.
import { useEffect, useState } from "react";
import { X } from "lucide-react";

import ClientOnly from "../ClientOnly";
import { couperEffets, useAmbiance } from "./saison";

const CLE_VUE = "jt-bulle-saison-vue";
const DELAI_APPARITION = 1500; // ms, pour laisser le titre se lire d'abord
const DUREE_ORDINATEUR = 12000;
const DUREE_MOBILE = 7000;

function dejaVue(): boolean {
  try {
    return sessionStorage.getItem(CLE_VUE) === "1";
  } catch {
    return false;
  }
}

function marquerVue() {
  try {
    sessionStorage.setItem(CLE_VUE, "1");
  } catch {
    /* sans stockage, elle réapparaîtra à la prochaine visite de l'accueil */
  }
}

function Bulle() {
  const message = useAmbiance()?.message;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!message || dejaVue()) return;

    const estMobile = window.matchMedia("(max-width: 1023px)").matches;
    let fermeture = 0;

    const apparition = window.setTimeout(() => {
      setVisible(true);
      marquerVue();
      fermeture = window.setTimeout(
        () => setVisible(false),
        estMobile ? DUREE_MOBILE : DUREE_ORDINATEUR,
      );
    }, DELAI_APPARITION);

    return () => {
      window.clearTimeout(apparition);
      window.clearTimeout(fermeture);
    };
  }, [message]);

  if (!message || !visible) return null;

  return (
    <div
      role="status"
      className="
        bulle-saison
        card-glow
        fixed bottom-4 left-4 right-4 z-[10000]
        rounded-2xl
        bg-[#020817]/95 backdrop-blur-md
        p-4 pr-11
        text-slate-200

        lg:absolute lg:bottom-auto lg:left-auto
        lg:right-[16%] lg:top-4 lg:z-20
        lg:w-[21rem]
      "
    >
      {/* Pointe de la bulle, tournée vers Jess (ordinateur seulement) */}
      <span
        aria-hidden="true"
        className="
          absolute -left-2 bottom-6 hidden h-4 w-4 rotate-45
          border-b border-l border-[rgba(8,131,212,0.45)]
          bg-[#020817]
          lg:block
        "
      />

      <p className="!m-0 font-semibold text-white">
        Bonjour et bienvenue chez{" "}
        <span className="whitespace-nowrap">
          Jess <span className="text-[#2E7BFF]">Tech</span> !
        </span>
      </p>
      <p className="!mb-0 !mt-1 text-sm leading-6 text-slate-300">
        {message}
      </p>

      <button
        type="button"
        onClick={() => {
          couperEffets();
          setVisible(false);
        }}
        className="mt-2 text-xs text-slate-400 underline underline-offset-2 transition hover:text-white"
      >
        Couper les effets
      </button>

      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Fermer le message d'accueil"
        className="absolute right-3 top-3 rounded-md p-1 text-slate-400 transition hover:text-white"
      >
        <X size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

export default function BulleSaison() {
  return (
    <ClientOnly>
      <Bulle />
    </ClientOnly>
  );
}
