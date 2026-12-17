import { useReducedMotion } from "framer-motion";
import { C, Chip, Dot, G, Headline, Icon, Kicker, Light, NodeRing, S, Svg, T, Thread, flowD, lineD, px, useShown } from "../visuals/kit";

/** 13 — Untangling. Beat 0: the Before tangle. Beat 1: the seam opens and the After braid forms and fans out. */
export default function S13() {
  const reduced = useReducedMotion();
  const after = useShown(1);
  const seamX = 5.5, lanes = [3.05, 4.15, 5.25], depts = ["Sales", "Finance", "Logistics"];
  const src: [string, number][] = [["ERP", 3.5], ["CRM", 4.8]];
  const ingX = 7.05, panelX = 7.82, panelW = 1.22, modX = 10.0, depX = 10.98;
  const braidD = (ph: number) => {
    let d = "";
    for (let i = 0; i <= 40; i++) {
      const x = ingX + 0.35 + (i * (modX - 0.35 - (ingX + 0.35))) / 40;
      const y = 4.15 + 0.13 * Math.sin((i / 40) * Math.PI * 3 + ph);
      d += `${i ? "L" : "M"}${px(x)} ${px(y)}`;
    }
    return d;
  };
  const outs: [number, string, string][] = [[3.05, C.gold, "Sales"], [3.85, C.gold, "Finance"], [4.65, C.gold, "Logistics"], [5.45, C.violet, "AI experience"]];
  return (
    <>
      <Light base="#0A1214" glows={[
        { x: 9.2, y: 2.4, rx: 4.8, ry: 2.9, c: C.gTeal, a: 0.85 },
        { x: 2.7, y: 4.3, rx: 2.9, ry: 2.2, c: "#3A1F2E", a: 0.6 },
        { x: 8.62, y: 4.15, rx: 1.5, ry: 1.25, c: C.teal, a: 0.3 },
      ]} />
      <Kicker c={C.cyan} d={0.05}>04  ·  Transforming the data strategy</Kicker>
      <Headline w={12} s={40} d={0.15}>From a reporting strategy to a <S c={C.mint}>data strategy</S></Headline>
      <Svg>
        {/* BEFORE */}
        {lanes.map((ly, i) => (
          <g key={i}>
            {src.map(([, sy], j) => <Thread key={j} d={flowD([1.32, sy], [2.3, ly], 0.55)} c="#B06A80" w={1.25} op={0.65} glow={false} d0={0.5 + i * 0.12 + j * 0.06} />)}
            <Thread d={`M${px(2.3)} ${px(ly)}C${px(2.54)} ${px(ly)} ${px(2.62)} ${px(ly - 0.26)} ${px(2.44)} ${px(ly - 0.28)}C${px(2.26)} ${px(ly - 0.28)} ${px(2.3)} ${px(ly)} ${px(2.8)} ${px(ly)}`}
              c={C.coral} w={1.4} op={0.85} glow={false} d0={0.9 + i * 0.12} dur={0.7} />
            <Thread d={lineD([[4.0, ly], [4.2, ly]])} c="#B06A80" w={1.25} op={0.65} glow={false} d0={1.2} dur={0.3} />
          </g>
        ))}
        {/* SEAM + AFTER (beat 1) */}
        <Thread d={lineD([[seamX, 2.15], [seamX, 6.5]])} grad={[C.mint, C.cyan, C.mint]} gx={[seamX, seamX, 2.15, 6.5]} w={1.4} b={1} d0={0} dur={1.1} />
        {src.map(([, y], i) => <Thread key={i} d={flowD([6.46, y], [ingX - 0.3, 4.15], 0.6)} c={C.teal} w={1.8} b={1} d0={0.5 + i * 0.1} pulse={1} pulseDur={2.6} pulseColor={C.mint} />)}
        <G b={1} d0={1.0}>
          {[[0, C.mint], [2.09, C.teal], [4.19, C.cyan]].map(([ph, col], i) => (
            <path key={i} d={braidD(ph as number)} fill="none" stroke={col as string} strokeWidth={3.6} strokeLinecap="round">
              {after && !reduced && <animate attributeName="d" dur="3.2s" repeatCount="indefinite"
                values={[0, 1, 2, 3, 4].map((k) => braidD((ph as number) + (k * Math.PI) / 2)).join(";")} />}
            </path>
          ))}
          <rect x={px(panelX - 0.05)} y={px(3.32)} width={px(panelW + 0.48)} height={px(1.66)} rx={px(0.16)} fill="#0C2628" fillOpacity={0.92} stroke={C.mint} strokeOpacity={0.7} strokeWidth={2} />
        </G>
        {outs.map(([y, col], i) => (
          <g key={i}>
            <Thread d={flowD([modX + 0.3, 4.15], [depX, y], 0.55)} c={col} w={1.8} b={1} d0={2.0 + i * 0.12} pulse={1} pulseDur={2.4} />
            <Dot x={depX + 0.06} y={y} r={0.065} c={col} glow={col} b={1} d0={2.3 + i * 0.12} />
          </g>
        ))}
      </Svg>
      <T x={0.6} y={2.2} w={2} s={14} f="semi" c={C.coral} ls={0.19} d={0.3}>BEFORE</T>
      {src.map(([n, y], i) => <NodeRing key={n} x={1.0} y={y} r={0.32} label={n} c="#707B87" s={14} d={0.35 + i * 0.1} />)}
      {lanes.map((ly, i) => (
        <div key={i}>
          <Chip x={3.4} y={ly} s={14} h={0.34} c="#9C5F72" text="#C88C9D" fill="#1A1217" d={1.0 + i * 0.12}>Customers</Chip>
          <Icon k="powerbi" x={4.36} y={ly} size={0.3} d={1.2 + i * 0.12} dim />
          <T x={4.56} y={ly - 0.16} w={0.8} s={14} c="#AEB6BF" d={1.25 + i * 0.12}>{depts[i]}</T>
        </div>
      ))}
      <T x={0.6} y={5.85} w={4.5} s={16} c={C.grey} lh={1.08} d={1.5}>Separate connections, transformations and models — per department</T>

      <T x={5.78} y={2.2} w={2} s={14} f="semi" c={C.mint} ls={0.19} b={1} d={0.2}>AFTER</T>
      {src.map(([n, y], i) => <NodeRing key={n} x={6.12} y={y} r={0.34} label={n} s={15} b={1} d={0.3 + i * 0.1} />)}
      <Icon k="datafactory" x={ingX} y={4.15} size={0.56} b={1} d={0.8} glow="#42B3AD88" />
      {["Customers", "Products", "Invoices"].map((t, i) => <Chip key={t} x={panelX + 0.19 + panelW / 2} y={3.66 + i * 0.49} s={15} h={0.38} minW={1.4} glow b={1} d={1.2 + i * 0.15}>{t}</Chip>)}
      <Icon k="powerbi" x={modX} y={4.15} size={0.5} b={1} d={1.8} glow="#F2C81188" />
      {outs.map(([y, , n], i) => (
        <T key={n} x={depX + 0.22} y={y - 0.19} w={1.7} s={18} f={i === 3 ? "semi" : "reg"} c={i === 3 ? "#C9B6F0" : C.off} b={1} d={2.4 + i * 0.12}>{n}</T>
      ))}
      {[["Shared\ningestion", ingX], ["Validated\ntables", panelX + 0.19 + panelW / 2], ["Curated\nmodels", modX]].map(([t, x], i) => (
        <T key={i} x={(x as number) - 0.75} y={5.1} w={1.5} s={16} al="center" lh={1.05} b={1} d={1.0 + i * 0.4}>{(t as string).split("\n").map((l) => <span key={l}>{l}<br /></span>)}</T>
      ))}
      <T x={5.78} y={5.95} w={6.95} s={16} lh={1.2} b={1} d={2.9}><S f="semi" c={C.mint}>Data team: </S>reliable data in   ·   <S f="semi" c={C.gold}>BI team: </S>make it useful<br /><S c={C.grey}>Departments keep their own reports — and models where useful</S></T>
    </>
  );
}
