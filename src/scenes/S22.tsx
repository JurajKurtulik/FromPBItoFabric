import { C, G, Headline, Icon, Kicker, Light, S, Svg, T, Thread, lineD, px, type IconKey } from "../visuals/kit";

/** 22 — Honest geometry: circle area ∝ capacity units; each step visibly doubles as the circles grow in sequence. */
export default function S22() {
  const base = 4.95, kk = 1.24 / Math.sqrt(64);
  const sku = [2, 4, 8, 16, 32, 64];
  let x = 0.8;
  const circles = sku.map((cu) => { const r = kk * Math.sqrt(cu); const cx = x + r; x = cx + r + 0.38; return { cu, r, cx }; });
  const pool: [IconKey, string, number][] = [["pipeline", "Pipeline", 0.75], ["notebook", "Notebook", 2.15], ["powerbi", "Report", 3.55], ["copilot", "Copilot request", 4.8]];
  return (
    <>
      <Light base="#101214" glows={[{ x: 1.2, y: 0.8, rx: 3.4, ry: 1.8, c: C.cyan, a: 0.1 }, { x: 8.6, y: 4.0, rx: 3.0, ry: 1.6, c: "#123038", a: 0.5 }]} />
      <Kicker c={C.blue} d={0.05}>06  ·  Getting started</Kicker>
      <Headline s={42} w={10} d={0.15}>Understanding Fabric capacity</Headline>
      <T x={0.6} y={1.68} w={11.5} s={18} c={C.grey} d={0.35}>Size for the workload — what runs, how often and how much at the same time — not for a headcount.</T>
      <T x={0.6} y={2.45} w={5} s={20} lh={1.08} d={0.6}><S f="semi" c={C.cyan}>Capacity units</S> — shared compute for workloads, not a count of users</T>
      <T x={0.6} y={3.25} w={5} s={16} c={C.grey} d={0.8}>Storage and certain other charges can be separate.</T>
      <Svg>
        <Thread d={lineD([[0.6, base], [12.73, base]])} c={C.ice} w={0.75} op={0.4} glow={false} d0={0.6} dur={1.4} />
        {circles.map(({ r, cx }, i) => (
          <G key={i} d0={0.9 + i * 0.32} from="scale" origin={[cx, base]}>
            <circle cx={px(cx)} cy={px(base - r)} r={px(r)} fill="#0C2A33" fillOpacity={0.7} stroke={C.cyan} strokeWidth={3} />
            <circle cx={px(cx)} cy={px(base - r)} r={px(r)} fill="none" stroke={C.cyan} strokeWidth={8} opacity={0.25} filter="url(#glow4)" />
          </G>
        ))}
        <G d0={0.8}><rect x={px(0.6)} y={px(6.55)} width={px(5.6)} height={px(0.16)} rx={px(0.08)} fill={C.cyan} fillOpacity={0.45} /></G>
        {pool.map(([, , xx], i) => <Thread key={i} d={lineD([[xx + 0.16, 6.43], [xx + 0.16, 6.55]])} c={C.cyan} w={1.25} glow={false} d0={1.0 + i * 0.1} dur={0.3} />)}
        <Thread d={lineD([[0.7, 6.63], [6.1, 6.63]])} c={C.cyan} w={1} op={0} glow={false} d0={1.4} pulse={3} pulseDur={3.2} pulseColor="#CFF7FF" />
      </Svg>
      {circles.map(({ cu, cx }, i) => (
        <div key={cu}>
          <T x={cx - 0.6} y={base + 0.1} w={1.2} s={20} f="semi" c={C.white} al="center" d={1.0 + i * 0.32}>F{cu}</T>
          <T x={cx - 0.6} y={base + 0.46} w={1.2} s={16} c={C.grey} al="center" d={1.1 + i * 0.32}>{cu} CUs</T>
        </div>
      ))}
      <T x={x} y={base - 0.4} w={1.6} s={18} c={C.grey} it d={3.0}>…and larger</T>
      <T x={x - 0.1} y={base - 1.75} w={12.73 - x + 0.1} s={16} lh={1.05} d={3.1}>The SKU number is the number of capacity units (CUs).</T>
      <T x={0.6} y={5.82} w={6} s={13} f="semi" c={C.cyan} ls={0.15} d={0.8}>ONE SHARED POOL FOR ASSIGNED WORKSPACES</T>
      {pool.map(([ic, t, xx], i) => (
        <div key={t}>
          <Icon k={ic} x={xx + 0.16} y={6.27} size={0.28} d={0.9 + i * 0.1} />
          <T x={xx + 0.36} y={6.13} w={1.6} s={14} d={0.95 + i * 0.1}>{t}</T>
        </div>
      ))}
      <T x={6.9} y={5.78} w={5.83} s={26} al="right" lh={1.05} d={3.4} from="right"><S f="semi" c={C.white}>Licenses</S><S f="light" c={C.grey}> give people rights.</S><br /><S f="semi" c={C.cyan}>Capacity</S><S f="light" c={C.grey}> pays for resources.</S></T>
    </>
  );
}
