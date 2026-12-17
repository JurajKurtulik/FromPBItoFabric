import { C, Dot, Headline, Icon, Light, NodeRing, Pill, Star, Svg, T, Thread, flowD, px } from "../visuals/kit";
import { rng } from "./util";

/** 04 — Growth rings: the constellation grows; departments reach back independently; AI appears at the edge. */
export default function S04() {
  const r = rng(404);
  const c = [7.7, 4.3] as const, sq = 0.8;
  const P = (rad: number, d: number): [number, number] => [c[0] + rad * Math.cos((d * Math.PI) / 180), c[1] + rad * sq * Math.sin((d * Math.PI) / 180)];
  const ai = [11.95, 1.4] as const;
  const sys: Record<string, [number, number]> = { ERP: [c[0], c[1]], CRM: P(2.05, 200), WMS: P(2.05, 338) };
  const depts: [string, number][] = [["Sales", 232], ["Finance", 300], ["Logistics", 128], ["Management", 52]];
  const stars: [number, number, number][] = [];
  for (let i = 0; i < 64; i++) {
    const d = r() * 360, rad = 2.45 + r() * 0.75, s = 0.035 + r() * 0.03;
    const [x, y] = P(rad, d);
    if (x > 12.6 || x < 4.75 || y < 1.0 || y > 6.75) continue;
    if (depts.some(([, dg]) => { const q = P(2.95, dg); return Math.hypot(q[0] - x, q[1] - y) < 0.45; })) continue;
    stars.push([x, y, s]);
  }
  return (
    <>
      <Light base="#0B141D" glows={[
        { x: c[0], y: c[1], rx: 1.2, ry: 1.0, c: C.gold, a: 0.22 },
        { x: c[0], y: c[1], rx: 3.6, ry: 2.8, c: C.gNavy, a: 0.75 },
        { x: ai[0], y: ai[1], rx: 0.7, c: C.violet, a: 0.38 },
      ]} />
      <Svg>
        {[1.15, 2.05, 2.95].map((rad, i) => (
          <ellipse key={i} cx={px(c[0])} cy={px(c[1])} rx={px(rad)} ry={px(rad * sq)} fill="none" stroke={C.ice} strokeOpacity={0.28}
            strokeWidth={1.5} strokeDasharray="2 10" className="dash-flow" style={{ animationDuration: `${8 + i * 4}s` }} />
        ))}
        {depts.map(([, d], di) => ["ERP", "CRM", "WMS"].map((s, si) => (di + si) % 4 === 3 ? null : (
          <Thread key={`${di}${si}`} d={flowD(P(2.95, d), sys[s], 0.35)} c={si === 0 ? C.gold : C.ice} w={1.1} op={si === 0 ? 0.55 : 0.4}
            glow={false} d0={1.4 + di * 0.25 + si * 0.1} pulse={si === 0 ? 1 : 0} pulseDur={4} pulseColor="#FFE58A" />
        )))}
        {stars.map(([x, y, s], i) => <Star key={i} x={x} y={y} r={s} twinkle d0={0.8 + (i % 20) * 0.06} />)}
        <Dot x={ai[0]} y={ai[1]} r={0.13} c={C.violet} glow={C.violet} pulse d0={2.6} />
        <circle cx={px(ai[0])} cy={px(ai[1])} r={px(0.26)} fill="none" stroke={C.violet} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="2 6" className="dash-flow" />
      </Svg>
      <Pill x={0.6} y={0.5} grad={[C.gold, C.teal]} c="#0B141D" d={0.1}>A few years later</Pill>
      <Headline y={0.98} s={40} d={0.25}>As the business grows,<br />its data needs evolve</Headline>
      <NodeRing x={c[0] - 0.32} y={c[1]} r={0.22} label="ERP" s={11} d={0.4} />
      <Icon k="powerbi" x={c[0] + 0.3} y={c[1]} size={0.34} d={0.5} />
      {(["CRM", "WMS"] as const).map((n, i) => <NodeRing key={n} x={sys[n][0]} y={sys[n][1]} r={0.3} label={n} s={13} d={0.9 + i * 0.2} />)}
      {depts.map(([n, d], i) => {
        const [x, y] = P(2.95, d);
        const right = Math.cos((d * Math.PI) / 180) >= 0;
        return (
          <div key={n}>
            <Icon k="powerbi" x={x} y={y} size={0.36} d={1.2 + i * 0.25} />
            <T x={right ? x + 0.26 : x - 1.86} y={y - 0.16} w={1.6} s={16} al={right ? "left" : "right"} d={1.3 + i * 0.25}>{n}</T>
          </div>
        );
      })}
      <T x={ai[0] - 3.05} y={ai[1] - 0.17} w={2.7} s={16} c={C.violetLt} al="right" d={2.8}><b style={{ fontWeight: 600 }}>AI</b>  a new requirement</T>
      <T x={10.73} y={2.2} w={2.0} s={18} lh={1.05} d={2.1} from="right">More markets<br />and customers</T>
      <T x={0.6} y={3.25} w={3.6} s={18} lh={1.05} d={1.8} from="left">More sources —<br />CRM, warehouse management</T>
      <T x={0.6} y={5.0} w={3.9} s={18} lh={1.05} d={2.3} from="left">More departments and requests —<br />finance and logistics start<br />their own BI</T>
      <T x={10.73} y={3.95} w={2.0} s={18} lh={1.05} d={2.5} from="right">Answers needed<br />earlier in the day</T>
    </>
  );
}
