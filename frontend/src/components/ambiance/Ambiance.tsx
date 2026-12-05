// Ambiance.tsx : calque canvas pour les effets de presets.ts
// <Ambiance effet="lucioles" />               → tout l'écran (position: fixed)
// <Ambiance effet="feux" section zIndex={0} /> → seulement dans le bloc parent (position: relative)
import { useEffect, useRef } from "react";
import { PRESETS, type Effet, type Preset } from "./presets";

type AmbianceProps = {
  effet: Effet;
  zIndex?: number;
  section?: boolean;
};

export default function Ambiance({ effet, zIndex = 9999, section = false }: AmbianceProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fx = PRESETS[effet] as unknown as Preset<unknown>;
    const cv = ref.current;
    if (!fx || !cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2); // net sans surcharger
    const m = { x: -1e4, y: -1e4 }; // position de la souris
    let w = 0;
    let h = 0;
    let state: unknown = null;
    let raf = 0;
    let last = performance.now();
    let t = 0;

    const size = () => {
      const nw = cv.clientWidth;
      const reset = state === null || nw !== w; // la barre d'adresse mobile ne relance pas tout
      w = nw;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reset) state = fx.create(w, h);
    };

    // requestAnimationFrame se met en pause tout seul quand l'onglet est caché
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;
      if (!fx.keep) ctx.clearRect(0, 0, w, h);
      fx.frame(ctx, state, dt, w, h, t, m);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect(); // marche en plein écran comme dans une section
      m.x = e.clientX - r.left;
      m.y = e.clientY - r.top;
    };

    const ro = new ResizeObserver(size); // suit la taille du canvas, pas seulement la fenêtre

    size();
    raf = requestAnimationFrame(loop);
    ro.observe(cv);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [effet]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: section ? "absolute" : "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex,
      }}
    />
  );
}
