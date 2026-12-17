import { C, Dot, G, Headline, Kicker, Light, S, Svg, T, Thread, lineD, px, spline } from "../visuals/kit";
import { sampleSpline } from "./util";

/** 27 — The delta: one gold point releases seven threads that turn through the spectrum into seven potential services. */
export default function S27() {
  const o: [number, number] = [1.55, 4.6], ex = 8.35;
  const svc = ["Capacity sales", "Assessment and advisory", "Systems integration", "BI modernization", "Data quality", "AI use cases", "Monitoring and optimization"];
  const ys = svc.map((_, i) => 2.42 + i * 0.6);
  const stops = [C.gold, C.teal, C.blue, C.violet, C.coral];
  const tps = ys.map((y) => [o, [o[0] + 2.3, o[1] + (y - o[1]) * 0.25], [ex - 2.4, y], [ex - 0.08, y]] as [number, number][]);
  const paths = tps.map((tp) => sampleSpline(tp, 180));
  const at = (pi: number, x: number) => paths[pi].reduce((b, p) => (Math.abs(p[0] - x) < Math.abs(b[0] - x) ? p : b));
  const profs: [number, number, number, string, string, number, number, boolean][] = [
    [0.6, 2.45, 4.6, "Licensing reseller", "Identify, qualify, sell capacity, partner on delivery", 0, 4.6, true],
    [0.6, 3.38, 3.2, "BI specialist", "Extend into data engineering and AI", 3, 3.5, true],
    [0.6, 5.55, 3.6, "Managed service provider", "Monitor costs, refreshes and quality", 6, 4.4, false],
  ];
  const brs: [number, number, string][] = [[0, 1, "ADVISE"], [2, 5, "BUILD"], [6, 6, "OPERATE"]];
  return (
    <>
      <Light base="#0A090D" glows={[
        { x: 1.2, y: 6.6, rx: 3.6, ry: 2.2, c: C.gold, a: 0.1 },
        { x: 5.5, y: 6.4, rx: 4.0, ry: 1.8, c: C.gTeal, a: 0.7 },
        { x: 11.4, y: 1.6, rx: 4.2, ry: 2.6, c: C.gPlum, a: 0.95 },
        { x: o[0], y: o[1], rx: 0.8, c: C.gold, a: 0.32 },
        ...ys.map((y) => ({ x: ex, y, rx: 0.3, c: C.magenta, a: 0.2 })),
      ]} />
      <Kicker c={C.magenta} d={0.05}>07  ·  The partner opportunity</Kicker>
      <Headline s={44} w={8} d={0.15}>From Power BI reseller to<br /><S c={C.magentaLt}>data and AI partner</S></Headline>
      <Svg>
        {tps.map((tp, i) => (
          <Thread key={i} d={spline(tp)} grad={stops} gx={[o[0], ex]} w={2} d0={0.9 + i * 0.12} dur={1.6} pulse={1} pulseDur={3.2 + (i % 3) * 0.4} pulseColor="#FFFFFF" />
        ))}
        {ys.map((y, i) => <Dot key={i} x={ex} y={y} r={0.075} c="#FFE3F2" glow={C.magenta} pulse d0={2.2 + i * 0.12} />)}
        <Dot x={o[0]} y={o[1]} r={0.07} c="#FFF3C2" glow={C.gold} pulse d0={0.5} />
        {brs.map(([i0, i1], k) => {
          const x = 12.1, y0 = ys[i0] - 0.2, y1 = ys[i1] + 0.2;
          return <Thread key={k} d={lineD([[x - 0.1, y0], [x, y0], [x, y1], [x - 0.1, y1]])} c={C.magentaLt} w={1} op={0.75} glow={false} d0={3.0 + k * 0.2} dur={0.6} />;
        })}
        {profs.map(([x, y, , , , pi, lx, up], k) => {
          const p = at(pi, lx);
          return (
            <G key={k} d0={3.3 + k * 0.25}>
              <line x1={px(lx)} y1={px(up ? y + 0.68 : y - 0.04)} x2={px(p[0])} y2={px(p[1])} stroke={C.magentaLt} strokeOpacity={0.8} strokeWidth={1.8} strokeDasharray="2 6" />
              <circle cx={px(p[0])} cy={px(p[1])} r={px(0.05)} fill={C.magentaLt} />
            </G>
          );
        })}
      </Svg>
      <T x={0.6} y={o[1] + 0.26} w={2.8} s={16} f="semi" c={C.gold} d={0.6}>Today: Power BI licenses</T>
      {svc.map((s, i) => <T key={s} x={ex + 0.22} y={ys[i] - 0.19} w={3.4} s={18} c={C.white} d={2.3 + i * 0.12} from="left">{s}</T>)}
      {brs.map(([i0, i1, t], k) => {
        const ym = (ys[i0] - 0.2 + ys[i1] + 0.2) / 2;
        return <T key={t} x={12.37 - 0.6} y={ym - 0.13} w={1.2} s={13} f="semi" c={C.magentaLt} al="center" ls={0.1} d={3.1 + k * 0.2} wrap={false}><span style={{ display: "inline-block", transform: "rotate(-90deg)" }}>{t}</span></T>;
      })}
      {profs.map(([x, y, w, t, d], k) => <T key={t} x={x} y={y} w={w} s={16} lh={1.05} d={3.3 + k * 0.25}><S f="semi" c={C.white} s={18}>{t}</S><br />{d}</T>)}
      <T x={0.6} y={6.28} w={9.5} s={18} it d={4.1}>Start with one achievable use case — and build towards potential ongoing services.</T>
      <T x={0.6} y={6.6} w={7} s={14} c={C.grey} d={4.2}>Potential offerings — not guaranteed margins or program claims</T>
    </>
  );
}
