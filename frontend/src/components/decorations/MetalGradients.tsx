import { useEffect, useRef } from "react";

/* Couleurs reprises de .fx-metal et .fx-metal.is-gold (index.css) */
const metalStops: [number, string][] = [
  [0, "#2a55b8"], [0.12, "#3b6fd6"], [0.24, "#6fa3ff"], [0.3, "#f0f5ff"],
  [0.38, "#3b82f6"], [0.5, "#2a55b8"], [0.6, "#3b6fd6"], [0.68, "#6fa3ff"],
  [0.78, "#d4a843"], [0.83, "#fff8dc"], [0.88, "#b8902f"], [0.94, "#3b6fd6"],
  [1, "#2a55b8"],
];

const goldStops: [number, string][] = [
  [0, "#a8822c"], [0.14, "#e2bd5c"], [0.22, "#fff8dc"], [0.3, "#d4a843"],
  [0.45, "#a8822c"], [0.6, "#d9b250"], [0.68, "#fdf0c4"], [0.76, "#d4a843"],
  [1, "#a8822c"],
];

function Stops({ stops }: { stops: [number, string][] }) {
  return (
    <>
      {stops.map(([offset, color]) => (
        <stop key={offset} offset={offset} stopColor={color} />
      ))}
    </>
  );
}

/**
 * Dégradés SVG animés pour les icônes métal (.fx-metal-icon, .fx-metal-icon-fill).
 * Le SVG est invisible : il sert seulement de « réserve » de dégradés,
 * appelés en CSS avec url(#fx-metal-stroke), etc.
 */
export default function MetalGradients() {
  const svgRef = useRef<SVGSVGElement>(null);

  // Respecte le réglage « réduire les animations » du système
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      svgRef.current?.pauseAnimations();
    }
  }, []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      className="pointer-events-none absolute"
    >
      <defs>
        {/* Icônes Lucide (repère 24 × 24) : le dégradé fait 2 largeurs d'icône */}
        <linearGradient
          id="fx-metal-stroke"
          gradientUnits="userSpaceOnUse"
          x1="0" y1="0" x2="48" y2="0"
          spreadMethod="repeat"
        >
          <Stops stops={metalStops} />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            from="0 0"
            to="-48 0"
            dur="6s"
            repeatCount="indefinite"
          />
        </linearGradient>

        <linearGradient
          id="fx-metal-stroke-gold"
          gradientUnits="userSpaceOnUse"
          x1="0" y1="0" x2="48" y2="0"
          spreadMethod="repeat"
        >
          <Stops stops={goldStops} />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            from="0 0"
            to="-48 0"
            dur="6s"
            repeatCount="indefinite"
          />
        </linearGradient>

        {/* Icônes pleines (réseaux sociaux) : dégradé relatif à chaque icône */}
        <linearGradient
          id="fx-metal-fill"
          x1="0" y1="0" x2="2" y2="0"
          spreadMethod="repeat"
        >
          <Stops stops={metalStops} />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            from="0 0"
            to="-2 0"
            dur="6s"
            repeatCount="indefinite"
          />
        </linearGradient>
      </defs>
    </svg>
  );
}
