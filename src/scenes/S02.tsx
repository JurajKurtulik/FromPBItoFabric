import { C, Dot, G, Headline, Light, px, S, Star, Svg, T, Thread, lineD } from "../visuals/kit";
import { rng } from "./util";

/** 02 — "Hidden in plain sight": a field of Power BI customers; a few awaken. */
export default function S02() {
  const r = rng(20261217);
  const awake: [number, number][] = [[9.55, 1.3], [10.75, 2.95], [8.4, 3.85], [11.95, 1.8], [6.45, 4.5], [9.6, 4.6]];
  const stars: { x: number; y: number; s: number; a: number; gold2: boolean; dl: number }[] = [];
  for (let i = 0; i < 165; i++) {
    const x = 4.4 + r() * 8.7, y = 0.3 + r() * 4.75;
    const s = 0.011 + r() * 0.022, gold2 = r() > 0.85, fadeR = r();
    if ((x < 9.25 && y < 3.2) || (x < 6.3 && y < 4.4)) continue;
    if (awake.some(([ax, ay]) => Math.hypot(ax - x, ay - y) < 0.3)) continue;
    const fade = Math.min(1, (x - 4.4) / 3.5);
    stars.push({ x, y, s, gold2, a: 0.15 + 0.62 * fade * (0.5 + fadeR * 0.5), dl: r() * 4 });
  }
  const ty = 5.78;
  const qs = [["01", "Why Fabric?"], ["02", "When is the customer ready?"], ["03", "How can partners help deliver it?"]];
  return (
    <>
      <Light base="#0B141D" glows={[
        { x: 1.0, y: 7.4, rx: 3.4, ry: 2.2, c: C.gold, a: 0.08 },
        { x: 9.6, y: 2.7, rx: 4.6, ry: 2.6, c: C.gTeal, a: 0.75 },
      ]} />
      <Svg>
        <G d0={0.2}>
          {stars.map((s, i) => (
            <circle key={i} cx={px(s.x)} cy={px(s.y)} r={px(s.s)} fill={s.gold2 ? "#FFE58A" : C.gold} opacity={s.a}
              className="twinkle" style={{ animationDelay: `${-s.dl}s`, animationDuration: `${3 + (i % 5)}s` }} />
          ))}
        </G>
        {awake.map(([x, y], i) => (
          <g key={i}>
            <Dot x={x} y={y} r={0.045} c="#BFFFF0" glow={C.teal} d0={1.6 + i * 0.45} pulse />
            <Dot x={x} y={y} r={0.105} stroke={C.mint} sw={1.1} d0={1.75 + i * 0.45} />
          </g>
        ))}
        <Star x={12.15} y={3.95} r={0.12} stroke={C.ice} dash d0={4.4} />
        <Thread d={lineD([[0.6, ty], [12.73, ty]])} grad={[C.gold, C.teal]} gx={[0.6, 12.73]} w={1.6} d0={1.2} dur={2.2} pulse={2} pulseDur={6} pulseColor="#E9FFF6" />
        {qs.map((_, i) => <Dot key={i} x={[0.66, 3.81, 8.31][i]} y={ty} r={0.06} c={[C.gold, "#9CBE6A", C.teal][i]} d0={1.6 + i * 0.5} />)}
      </Svg>
      <T x={11.0} y={4.18} w={2.3} s={14} c={C.ice} al="center" d={4.6}>Northstar</T>
      <Headline y={0.72} s={44} w={9.2} d={0.2}>
        What if your next<br /><S c={C.mint}>Fabric customer</S> is<br />already your <S c={C.gold}>Power BI customer</S>?
      </Headline>
      <T x={0.6} y={3.3} w={5.6} s={18} c={C.grey} d={0.9}>Using data is already part of how they run the business — the start of a conversation, not proof they need a new platform.</T>
      {qs.map(([n, q], i) => (
        <T key={n} x={[0.6, 3.75, 8.25][i]} y={ty - 0.5} w={4.8} s={20} f="semi" c={C.white} wrap={false} d={1.7 + i * 0.5}><S c={C.mint} s={16}>{n}  </S>{q}</T>
      ))}
      <T x={0.6} y={ty + 0.22} w={8} s={18} c={C.off} it d={3.2}>Start with business outcomes — not a capacity sale.</T>
    </>
  );
}
