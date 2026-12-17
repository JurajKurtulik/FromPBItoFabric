import { C, Dot, Headline, Icon, Kicker, Light, S, Svg, T, Thread, px } from "../visuals/kit";

/** 10 — The reveal: the Fabric mark blooms inside a lifecycle ring that draws itself; the Power BI arc lights gold. */
export default function S10() {
  const c = [6.75, 4.42] as const, R = 1.85;
  const pt = (deg: number, r = R): [number, number] => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] - r * Math.sin((deg * Math.PI) / 180)];
  const arc = (a0: number, a1: number, r = R) => {        // clockwise from a0 to a1 (degrees, a0 > a1)
    const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r);
    const large = a0 - a1 > 180 ? 1 : 0;
    return `M${px(x0)} ${px(y0)}A${px(r)} ${px(r)} 0 ${large} 1 ${px(x1)} ${px(y1)}`;
  };
  const st: [string, number][] = [["Ingest", 150], ["Store", 90], ["Prepare", 30], ["Analyze", -30], ["Share", -90], ["Add AI", -150]];
  return (
    <>
      <Light base="#050A0B" glows={[
        { x: c[0], y: c[1], rx: 3.2, ry: 2.6, c: C.gTeal, a: 0.95 },
        { x: c[0], y: c[1], rx: 1.4, ry: 1.3, c: C.mint, a: 0.24 },
        { x: c[0] + 0.9, y: c[1] + 1.55, rx: 0.8, ry: 0.5, c: C.gold, a: 0.14 },
      ]} />
      <Svg>
        <g className="spin-slow" style={{ transformOrigin: `${px(c[0])}px ${px(c[1])}px` }}>
          <circle cx={px(c[0])} cy={px(c[1])} r={px(R + 0.3)} fill="none" stroke={C.mint} strokeOpacity={0.14} strokeWidth={1.5} strokeDasharray="3 14" />
        </g>
        <Thread d={arc(150, -209.9)} grad={[C.mint, C.teal, C.cyan, C.mint]} gx={[c[0] - R, c[0] + R]} w={1.6} d0={0.7} dur={2.4} pulse={2} pulseDur={7} pulseColor={C.mint} />
        <Thread d={arc(-30, -90)} c={C.gold} w={3} d0={2.9} dur={0.9} pulse={1} pulseDur={2.5} pulseColor="#FFE58A" />
        {st.map(([, d], i) => {
          const g = d === -30 || d === -90;
          const [x, y] = pt(d);
          return <Dot key={i} x={x} y={y} r={0.08} c={g ? C.gold : "#BFF7E4"} glow={g ? C.gold : C.mint} pulse d0={0.9 + i * 0.38} />;
        })}
      </Svg>
      <Kicker c={C.mint} d={0.05}>03  ·  Microsoft Fabric</Kicker>
      <Headline s={40} d={0.15}>What exactly is<br /><S c={C.mint}>Microsoft Fabric?</S></Headline>
      <Icon k="fabric" x={c[0]} y={c[1]} size={1.35} d={0.4} dur={1.6} glow="#78E5BFAA" />
      {st.map(([t, d], i) => {
        const [lx, ly] = pt(d, R + 0.42);
        const cosv = Math.cos((d * Math.PI) / 180), w = 1.4;
        const x0 = cosv > 0.3 ? lx - 0.15 : cosv < -0.3 ? lx - w + 0.15 : lx - w / 2;
        return <T key={t} x={x0} y={ly - 0.2} w={w} s={18} f="semi" c={C.white} al={cosv > 0.3 ? "left" : cosv < -0.3 ? "right" : "center"} d={1.0 + i * 0.38}>{t}</T>;
      })}
      <T x={c[0] + 1.25} y={c[1] + 1.48} w={3.2} s={16} c={C.goldPale} lh={1.08} d={3.3}>The part your customer<br />already knows: <S f="semi" c={C.gold}>Power BI</S></T>
      <T x={0.6} y={3.25} w={3.45} s={22} f="light" lh={1.1} d={1.2} from="left">One integrated, managed (SaaS) platform for data and analytics — from ingestion to AI.</T>
      <T x={9.6} y={3.05} w={3.3} s={14} f="semi" c={C.mint} ls={0.16} d={1.8} from="right">MICROSOFT MANAGES</T>
      <T x={9.6} y={3.38} w={3.1} s={18} lh={1.08} d={1.9} from="right">much of the underlying service</T>
      <T x={9.6} y={4.35} w={3.3} s={14} f="semi" c={C.mint} ls={0.16} d={2.2} from="right">THE CUSTOMER MANAGES</T>
      <T x={9.6} y={4.68} w={3.1} s={18} lh={1.08} d={2.3} from="right">data, access, solution design and costs</T>
    </>
  );
}
