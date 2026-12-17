import { C, Dot, G, Headline, Icon, Light, Plate, S, Shade, Svg, T, Thread, lineD, px } from "../visuals/kit";

const W = 13.333, H = 7.5;

/** 21 — Light rising from the foundation: four beams of different heights rise from the woven floor;
 *  the Fabric IQ lattice links business concepts. */
export default function S21() {
  const floorY = 5.62, dy = floorY - 0.6404 * H;
  const beams: [number, number, string][] = [[1.65, 3.5, "Demand\nforecasting"], [4.15, 3.95, "Unusual inventory\nor margin changes"], [9.35, 3.3, "Customer\ntrends"], [11.7, 3.75, "AI-assisted\nworkflows"]];
  // a tall, narrow lattice: Order sits well above Customer and Product
  const L: [string, number, number][] = [["Customer", 6.0, 4.55], ["Order", 6.75, 3.15], ["Product", 7.5, 4.55]];
  return (
    <>
      <Light base="#0E0B16" glows={[
        { x: W / 2, y: 2.4, rx: 7.0, ry: 2.6, c: C.gPlum, a: 0.9 },
        ...beams.map(([x, top]) => ({ x, y: (top + floorY) / 2 + 0.2, rx: 0.22, ry: (floorY - top) / 2 + 0.3, c: C.violet, a: 0.34 })),
        ...beams.map(([x]) => ({ x, y: floorY, rx: 0.55, ry: 0.18, c: C.violet, a: 0.38 })),
      ]} />
      <Plate src="b4" y={dy} op={0.75} shimmer />
      <Shade items={[{ x: W / 2, y: 6.38, rx: 5.6, ry: 0.5, a: 0.55 }, { x: 2.6, y: 7.08, rx: 2.6, ry: 0.28, a: 0.85 }, { x: 12.4, y: 7.08, rx: 0.7, ry: 0.28, a: 0.85 }]} />
      <Headline s={40} w={7.5} d={0.1}>Fabric as the foundation<br />for your AI strategy</Headline>
      <T x={7.6} y={1.0} w={5.13} s={20} c={C.violetLt} it al="right" lh={1.08} d={3.6}>AI can be a reason to start with Fabric —<br />not something to wait years for.</T>
      <Svg>
        {beams.map(([x, top], i) => (
          <g key={i}>
            <Thread d={lineD([[x, floorY], [x, top]])} grad={[C.violet, "#C9B6F0"]} gx={[x, x, floorY, top]} w={2} d0={0.8 + i * 0.35} dur={1.4} pulse={1} pulseDur={2.6} pulseColor="#F2EAFF" />
            <Dot x={x} y={top} r={0.05} c="#E6DBFF" glow={C.violet} pulse d0={2.0 + i * 0.35} />
          </g>
        ))}
        <G d0={2.6}>
          <line x1={px(L[0][1])} y1={px(L[0][2])} x2={px(L[1][1])} y2={px(L[1][2])} stroke={C.mint} strokeOpacity={0.8} strokeWidth={2.5} />
          <line x1={px(L[1][1])} y1={px(L[1][2])} x2={px(L[2][1])} y2={px(L[2][2])} stroke={C.mint} strokeOpacity={0.8} strokeWidth={2.5} />
          <line x1={px(L[0][1])} y1={px(L[0][2])} x2={px(L[2][1])} y2={px(L[2][2])} stroke={C.mint} strokeOpacity={0.45} strokeWidth={1.8} strokeDasharray="2 8" className="dash-flow" />
        </G>
        {L.map(([, x, y], i) => <Dot key={i} x={x} y={y} r={0.07} c={C.mint} glow={C.mint} pulse d0={2.4 + i * 0.15} />)}
      </Svg>
      {beams.map(([x, top, t], i) => (
        <T key={t} x={x - 1.2} y={top - 0.72} w={2.4} s={18} f="semi" c={C.white} al="center" lh={1.05} d={2.1 + i * 0.35}>{t.split("\n").map((l) => <span key={l}>{l}<br /></span>)}</T>
      ))}
      {L.map(([t, x, y], i) => <T key={t} x={x - 0.8} y={i === 1 ? y - 0.42 : y + 0.1} w={1.6} s={16} c={C.mint} al="center" d={2.5 + i * 0.15}>{t}</T>)}
      <Icon k="iq" x={4.72} y={5.21} size={0.38} d={3.0} glow="#4FCA8955" />
      <T x={5.0} y={5.07} w={4.4} s={16} lh={1.05} d={3.1}><S f="semi" c={C.white}>Fabric IQ</S><S c={C.grey}>  Business concepts and relationships for AI</S></T>
      <T x={1.0} y={6.18} w={W - 2} s={16} al="center" d={0.6}>Trusted, governed foundation: shared data and definitions  ·  access, validation and monitoring</T>
      <T x={1.0} y={6.52} w={W - 2} s={14} c={C.grey} al="center" d={3.9}>Separate use cases: some need additional development, validation, services or costs</T>
    </>
  );
}
