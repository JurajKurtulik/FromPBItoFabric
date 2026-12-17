import { Appear, C, Dot, G, Headline, Light, Person, S, Svg, T, Thread, px } from "../visuals/kit";

/** 29 — From advice to action: a dim chatbot exchange vs a luminous agentic loop with human checkpoints, inside a sandbox. */
export default function S29() {
  const W = 13.333, c = [8.2, 4.0] as const, hx = 2.5, R = 1.05;
  const loop = `M${px(c[0] - hx)} ${px(c[1] - R)}H${px(c[0] + hx)}A${px(R)} ${px(R)} 0 0 1 ${px(c[0] + hx)} ${px(c[1] + R)}H${px(c[0] - hx)}A${px(R)} ${px(R)} 0 0 1 ${px(c[0] - hx)} ${px(c[1] - R)}Z`;
  const st: [string, number, number, string][] = [
    ["Describe", c[0] - hx - R, c[1], "inleft"], ["Plan", c[0] - 0.75, c[1] - R, "up"], ["Generate", c[0] + 1.2, c[1] - R, "up"],
    ["Run (authorized tools)", c[0] + hx + R * Math.cos(-0.6), c[1] + R * Math.sin(-0.6), "rup"], ["Review evidence", c[0] + 0.6, c[1] + R, "down"], ["Iterate", c[0] - 1.6, c[1] + R, "down"],
  ];
  return (
    <>
      <Light base="#0D0B12" glows={[
        { x: c[0], y: c[1], rx: 4.4, ry: 1.9, c: C.gPlum, a: 0.95 },
        { x: c[0], y: c[1], rx: 0.9, ry: 0.8, c: C.violet, a: 0.28 },
        { x: 2.0, y: 3.6, rx: 2.0, ry: 1.4, c: C.gTeal, a: 0.35 },
      ]} />
      <Headline s={40} w={7} d={0.1}>AI is changing how<br />we build data solutions</Headline>
      <T x={6.4} y={1.08} w={6.33} s={16} al="right" d={0.4}><S c={C.grey}>Earlier: </S><S c={C.violetLt}>AI for using data</S><S c={C.grey}>   →   Now: </S><S f="semi" c={C.magentaLt}>AI for building solutions</S></T>
      <T x={0.6} y={2.5} w={3} s={14} f="semi" c={C.grey} ls={0.16} d={0.5}>A CHATBOT</T>
      {([["You ask", 2.9, 0.6], ["It explains", 3.45, 1.0], ["…you do the work", 4.0, 0.6]] as const).map(([t, y, x], i) => (
        <Appear key={t} d={0.6 + i * 0.3} from="left" style={{ left: px(x), top: px(y), width: px(2.2), height: px(0.42) }}>
          <div className="bubble">{t}</div>
        </Appear>
      ))}
      <Svg>
        <G d0={1.2}><rect x={px(4.05)} y={px(2.4)} width={px(W - 0.6 - 4.05)} height={px(3.2)} rx={px(0.24)} fill="none" stroke={C.mint} strokeOpacity={0.55} strokeWidth={2} strokeDasharray="12 9" className="dash-flow" style={{ animationDuration: "8s" }} /></G>
        <Thread d={loop} grad={[C.blue, C.violet, C.magenta, C.violet, C.blue]} gx={[c[0] - hx - R, c[0] + hx + R]} w={2.25} d0={1.6} dur={2.2} pulse={3} pulseDur={6} pulseColor="#F2EAFF" />
        {st.map(([, x, y], i) => <Dot key={i} x={x} y={y} r={0.085} c="#EDE4FF" glow={C.violet} pulse d0={2.0 + i * 0.3} />)}
        <Person x={c[0] - 0.95} y={c[1] - R + 0.31} s={0.28} c={C.mint} d0={2.6} />
        <Person x={c[0] + 0.4} y={c[1] + R - 0.33} s={0.28} c={C.mint} d0={3.6} />
        <Dot x={c[0]} y={c[1]} r={0.42} c="#1A1430" stroke={C.violet} sw={1.75} glow={C.violet} d0={1.4} />
      </Svg>
      <T x={4.3} y={2.5} w={4} s={14} f="semi" c={C.mintLt} d={1.3}>Sandbox  ·  scoped permissions</T>
      <T x={c[0] - 0.5} y={c[1] - 0.17} w={1} s={16} f="semi" c={C.white} al="center" d={1.5}>Agent</T>
      {st.map(([t, x, y, pos], i) => {
        const w = 2.3;
        const o = pos === "up" ? { x: x - w / 2, y: y - 0.46, al: "center" as const } : pos === "down" ? { x: x - w / 2, y: y + 0.1, al: "center" as const } :
          pos === "inleft" ? { x: x + 0.16, y: y - 0.18, al: "left" as const } : { x: x - w - 0.35, y: y - 0.18, al: "right" as const };
        return <T key={t} x={o.x} y={o.y} w={w + (pos === "rup" ? 0.2 : 0)} s={18} c={C.white} al={o.al} d={2.1 + i * 0.3}>{t}</T>;
      })}
      <T x={c[0] - 0.75} y={c[1] - R + 0.16} w={1.4} s={16} f="semi" c={C.mint} d={2.7}>you approve</T>
      <T x={c[0] + 0.6} y={c[1] + R - 0.48} w={1.4} s={16} f="semi" c={C.mint} d={3.7}>you verify</T>
      <T x={0.6} y={5.8} w={12.13} s={18} d={4.0}>Accelerates skilled teams  ·  expands what partners can deliver  ·  improves documentation and testing</T>
      <T x={0.6} y={6.2} w={9} s={22} it d={4.3}>AI is an accelerator — <S f="semi" c={C.violetLt}>not a guarantee of correct engineering.</S></T>
      <T x={0.6} y={6.62} w={8} s={16} c={C.coral} d={4.6}>Watch for incorrect logic, insecure changes and unverified output.</T>
    </>
  );
}
