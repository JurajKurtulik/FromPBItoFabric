import { Appear, C, Dot, G, Headline, Light, S, Svg, T, Thread, lineD, px, spline } from "../visuals/kit";

/** 24 — Resize on evidence: the utilisation trace draws, the throttle bloom fires, capacity steps up. */
export default function S24() {
  const X0 = 0.9, X1 = 7.75, Y0 = 3.05, Y1 = 5.6, ceil1 = 4.45, ceil2 = 3.4, stepX = 5.55;
  const peak: [number, number] = [4.62, 4.12];
  const trace = spline([[X0, 5.25], [1.6, 5.05], [2.3, 5.15], [3.0, 4.8], [3.7, 4.9], [4.2, 4.6], peak, [5.0, 4.75], [5.4, 4.9], [5.9, 4.3], [6.5, 4.05], [7.0, 4.25], [X1, 3.95]], 0.4);
  const panel = (y: number, h: number, title: string, a: string, b: string, d: number) => (
    <Appear d={d} from="right" style={{ left: px(8.35), top: px(y), width: px(4.38), height: px(h) }}>
      <div className="option-panel">
        <h4>{title}</h4>
        <p><b>{a}</b><br />{b}</p>
      </div>
    </Appear>
  );
  const ex = 1.15, ey = 2.95;
  return (
    <>
      <Light base="#101214" glows={[
        { x: 4.2, y: 4.3, rx: 4.0, ry: 1.8, c: "#12303A", a: 0.6 },
        { x: stepX, y: (ceil1 + ceil2) / 2, rx: 0.4, ry: 0.7, c: C.cyan, a: 0.18 },
        { x: peak[0], y: peak[1], rx: 0.55, ry: 0.45, c: C.coral, a: 0.3 },
      ]} />
      <Headline s={40} w={7.5} d={0.1}>Starting small and scaling<br />with your customer</Headline>
      <T x={0.6} y={2.32} w={6} s={26} f="semi" d={0.4}><S c={C.white}>Start</S><S c={C.grey}>  ·  </S><S c={C.white}>measure</S><S c={C.grey}>  ·  </S><S c={C.cyan}>resize</S></T>
      <Svg>
        <G d0={0.5}>
          <line x1={px(X0)} y1={px(Y1)} x2={px(X1)} y2={px(Y1)} stroke={C.ice} strokeOpacity={0.4} strokeWidth={1.5} />
          <line x1={px(X0)} y1={px(Y0)} x2={px(X0)} y2={px(Y1)} stroke={C.ice} strokeOpacity={0.4} strokeWidth={1.5} />
          <path d={`M${px(ex - 0.2)} ${px(ey)}C${px(ex - 0.08)} ${px(ey - 0.13)} ${px(ex + 0.08)} ${px(ey - 0.13)} ${px(ex + 0.2)} ${px(ey)}C${px(ex + 0.08)} ${px(ey + 0.13)} ${px(ex - 0.08)} ${px(ey + 0.13)} ${px(ex - 0.2)} ${px(ey)}Z`} fill="none" stroke={C.ice} strokeWidth={2.5} />
          <circle cx={px(ex)} cy={px(ey)} r={px(0.05)} fill={C.ice} className="breathe" />
        </G>
        <Thread d={lineD([[X0, ceil1], [stepX, ceil1]])} c={C.cyan} w={2.25} d0={0.8} dur={1.4} />
        <Thread d={trace} c="#E8EEF4" w={1.6} d0={1.1} dur={3.0} />
        <Dot x={peak[0]} y={peak[1]} r={0.08} c={C.coral} glow={C.coral} pulse d0={2.9} />
        <Thread d={lineD([[stepX, ceil1], [stepX, ceil2], [X1, ceil2]])} c={C.cyan} w={2.25} d0={3.4} dur={1.0} pulse={1} pulseDur={2.5} pulseColor="#CFF7FF" />
        <Thread d={lineD([[stepX + 0.2, ceil1 - 0.1], [stepX + 0.2, ceil2 + 0.12]])} c={C.cyan} w={1.25} arrow glow={false} d0={3.6} dur={0.5} />
      </Svg>
      <T x={X0 + 0.1} y={ceil1 - 0.36} w={1.4} s={16} f="semi" c={C.cyan} d={1.0}>Capacity</T>
      <T x={1.4} y={3.32} w={2.75} s={16} al="right" lh={1.05} d={3.0}><S f="semi" c={C.coral}>Throttling:</S><br /><S c={C.coralLt}>operations delayed or rejected</S></T>
      <T x={stepX + 0.35} y={(ceil1 + ceil2) / 2 - 0.3} w={2.2} s={16} f="semi" c={C.cyan} d={3.8}>Resize on evidence</T>
      <T x={ex + 0.3} y={ey - 0.17} w={5.6} s={16} d={0.7}>Monitor CUs and throttling (Capacity Metrics app)</T>
      <T x={X1 - 2.6} y={Y1 + 0.06} w={2.6} s={14} c={C.grey} it al="right" d={1.0}>Schematic — not to scale</T>
      {panel(1.0, 2.05, "Pay-as-you-go", "Flexible usage.", "Pausing (e.g. for dev or demo) makes content unavailable; storage costs continue.", 0.6)}
      {panel(3.25, 1.75, "Reservation", "Predictable, sustained use.", "Pausing does not cancel the reservation commitment.", 0.8)}
      <T x={0.6} y={6.0} w={12.13} s={16} lh={1.08} d={4.2}>Quote current pricing for the customer's region, channel and workload  ·  storage, networking and optional billing features may cost extra.  <S c={C.white} f="semi" it>Never promise savings without measurement.</S></T>
    </>
  );
}
