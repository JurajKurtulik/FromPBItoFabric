/* Scene kit: inch-based layout (1in = 144px on the 1920x1080 stage), pt-based type (1pt = 2px),
   and choreography props on every element: d = delay (s), b = beat at which it appears. */
import { createContext, useContext, useEffect, useId, useState, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import manifest from "../../public/assets/manifest.json";

export const I = 144;
export const px = (inch: number) => inch * I;
export const C = {
  gold: "#F2C811", teal: "#42B3AD", mint: "#78E5BF", cyan: "#46C8DC", blue: "#4598D0", violet: "#9472C9",
  magenta: "#D675B1", coral: "#E77A9A", ice: "#CFD8E3", star: "#FFF4E0", bronze: "#B9825A", silver: "#AEB9C4",
  champagne: "#D9C08A", white: "#FFFFFF", off: "#E8E6DF", grey: "#A7A9AC", muted: "#7C838B",
  violetLt: "#C4B0EC", magentaLt: "#E7B7D6", goldPale: "#F6DF7A", mintLt: "#A6F0D6", coralLt: "#F2A3BA", cyanLt: "#8EDDEA",
  gTeal: "#194449", gNavy: "#1F3353", gPlum: "#34284E",
};
export const EASE = [0.16, 1, 0.3, 1] as const;

/* ---------------- beat context ---------------- */
export const BeatCtx = createContext(0);
export function useBeat() { return useContext(BeatCtx); }
export function useShown(b = 0) { return useContext(BeatCtx) >= b; }

type Anim = { d?: number; b?: number; from?: "up" | "down" | "left" | "right" | "scale" | "fade" | "blur"; dur?: number };
const OFF: Record<string, object> = {
  up: { y: 26 }, down: { y: -26 }, left: { x: -36 }, right: { x: 36 }, scale: { scale: 0.86 }, fade: {}, blur: { filter: "blur(14px)" },
};

export function Appear({ d = 0, b = 0, from = "up", dur = 0.9, style, className, children }:
  Anim & { style?: CSSProperties; className?: string; children?: ReactNode }) {
  const shown = useShown(b);
  const reduced = useReducedMotion();
  const off = OFF[from];
  const hidden = { opacity: 0, ...off };
  const vis = { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" };
  return (
    <motion.div className={className} style={{ position: "absolute", ...style }}
      initial={reduced ? (shown ? vis : hidden) : hidden}
      animate={shown ? vis : hidden}
      transition={{ duration: reduced ? 0 : dur, delay: reduced || !shown ? 0 : d, ease: EASE }}>
      {children}
    </motion.div>
  );
}

/* ---------------- typography ---------------- */
type Face = "semi" | "light" | "reg" | "bold";
const FW: Record<Face, number> = { semi: 600, light: 300, reg: 400, bold: 700 };
export function T({ x, y, w, h, s = 18, f = "reg", c = C.off, al = "left", lh = 1.1, ls, it, wrap = true, children, ...a }:
  Anim & { x: number; y: number; w: number; h?: number; s?: number; f?: Face; c?: string; al?: "left" | "center" | "right";
    lh?: number; ls?: number; it?: boolean; wrap?: boolean; children: ReactNode }) {
  return (
    <Appear {...a} style={{
      left: px(x), top: px(y), width: px(w), height: h ? px(h) : undefined, fontSize: s * 2, fontWeight: FW[f], color: c,
      textAlign: al, lineHeight: lh, letterSpacing: ls !== undefined ? `${ls}em` : undefined, fontStyle: it ? "italic" : undefined,
      whiteSpace: wrap ? undefined : "nowrap",
    }}>{children}</Appear>
  );
}
/* inline helpers */
export const S = ({ c, f, s, it, children }: { c?: string; f?: Face; s?: number; it?: boolean; children: ReactNode }) =>
  <span style={{ color: c, fontWeight: f ? FW[f] : undefined, fontSize: s ? s * 2 : undefined, fontStyle: it ? "italic" : undefined }}>{children}</span>;

export function Kicker({ children, c, x = 0.6, y = 0.55, ...a }: Anim & { children: ReactNode; c: string; x?: number; y?: number }) {
  return <T x={x} y={y} w={10} s={14} f="semi" c={c} ls={0.19} {...a}><span style={{ textTransform: "uppercase" }}>{children}</span></T>;
}
export function Headline({ children, x = 0.6, y = 0.92, w = 9.5, s = 40, ...a }: Anim & { children: ReactNode; x?: number; y?: number; w?: number; s?: number; al?: "left" | "center" | "right"; c?: string }) {
  return <T x={x} y={y} w={w} s={s} f="semi" c={C.white} lh={1.02} ls={-0.01} from="up" {...a}>{children}</T>;
}

/* ---------------- product icons ---------------- */
export type IconKey = keyof typeof manifest;
export function Icon({ k, x, y, size, dim, glow, ...a }: Anim & { k: IconKey; x: number; y: number; size: number; dim?: boolean; glow?: string }) {
  const m = manifest[k];
  return (
    <Appear from="scale" {...a} style={{ left: px(x - size / 2), top: px(y - size / 2), width: px(size), height: px(size) }}>
      <img src={import.meta.env.BASE_URL + m.path} alt={m.label} className="icon"
        style={{ opacity: dim ? 0.38 : 1, filter: glow ? `drop-shadow(0 0 14px ${glow})` : undefined }} />
    </Appear>
  );
}

/* ---------------- chips, pills, nodes ---------------- */
export function Chip({ x, y, children, c = C.mint, fill = "#0E2E2C", s = 16, h = 0.4, minW = 0, glow, text, dash, ...a }:
  Anim & { x: number; y: number; children: ReactNode; c?: string; fill?: string; s?: number; h?: number; minW?: number; glow?: boolean; text?: string; dash?: boolean }) {
  return (
    <Appear from="scale" {...a} style={{ left: px(x), top: px(y), width: 0, height: 0 }}>
      <div className="chip" style={{
        height: px(h), minWidth: px(minW), fontSize: s * 2, color: text ?? c, borderColor: c, background: fill,
        boxShadow: glow ? `0 0 18px ${c}66, inset 0 0 12px ${c}22` : undefined, borderStyle: dash ? "dashed" : "solid",
        transform: "translate(-50%,-50%)",
      }}>{children}</div>
    </Appear>
  );
}
export function Pill({ x, y, children, grad, c = "#fff", bg, border, s = 12, ...a }:
  Anim & { x: number; y: number; children: ReactNode; grad?: string[]; c?: string; bg?: string; border?: string; s?: number }) {
  return (
    <Appear from="left" {...a} style={{ left: px(x), top: px(y) }}>
      <div className="pill" style={{ fontSize: s * 2, color: c, background: grad ? `linear-gradient(90deg, ${grad.join(",")})` : bg, borderColor: border ?? "transparent" }}>{children}</div>
    </Appear>
  );
}
export function NodeRing({ x, y, r, label, c = C.ice, s = 16, fill = "#0D141B", glow, ...a }:
  Anim & { x: number; y: number; r: number; label?: ReactNode; c?: string; s?: number; fill?: string; glow?: string }) {
  return (
    <Appear from="scale" {...a} style={{ left: px(x - r), top: px(y - r), width: px(2 * r), height: px(2 * r) }}>
      <div className="node-ring" style={{ borderColor: c, color: c, background: fill, fontSize: s * 2, boxShadow: glow ? `0 0 26px ${glow}` : undefined }}>{label}</div>
    </Appear>
  );
}

/* ---------------- SVG layer ---------------- */
export function Svg({ children, z = 1 }: { children: ReactNode; z?: number }) {
  return (
    <svg className="layer" viewBox="0 0 1920 1080" style={{ zIndex: z }} aria-hidden="true">
      <defs>
        <filter id="glow4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
        <filter id="glow10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>
      {children}
    </svg>
  );
}
type Pt = [number, number];
/** Catmull-Rom spline through points (inches) -> SVG path (px) */
export function spline(pts: Pt[], t = 0.5): string {
  const p = pts.map(([x, y]) => [px(x), px(y)] as Pt);
  if (p.length === 2) return `M${p[0][0]} ${p[0][1]}L${p[1][0]} ${p[1][1]}`;
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3];
    const c2 = [p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3];
    d += `C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`;
  }
  return d;
}
export const flowD = (a: Pt, b: Pt, k = 0.5) => {
  const dx = (b[0] - a[0]) * k;
  return `M${px(a[0])} ${px(a[1])}C${px(a[0] + dx)} ${px(a[1])} ${px(b[0] - dx)} ${px(b[1])} ${px(b[0])} ${px(b[1])}`;
};
export const lineD = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${px(x)} ${px(y)}`).join("");

/** An animated thread: draws itself, optional gradient (x-range in inches), glow, dash, arrow, travelling pulses. */
export function Thread({ d, c = C.teal, w = 1.8, grad, gx, op = 1, glow = true, dash, arrow, pulse, pulseDur = 3.2, pulseColor,
  d0 = 0, dur = 1.2, b = 0, cap = "round" }: {
  d: string; c?: string; w?: number; grad?: string[]; gx?: [number, number, number?, number?]; op?: number; glow?: boolean; dash?: string;
  arrow?: boolean; pulse?: number; pulseDur?: number; pulseColor?: string; d0?: number; dur?: number; b?: number; cap?: "round" | "butt";
}) {
  const shown = useShown(b);
  const reduced = useReducedMotion();
  const id = useId().replace(/:/g, "");
  const stroke = grad ? `url(#g${id})` : c;
  const anim = dash
    ? { initial: { opacity: 0 }, animate: { opacity: shown ? op : 0 }, transition: { duration: reduced ? 0 : 0.8, delay: reduced || !shown ? 0 : d0 } }
    : { initial: { pathLength: 0, opacity: 0 }, animate: shown ? { pathLength: 1, opacity: op } : { pathLength: 0, opacity: 0 },
        transition: { duration: reduced ? 0 : dur, delay: reduced || !shown ? 0 : d0, ease: EASE } };
  return (
    <g>
      {grad && (
        <defs>
          <linearGradient id={`g${id}`} gradientUnits="userSpaceOnUse" x1={px(gx?.[0] ?? 0)} y1={px(gx?.[2] ?? 0)} x2={px(gx?.[1] ?? 13.333)} y2={px(gx?.[3] ?? 0)}>
            {grad.map((s, i) => <stop key={i} offset={i / (grad.length - 1)} stopColor={s} />)}
          </linearGradient>
          <marker id={`m${id}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill={grad.at(-1)} />
          </marker>
        </defs>
      )}
      {arrow && !grad && (
        <defs><marker id={`m${id}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={c} /></marker></defs>
      )}
      {glow && !dash && <motion.path d={d} fill="none" stroke={stroke} strokeWidth={w * 4} strokeLinecap={cap} filter="url(#glow4)" style={{ opacity: 0.35 }} {...anim} />}
      <motion.path d={d} fill="none" stroke={stroke} strokeWidth={w * 2} strokeLinecap={cap} strokeDasharray={dash}
        markerEnd={arrow ? `url(#m${id})` : undefined} {...anim} className={dash ? "dash-flow" : undefined} />
      {pulse && shown && !reduced && Array.from({ length: pulse }).map((_, i) => (
        <g key={i} className="pulse-dot">
          <circle r="11" fill={pulseColor ?? c} opacity="0.18" />
          <circle r="4.5" fill={pulseColor ?? c} opacity="0.55" />
          <circle r="2" fill="#fff" />
          <animateMotion dur={`${pulseDur}s`} begin={`${d0 + dur * 0.6 + (i * pulseDur) / pulse}s`} repeatCount="indefinite" path={d} rotate="auto" />
        </g>
      ))}
    </g>
  );
}

export function Dot({ x, y, r, c, glow, stroke, sw = 1.5, d0 = 0, b = 0, op = 1, pulse }:
  { x: number; y: number; r: number; c?: string; glow?: string; stroke?: string; sw?: number; d0?: number; b?: number; op?: number; pulse?: boolean }) {
  const shown = useShown(b);
  const reduced = useReducedMotion();
  return (
    <motion.g initial={{ opacity: 0, scale: 0.2 }} animate={shown ? { opacity: op, scale: 1 } : { opacity: 0, scale: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.7, delay: reduced || !shown ? 0 : d0, ease: EASE }}
      style={{ transformOrigin: `${px(x)}px ${px(y)}px`, transformBox: "view-box" }}>
      {glow && <circle cx={px(x)} cy={px(y)} r={px(r) * 2.6} fill={glow} opacity={0.5} filter="url(#glow10)" className={pulse ? "breathe" : undefined} />}
      <circle cx={px(x)} cy={px(y)} r={px(r)} fill={c ?? "none"} stroke={stroke} strokeWidth={stroke ? sw * 2 : 0} />
    </motion.g>
  );
}

/** generic animated SVG shape group (fade/scale in) */
export function G({ children, d0 = 0, b = 0, op = 1, from = "fade", origin }:
  { children: ReactNode; d0?: number; b?: number; op?: number; from?: "fade" | "scale" | "up" | "down"; origin?: Pt }) {
  const shown = useShown(b);
  const reduced = useReducedMotion();
  const hid = { opacity: 0, ...(from === "scale" ? { scale: 0.6 } : from === "up" ? { y: 30 } : from === "down" ? { y: -30 } : {}) };
  return (
    <motion.g initial={hid} animate={shown ? { opacity: op, scale: 1, y: 0 } : hid}
      transition={{ duration: reduced ? 0 : 0.9, delay: reduced || !shown ? 0 : d0, ease: EASE }}
      style={origin ? { transformOrigin: `${px(origin[0])}px ${px(origin[1])}px`, transformBox: "view-box" } : undefined}>
      {children}
    </motion.g>
  );
}

/** Northstar four-point star (north ray longer) as SVG path, centred at inches */
export function starD(cx: number, cy: number, r: number) {
  const X = px(cx), Y = px(cy), R = px(r), n = R * 1.7, k = R * 0.16;
  return `M${X} ${Y - n}C${X + k * 0.4} ${Y - k * 2} ${X + k} ${Y - k} ${X + R} ${Y}C${X + k} ${Y + k} ${X + k * 0.4} ${Y + k * 2} ${X} ${Y + R}` +
    `C${X - k * 0.4} ${Y + k * 2} ${X - k} ${Y + k} ${X - R} ${Y}C${X - k} ${Y - k} ${X - k * 0.4} ${Y - k * 2} ${X} ${Y - n}Z`;
}
export function Star({ x, y, r, c = C.star, glow, d0 = 0, b = 0, twinkle, stroke, dash }:
  { x: number; y: number; r: number; c?: string; glow?: string; d0?: number; b?: number; twinkle?: boolean; stroke?: string; dash?: boolean }) {
  return (
    <G d0={d0} b={b} from="scale" origin={[x, y]}>
      {glow && <path d={starD(x, y, r * 1.25)} fill={glow} opacity={0.6} filter="url(#glow10)" className={twinkle ? "breathe" : undefined} />}
      <path d={starD(x, y, r)} fill={stroke ? "none" : c} stroke={stroke} strokeWidth={stroke ? 2 : 0} strokeDasharray={dash ? "6 6" : undefined} />
    </G>
  );
}

/* Ice glyphs (customer world) — SVG, inches */
export function Person({ x, y, s, c = C.ice, d0 = 0, b = 0 }: { x: number; y: number; s: number; c?: string; d0?: number; b?: number }) {
  return (
    <G d0={d0} b={b} from="up">
      <circle cx={px(x)} cy={px(y - s * 0.32)} r={px(s * 0.2)} fill="none" stroke={c} strokeWidth={2.6} />
      <path d={`M${px(x - s * 0.38)} ${px(y + s * 0.42)}C${px(x - s * 0.38)} ${px(y + s * 0.02)} ${px(x + s * 0.38)} ${px(y + s * 0.02)} ${px(x + s * 0.38)} ${px(y + s * 0.42)}`} fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" />
    </G>
  );
}
export function Sheet({ x, y, s, c = C.ice }: { x: number; y: number; s: number; c?: string }) {
  const w = px(s), h = px(s * 0.8), X = px(x) - w / 2, Y = px(y) - h / 2;
  return (
    <g stroke={c} strokeWidth={2.2} fill="none">
      <rect x={X} y={Y} width={w} height={h} rx={4} />
      <line x1={X} y1={Y + h / 3} x2={X + w} y2={Y + h / 3} /><line x1={X} y1={Y + (2 * h) / 3} x2={X + w} y2={Y + (2 * h) / 3} />
      <line x1={X + w / 3} y1={Y} x2={X + w / 3} y2={Y + h} />
    </g>
  );
}

/* ---------------- scene light (background) ---------------- */
export type Glow = { x: number; y: number; rx: number; ry?: number; c: string; a?: number; breathe?: boolean };
export function Light({ base, glows }: { base: string; glows: Glow[] }) {
  return (
    <div className="scene-light" style={{ background: base }} aria-hidden="true">
      {glows.map((g, i) => (
        <div key={i} className={"glow" + (g.breathe === false ? "" : " glow-breathe")} style={{
          left: px(g.x - g.rx * 1.6), top: px(g.y - (g.ry ?? g.rx) * 1.6), width: px(g.rx * 3.2), height: px((g.ry ?? g.rx) * 3.2),
          background: `radial-gradient(closest-side, ${g.c} 0%, ${g.c}00 100%)`, opacity: g.a ?? 0.5,
          animationDelay: `${-i * 2.3}s`,
        }} />
      ))}
    </div>
  );
}

/** rendered hero plate (Blender artwork), screen-blended, optional reveal from a point and slow drift */
export function Plate({ src, x = 0, y = 0, w = 13.333, op = 1, reveal, drift = true, shimmer, d0 = 0 }:
  { src: string; x?: number; y?: number; w?: number; op?: number; reveal?: [number, number]; drift?: boolean; shimmer?: boolean; d0?: number }) {
  const reduced = useReducedMotion();
  const url = `${import.meta.env.BASE_URL}assets/hero/${src}_2560.webp`;
  const at = reveal ? `${(reveal[0] / w) * 100}% ${(reveal[1] / (w * 9 / 16)) * 100}%` : "50% 50%";
  return (
    <motion.div className={"plate" + (drift && !reduced ? " plate-drift" : "")}
      style={{ left: px(x), top: px(y), width: px(w), height: px(w * 9 / 16), opacity: op }}
      initial={reduced ? false : reveal ? { clipPath: `circle(0% at ${at})` } : { opacity: 0 }}
      animate={reveal ? { clipPath: `circle(150% at ${at})` } : { opacity: op }}
      transition={{ duration: reveal ? 3.2 : 1.6, delay: d0, ease: [0.45, 0, 0.2, 1] }}>
      <img src={url} alt="" />
      {shimmer && !reduced && <div className="shimmer" />}
    </motion.div>
  );
}

/** number that counts up when its beat is reached */
export function Counter({ to, dec = 0, prefix = "", suffix = "", d = 0, dur = 1.8, b = 0 }:
  { to: number; dec?: number; prefix?: string; suffix?: string; d?: number; dur?: number; b?: number }) {
  const reduced = useReducedMotion();
  const shown = useShown(b);
  const [v, setV] = useState(reduced ? to : 0);
  useEffect(() => {
    if (reduced || !shown) { setV(reduced ? to : 0); return; }
    const c = animate(0, to, { duration: dur, delay: d, ease: EASE, onUpdate: setV });
    return () => c.stop();
  }, [shown, reduced]);
  return <>{prefix}{v.toFixed(dec)}{suffix}</>;
}

/** local darkening over rendered artwork (behind labels) */
export function Shade({ items }: { items: { x: number; y: number; rx: number; ry?: number; a?: number }[] }) {
  return (
    <div className="scene-light shade-layer" aria-hidden="true" style={{ background: "transparent" }}>
      {items.map((g, i) => (
        <div key={i} className="glow" style={{
          mixBlendMode: "normal", left: px(g.x - g.rx * 1.4), top: px(g.y - (g.ry ?? g.rx) * 1.4), width: px(g.rx * 2.8), height: px((g.ry ?? g.rx) * 2.8),
          background: `radial-gradient(closest-side, rgba(3,6,8,${g.a ?? 0.6}) 0%, rgba(3,6,8,${(g.a ?? 0.6) * 0.6}) 45%, rgba(3,6,8,0) 100%)`,
        }} />
      ))}
    </div>
  );
}

/** Fabric IQ shown as a neutral concept-lattice glyph (no logo) */
export function IqGlyph({ x, y, s = 0.42, d = 0, b = 0 }: { x: number; y: number; s?: number; d?: number; b?: number }) {
  return (
    <Appear d={d} b={b} from="scale" style={{ left: px(x - s / 2), top: px(y - s / 2), width: px(s), height: px(s) }}>
      <svg viewBox="0 0 40 40" width="100%" height="100%" aria-label="Fabric IQ (concept)">
        <g stroke="#B9A6EE" strokeWidth="2" fill="none" opacity=".9"><path d="M8 28L20 10L32 28Z" /><path d="M20 10L20 32" /></g>
        {[[8, 28], [20, 10], [32, 28], [20, 32]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="4.2" fill={i === 1 ? "#9472C9" : "#4598D0"} stroke="#E6DBFF" strokeWidth="1.2" />)}
      </svg>
    </Appear>
  );
}
