import { C, Counter, Dot, Light, S, Star, Svg, T, Thread, lineD } from "../visuals/kit";

/** 06 — Two north stars. Beats: (0) the confrontation, (1) the seam, (2) the way to one trusted number. */
export default function S06() {
  const W = 13.333, cxL = 3.42, cxR = W - 3.42, sx = W / 2;
  const ty = 5.5, x0 = 1.6, xStar = 11.72;
  const steps = ["Agree the definition", "Reconcile source totals", "Reuse approved\ntables & measures", "Business ownership"];
  const side = (cx: number, label: string, to: number, col: string, d: number) => (
    <>
      <T x={cx - 3} y={2.33} w={6} s={16} f="semi" c={C.grey} al="center" ls={0.15} d={d}>{label}</T>
      <T x={cx - 3} y={2.58} w={6} s={104} f="light" c={col} al="center" ls={-0.01} lh={1} d={d + 0.1} from="scale">
        <Counter to={to} dec={2} prefix="€" suffix="m" d={d + 0.2} dur={2.2} />
      </T>
    </>
  );
  return (
    <>
      <Light base="#0C0C0F" glows={[
        { x: cxL, y: 3.2, rx: 3.4, ry: 2.5, c: "#1F3353", a: 0.95 },
        { x: cxR, y: 3.2, rx: 3.4, ry: 2.5, c: "#4A2234", a: 0.85 },
        { x: sx, y: 3.2, rx: 0.42, ry: 2.1, c: C.coral, a: 0.16 },
      ]} />
      <T x={1.5} y={0.45} w={W - 3} s={38} f="semi" c={C.white} al="center" lh={1.04} d={0.1}>
        Different reports, different numbers:<br /><S c={C.coral}>Which one is correct?</S>
      </T>
      <Svg>
        <Star x={cxL} y={2.02} r={0.13} c="#DDE8FF" glow="#7FA6E8" twinkle d0={0.4} />
        <Star x={cxR} y={2.02} r={0.13} c="#FFE6DA" glow="#F2A3BA" twinkle d0={0.7} />
        {/* beat 1: the seam */}
        <Thread d={lineD([[sx, 1.85], [sx, 4.3]])} c={C.coral} w={1.6} b={1} d0={0.1} dur={1.1} />
        <Dot x={sx} y={3.15} r={0.05} c={C.coral} glow={C.coral} pulse b={1} d0={0.6} />
        {/* beat 2: the resolution thread */}
        <Thread d={lineD([[0.6, ty], [xStar - 0.25, ty]])} grad={["#5C6670", "#8FA6B0", C.mint]} gx={[0.6, xStar]} w={1.6} b={2} d0={0.1} dur={2.4}
          pulse={1} pulseDur={4} pulseColor={C.mint} />
        {steps.map((_, i) => <Dot key={i} x={x0 + i * 2.45} y={ty} r={0.075} c="#0C0C0F" stroke={i === 3 ? C.mint : C.ice} b={2} d0={0.3 + i * 0.45} />)}
        <Star x={xStar} y={ty} r={0.2} c={C.mint} glow={C.mint} twinkle b={2} d0={2.3} />
      </Svg>
      {side(cxL, "FINANCE  ·  MONTHLY NET REVENUE", 1.2, "#EEF3FF", 0.6)}
      {side(cxR, "SALES  ·  MONTHLY NET REVENUE", 1.28, "#FFF0E8", 0.9)}
      <T x={sx - 3.4} y={4.32} w={6.8} s={18} f="semi" c={C.coral} al="center" lh={1.08} b={1} d={0.5}>Same ERP.<br />Different rules for credit notes and month-end cut-offs.</T>
      {steps.map((s, i) => (
        <T key={i} x={x0 + i * 2.45 - 1.25} y={ty + 0.22} w={2.5} s={16} c={i === 3 ? C.mintLt : C.off} f={i === 3 ? "semi" : "reg"} al="center" lh={1.05}
          b={2} d={0.4 + i * 0.45}>{s.split("\n").map((l, j) => <span key={j}>{l}<br /></span>)}</T>
      ))}
      <T x={xStar - 1.3} y={ty + 0.22} w={2.6} s={16} f="semi" c={C.mint} al="center" b={2} d={2.4}>One trusted number</T>
      <T x={0.6} y={6.5} w={W - 1.2} s={14} c={C.grey} al="right" d={1.6}>Northstar  ·  fictional company, illustrative figures  ·  The business defines the meaning.</T>
    </>
  );
}
