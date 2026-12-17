import { C, Dot, G, Icon, Light, S, Svg, T, Thread, px, spline, type IconKey } from "../visuals/kit";
import { rng } from "./util";

/** 09 — Small lights against a big shadow: a ghost enterprise constellation; four small businesses, one capability each. */
export default function S09() {
  const V: { x: number; y: number; t: string; e: string; ic: IconKey; seed: number }[] = [
    { x: 6.55, y: 2.05, t: "Small consultancy", e: "Copilot on eligible paid capacity", ic: "copilot", seed: 1 },
    { x: 10.05, y: 2.6, t: "Retailer", e: "Integrate ERP and CRM", ic: "datafactory", seed: 2 },
    { x: 6.3, y: 4.35, t: "Manufacturer", e: "Validate inventory data", ic: "dataeng", seed: 3 },
    { x: 9.55, y: 4.9, t: "Distributor", e: "Data Agent over trusted sales data", ic: "dataagent", seed: 4 },
  ];
  // ghost enterprise constellation
  const g = rng(9);
  const pts = Array.from({ length: 200 }, () => [5.2 + g() * 8.4, 0.4 + g() * 6.9] as [number, number]);
  const links: [number, number][] = [];
  pts.forEach((p, i) => {
    const near = pts.map((q, j) => [Math.hypot(q[0] - p[0], q[1] - p[1]), j] as [number, number]).sort((a, b) => a[0] - b[0]).slice(1, 4);
    near.forEach(([, j]) => j > i && links.push([i, j]));
  });
  return (
    <>
      <Light base="#0B1012" glows={[
        { x: 9.6, y: 3.6, rx: 4.6, ry: 3.2, c: C.gTeal, a: 0.7 },
        ...V.map((v) => ({ x: v.x + 1.6, y: v.y + 0.25, rx: 0.55, c: C.teal, a: 0.24 })),
      ]} />
      <Svg z={0}>
        <G d0={0.1} op={0.13}>
          <g className="float-y">
            {links.map(([a, b], i) => <line key={i} x1={px(pts[a][0])} y1={px(pts[a][1])} x2={px(pts[b][0])} y2={px(pts[b][1])} stroke={C.ice} strokeWidth={1.2} opacity={0.6} />)}
            {pts.map((p, i) => <circle key={i} cx={px(p[0])} cy={px(p[1])} r={2 + (i % 3)} fill={C.ice} />)}
          </g>
        </G>
      </Svg>
      <Svg>
        {V.map((v, vi) => {
          const r = rng(v.seed * 7919);
          const p = [[0, 0.22], [0.32, 0], [0.42, 0.42], [0.72, 0.2]].map(([dx, dy]) => [v.x + dx + (r() - 0.5) * 0.08, v.y + dy + (r() - 0.5) * 0.08] as [number, number]);
          const d = 0.9 + vi * 0.45;
          return (
            <g key={vi}>
              <G d0={d}>
                {[[0, 1], [1, 2], [0, 2], [1, 3], [2, 3]].map(([a, b]) => <line key={`${a}${b}`} x1={px(p[a][0])} y1={px(p[a][1])} x2={px(p[b][0])} y2={px(p[b][1])} stroke={C.ice} strokeOpacity={0.6} strokeWidth={1.8} />)}
              </G>
              {p.map((q, i) => <Dot key={i} x={q[0]} y={q[1]} r={0.05} c={C.ice} d0={d + i * 0.06} />)}
              <Thread d={spline([p[3], [v.x + 1.05, v.y + 0.1], [v.x + 1.32, v.y + 0.25]])} grad={[C.gold, C.teal]} gx={[p[3][0], v.x + 1.32]} w={1.6}
                d0={d + 0.35} dur={0.7} pulse={1} pulseDur={2.2} pulseColor={C.mint} />
            </g>
          );
        })}
      </Svg>
      <T x={0.6} y={1.0} w={5.6} s={46} f="semi" c={C.white} lh={1.02} ls={-0.01} d={0.15}>You don't need<br />to be an enterprise<br /><S c={C.mint}>to need Fabric</S></T>
      {V.map((v, vi) => (
        <div key={vi}>
          <Icon k={v.ic} x={v.x + 1.62} y={v.y + 0.25} size={0.5} d={1.4 + vi * 0.45} glow="#42B3AD66" />
          <T x={v.x} y={v.y + 0.62} w={v.x > 9 ? 12.73 - v.x : 3.2} s={16} lh={1.05} d={1.5 + vi * 0.45}><S f="semi" c={C.white} s={20}>{v.t}</S><br /><S c={C.grey}>{v.e}</S></T>
        </div>
      ))}
      <T x={0.6} y={5.6} w={5.4} s={20} lh={1.08} d={3.0}>Start with one use case. Compare the benefits with the total cost.</T>
      <T x={0.6} y={6.3} w={5.9} s={18} c={C.gold} it d={3.3}>Sometimes staying on Power BI is the right answer.</T>
    </>
  );
}
