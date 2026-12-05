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

// Feuille d'érable : la moitié droite, recopiée en miroir
const ERABLE: [number, number][] = [[0, -1], [0.14, -0.66], [0.34, -0.78], [0.28, -0.42], [0.62, -0.56], [0.54, -0.32],
  [0.9, -0.26], [0.64, -0.02], [0.74, 0.1], [0.38, 0.14], [0.42, 0.34], [0.08, 0.26], [0.05, 0.42]];

function erable(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ERABLE.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x * s, y * s));
  for (let i = ERABLE.length - 1; i >= 0; i--) ctx.lineTo(-ERABLE[i][0] * s, ERABLE[i][1] * s);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(60,20,0,.35)"; // la tige et les nervures
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.95);
  ctx.lineTo(0, -s * 0.9);
  for (const [x, y] of [[0.82, -0.26], [0.66, 0.08]]) {
    ctx.moveTo(0, s * 0.2);
    ctx.lineTo(x * s, y * s);
    ctx.moveTo(0, s * 0.2);
    ctx.lineTo(-x * s, y * s);
  }
  ctx.stroke();
}

function heart(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.45);
  ctx.bezierCurveTo(-s * 1.2, -s * 0.3, -s * 0.5, -s * 1.1, 0, -s * 0.45);
  ctx.bezierCurveTo(s * 0.5, -s * 1.1, s * 1.2, -s * 0.3, 0, s * 0.45);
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
          life: 0, max: R(0.5, 1), s: R(3, 7), c: Math.random() < 0.75 ? "#d4a843" : "#3b82f6", // or et bleu pleins : visibles sur blanc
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

/* ---------- Cœurs qui s'envolent (Saint-Valentin) ---------- */

type Coeur = { x: number; y: number; s: number; v: number; o: number; c: string };

const coeurs: Preset<Coeur[]> = {
  create: (w, h) =>
    Array.from({ length: N(34, w, h) }, () => ({
      x: R(0, w), y: R(0, h * 1.2), s: R(6, 14), v: R(30, 70), o: R(0, 6.3),
      c: ["#f472b6", "#e85d75", "#fda4af", "#d4a843"][(Math.random() * 4) | 0],
    })),
  frame(ctx, P, dt, w, h, t) {
    for (const p of P) {
      p.y -= p.v * dt;
      if (p.y < -20) { p.y = h + 20; p.x = R(0, w); }
      ctx.globalAlpha = Math.min(1, p.y / (h * 0.35)) * 0.9; // s'efface en montant
      ctx.fillStyle = p.c;
      ctx.save();
      ctx.translate(p.x + Math.sin(t * 1.4 + p.o) * 12, p.y);
      ctx.rotate(Math.sin(t + p.o) * 0.3);
      heart(ctx, p.s);
      ctx.restore();
    }
  },
};

/* ---------- Papillons (printemps) ---------- */

type Papillon = { x: number; y: number; a: number; v: number; o: number; f: number; s: number; c: string };

const papillons: Preset<Papillon[]> = {
  create(w, h) {
    const C = ["#d4a843", "#3b82f6", "#f59e0b", "#60a5fa", "#e879a6"];
    return Array.from({ length: N(18, w, h) }, () => ({
      x: R(0, w), y: R(0, h), a: R(0, 6.3), v: R(30, 60), o: R(0, 6.3), f: R(9, 14), s: R(7, 12),
      c: C[(Math.random() * C.length) | 0],
    }));
  },
  frame(ctx, P, dt, w, h, t) {
    for (const p of P) {
      p.a += Math.sin(t * 0.7 + p.o) * 1.6 * dt; // vol en courbes
      p.x += Math.cos(p.a) * p.v * dt;
      p.y += Math.sin(p.a) * p.v * dt + Math.sin(t * 3 + p.o) * 12 * dt; // petits sauts
      wrap(p, w, h, 30);
      const flap = 0.25 + 0.75 * Math.abs(Math.sin(t * p.f + p.o)); // battement d'ailes
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.a + Math.PI / 2);
      ctx.fillStyle = p.c;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side * flap, 1);
        ctx.globalAlpha = 0.9;
        ctx.beginPath(); ctx.ellipse(p.s * 0.55, -p.s * 0.35, p.s * 0.6, p.s * 0.45, -0.5, 0, 7); ctx.fill();
        ctx.globalAlpha = 0.75;
        ctx.beginPath(); ctx.ellipse(p.s * 0.4, p.s * 0.35, p.s * 0.38, p.s * 0.3, 0.5, 0, 7); ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#3a3226";
      ctx.fillRect(-1, -p.s * 0.6, 2, p.s * 1.2); // le corps
      ctx.restore();
    }
  },
};

/* ---------- Bulles irisées (été) ---------- */

type Bulle = { x: number; y: number; r: number; v: number; o: number };

const bulles: Preset<Bulle[]> = {
  create: (w, h) =>
    Array.from({ length: N(32, w, h) }, () => ({
      x: R(0, w), y: R(0, h * 1.2), r: R(6, 22), v: R(25, 60), o: R(0, 6.3),
    })),
  frame(ctx, P, dt, w, h, t) {
    ctx.lineWidth = 1.4;
    for (const p of P) {
      p.y -= p.v * dt;
      if (p.y < -p.r * 2) { p.y = h + p.r * 2; p.x = R(0, w); }
      const x = p.x + Math.sin(t * 1.2 + p.o) * 10;
      const g = ctx.createLinearGradient(x - p.r, p.y - p.r, x + p.r, p.y + p.r); // reflets irisés
      g.addColorStop(0, "rgba(59,130,246,.85)");
      g.addColorStop(0.5, "rgba(212,168,67,.8)");
      g.addColorStop(1, "rgba(217,70,239,.6)");
      ctx.strokeStyle = g;
      ctx.fillStyle = "rgba(147,197,253,.08)";
      ctx.beginPath(); ctx.arc(x, p.y, p.r, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.75)";
      ctx.beginPath(); ctx.arc(x - p.r * 0.4, p.y - p.r * 0.4, p.r * 0.18, 0, 7); ctx.fill();
    }
  },
};

/* ---------- Lanternes célestes (fête nationale) ---------- */

type Lanterne = { x: number; y: number; s: number; v: number; o: number; f: number };

const lanternes: Preset<Lanterne[]> = {
  create: (w, h) =>
    Array.from({ length: N(24, w, h) }, () => ({
      x: R(0, w), y: R(0, h * 1.3), s: R(8, 16), v: R(12, 28), o: R(0, 6.3), f: R(0.7, 1.3),
    })),
  frame(ctx, P, dt, w, h, t) {
    for (const p of P) {
      p.y -= p.v * dt;
      if (p.y < -p.s * 3) { p.y = h + p.s * 3; p.x = R(0, w); }
      const x = p.x + Math.sin(t * 0.4 + p.o) * 14;
      const fl = 0.85 + 0.15 * Math.sin(t * p.f * 6 + p.o); // la flamme vacille
      const g = ctx.createRadialGradient(x, p.y, 0, x, p.y, p.s * 4);
      g.addColorStop(0, `rgba(255,180,80,${0.35 * fl})`);
      g.addColorStop(1, "rgba(255,150,60,0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, p.y, p.s * 4, 0, 7); ctx.fill();
      const b = ctx.createLinearGradient(x, p.y - p.s, x, p.y + p.s);
      b.addColorStop(0, "#ffd27a");
      b.addColorStop(1, "#e8762c");
      ctx.globalAlpha = fl;
      ctx.fillStyle = b;
      ctx.beginPath();
      ctx.moveTo(x - p.s * 0.6, p.y - p.s); ctx.lineTo(x + p.s * 0.6, p.y - p.s);
      ctx.lineTo(x + p.s * 0.42, p.y + p.s); ctx.lineTo(x - p.s * 0.42, p.y + p.s);
      ctx.closePath(); ctx.fill();
    }
  },
};

/* ---------- Avions en papier (rentrée) ---------- */

type Avion = { x: number; y: number; v: number; o: number; s: number; T: number[] };

const avions: Preset<Avion[]> = {
  create: (w, h) =>
    Array.from({ length: N(7, w, h) }, () => ({
      x: R(-w * 0.2, w), y: R(h * 0.1, h * 0.9), v: R(60, 110), o: R(0, 6.3), s: R(10, 16), T: [] as number[],
    })),
  frame(ctx, P, dt, w, h, t) {
    for (const p of P) {
      const vy = Math.cos(t * 0.8 + p.o) * 30; // vol plané en vagues
      p.x += p.v * dt;
      p.y += vy * dt;
      if (p.x > w + 40) { p.x = -40; p.y = R(h * 0.1, h * 0.9); p.T = []; }
      p.T.push(p.x, p.y);
      if (p.T.length > 120) p.T.splice(0, 2);
      ctx.setLineDash([3, 5]); // traînée en pointillés
      ctx.strokeStyle = "rgba(148,163,184,.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < p.T.length; i += 2) ctx[i ? "lineTo" : "moveTo"](p.T[i], p.T[i + 1]);
      ctx.stroke();
      ctx.setLineDash([]);
      const s = p.s;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(Math.atan2(vy, p.v));
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#3b82f6";
      ctx.lineWidth = 1.2;
      ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s, -s * 0.6); ctx.lineTo(-s * 0.55, 0); ctx.lineTo(-s, s * 0.6);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#dbe6f7"; // le pli
      ctx.beginPath(); ctx.moveTo(s, 0); ctx.lineTo(-s * 0.55, 0); ctx.lineTo(-s * 0.8, s * 0.3);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  },
};

/* ---------- Feuilles d'érable (automne) ---------- */

type Feuille = { x: number; y: number; s: number; v: number; o: number; f: number; c: string };

const feuilles: Preset<Feuille[]> = {
  create(w, h) {
    const C = ["#c2410c", "#dc2626", "#ea580c", "#d97706", "#b91c1c", "#d4a843"];
    return Array.from({ length: N(32, w, h) }, () => ({
      x: R(0, w), y: R(-h, h), s: R(9, 15), v: R(30, 60), o: R(0, 6.3), f: R(0.8, 1.6),
      c: C[(Math.random() * C.length) | 0],
    }));
  },
  frame(ctx, P, dt, w, h, t) {
    for (const p of P) {
      const sw = Math.sin(t * p.f + p.o);
      p.y += p.v * dt;
      p.x += (sw * 40 + 12) * dt; // balancier + petit vent
      if (p.y > h + 20) { p.y = -20; p.x = R(-20, w); }
      if (p.x > w + 20) p.x = -20;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(sw * 0.9 + p.o);
      ctx.scale(Math.cos(t * p.f * 0.7 + p.o), 1); // elle se retourne
      ctx.fillStyle = p.c;
      erable(ctx, p.s);
      ctx.restore();
    }
  },
};

export const PRESETS = { lucioles, curseur, feux, coeurs, papillons, bulles, lanternes, avions, feuilles };
export type Effet = keyof typeof PRESETS;
