// presets.ts : les effets d'ambiance utilisés sur jesstech.fr
// (repris de la galerie « Effets d'ambiance pleine page »)

export type Souris = { x: number; y: number };

export type Preset<S> = {
  /** true : on n'efface pas l'image à chaque frame (traînées) */
  keep?: boolean;
  create: (w: number, h: number) => S;
  frame: (ctx: CanvasRenderingContext2D, state: S, dt: number, w: number, h: number, t: number, m: Souris) => void;
};

/* ---------- Outils communs ---------- */

const R = (a: number, b: number) => a + Math.random() * (b - a);

// Nombre de particules selon la surface : petit écran = moins de particules
const N = (base: number, w: number, h: number) =>
  Math.round(base * Math.min(1.4, Math.max(0.25, (w * h) / 1e6)));

const wrap = (p: { x: number; y: number }, w: number, h: number, m = 10) => {
  if (p.x < -m) p.x = w + m;
  else if (p.x > w + m) p.x = -m;
  if (p.y < -m) p.y = h + m;
  else if (p.y > h + m) p.y = -m;
};

// Étoile à 4 branches
function star4(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - s);
  ctx.quadraticCurveTo(x, y, x + s, y);
  ctx.quadraticCurveTo(x, y, x, y + s);
  ctx.quadraticCurveTo(x, y, x - s, y);
  ctx.quadraticCurveTo(x, y, x, y - s);
  ctx.fill();
}

/* ---------- Lucioles (doré soutenu : visibles sur fond blanc comme sombre) ---------- */

type Luciole = { x: number; y: number; a: number; v: number; o: number; f: number; r: number };

const lucioles: Preset<Luciole[]> = {
  // Densité : baisse le 50 pour un rendu plus discret (35 sur une page claire)
  create: (w, h) =>
    Array.from({ length: N(50, w, h) }, () => ({
      x: R(0, w), y: R(0, h), a: R(0, 6.3), v: R(10, 30), o: R(0, 6.3), f: R(0.6, 1.4), r: R(1.5, 3),
    })),
  frame(ctx, P, dt, w, h, t) {
    for (const p of P) {
      p.a += R(-4.5, 4.5) * dt; // trajectoire qui erre
      p.x += Math.cos(p.a) * p.v * dt;
      p.y += Math.sin(p.a) * p.v * dt;
      wrap(p, w, h);
      const k = Math.max(0, Math.sin(t * p.f + p.o)); // s'allume puis s'éteint
      if (k < 0.01) continue;
      // halo doré soutenu
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
      g.addColorStop(0, `rgba(212,168,67,${k * 0.9})`);
      g.addColorStop(0.3, `rgba(212,168,67,${k * 0.35})`);
      g.addColorStop(1, "rgba(212,168,67,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 6, 0, 7);
      ctx.fill();
      // petit cœur net
      ctx.globalAlpha = k;
      ctx.fillStyle = "#b8862b";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 0.7, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  },
};

/* ---------- Traînée d'étincelles derrière le curseur ---------- */

type Etincelle = { x: number; y: number; vx: number; vy: number; life: number; max: number; s: number; c: string };
type CurseurState = { P: Etincelle[]; lx: number | null; ly: number | null };

const curseur: Preset<CurseurState> = {
  create: () => ({ P: [], lx: null, ly: null }),
  frame(ctx, st, dt, _w, _h, _t, m) {
    if (m.x > -1e3) {
      const d = st.lx == null || st.ly == null ? 0 : Math.hypot(m.x - st.lx, m.y - st.ly);
      for (let i = 0; i < Math.min(6, d / 6); i++) {
        // plus la souris va vite, plus il y en a
        st.P.push({
          x: m.x + R(-4, 4), y: m.y + R(-4, 4), vx: R(-30, 30), vy: R(-40, 10),
          life: 0, max: R(0.5, 1), s: R(3, 7), c: Math.random() < 0.75 ? "#f5d27a" : "#93c5fd",
        });
      }
      st.lx = m.x;
      st.ly = m.y;
    }
    st.P = st.P.filter((p) => (p.life += dt) < p.max);
    for (const p of st.P) {
      p.vy += 60 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const k = 1 - p.life / p.max;
      ctx.globalAlpha = k;
      ctx.fillStyle = p.c;
      star4(ctx, p.x, p.y, p.s * k);
    }
  },
};

/* ---------- Feu d'artifice ---------- */

type Fusee = { x: number; y: number; vy: number };
type Eclat = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string };
type FeuxState = { F: Fusee[]; P: Eclat[]; next: number; g: number };

const feux: Preset<FeuxState> = {
  keep: true, // on n'efface pas l'image : on l'estompe pour garder les traînées
  create: (_w, h) => ({ F: [], P: [], next: 0, g: Math.max(0.4, h / 900) }),
  frame(ctx, st, dt, w, h) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,.2)";
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    const grav = 300 * st.g;
    if ((st.next -= dt) <= 0) {
      st.next = R(0.5, 1.4);
      const haut = h * R(0.5, 0.8);
      st.F.push({ x: R(w * 0.15, w * 0.85), y: h, vy: -Math.sqrt(2 * grav * haut) });
    }
    const C = ["#f5d27a", "#d4a843", "#93c5fd", "#3b82f6", "#ffffff"];
    st.F = st.F.filter((f) => {
      f.vy += grav * dt;
      f.y += f.vy * dt;
      ctx.fillStyle = "#ffe9b0";
      ctx.fillRect(f.x - 1.5, f.y - 1.5, 3, 3);
      if (f.vy < 0) return true;
      const c = C[(Math.random() * C.length) | 0];
      const n = 70; // la fusée éclate
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * 6.283 + R(-0.05, 0.05);
        const v = R(60, 240) * Math.sqrt(st.g);
        st.P.push({ x: f.x, y: f.y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, life: 0, max: R(1, 1.8), c });
      }
      return false;
    });
    st.P = st.P.filter((p) => (p.life += dt) < p.max);
    for (const p of st.P) {
      p.vx *= 1 - 1.4 * dt;
      p.vy = p.vy * (1 - 1.4 * dt) + grav * 0.35 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      ctx.globalAlpha = 1 - p.life / p.max;
      ctx.fillStyle = p.c;
      ctx.fillRect(p.x - 1, p.y - 1, 2.2, 2.2);
    }
  },
};

export const PRESETS = { lucioles, curseur, feux };
export type Effet = keyof typeof PRESETS;
