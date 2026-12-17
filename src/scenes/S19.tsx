import { motion, useReducedMotion } from "framer-motion";
import { C, Dot, EASE, Headline, Icon, Light, Pill, S, Svg, T, Thread, lineD, px } from "../visuals/kit";

/** 19 — A series circuit: four switches close one by one; only then does current reach Copilot. */
export default function S19() {
  const reduced = useReducedMotion();
  const cy = 3.95, xs = [2.45, 4.6, 6.75, 8.9], term = [11.55, cy] as const;
  const cond = ["Paid F2+ or qualifying P capacity", "Supported region", "Enabled by the admin", "Appropriate access"];
  const closeAt = (i: number) => 1.2 + i * 0.55;
  const lit = closeAt(3) + 0.6;
  const seg: [number, number][] = [[0.6, xs[0] - 0.28], [xs[0] + 0.28, xs[1] - 0.28], [xs[1] + 0.28, xs[2] - 0.28], [xs[2] + 0.28, xs[3] - 0.28], [xs[3] + 0.28, term[0] - 0.75]];
  const bx = 1.35, by = cy + 0.95;
  return (
    <>
      <Light base="#120E1A" glows={[
        { x: term[0], y: term[1], rx: 1.6, ry: 1.4, c: C.gPlum, a: 1.0 },
        { x: term[0], y: term[1], rx: 0.9, c: C.violet, a: 0.32 },
        { x: 5.5, y: cy, rx: 5.0, ry: 1.3, c: C.gNavy, a: 0.5 },
      ]} />
      <Headline s={44} w={8} d={0.1}>Unlocking Copilot<br /><S c={C.violetLt}>in Power BI</S></Headline>
      <T x={0.6} y={2.38} w={11.5} s={22} d={0.4}>Summarize reports   ·   Ask questions of your data   ·   Help authors create reports</T>
      <Svg>
        {seg.map(([a, b], i) => <Thread key={i} d={lineD([[a, cy], [b, cy]])} c={C.violet} w={2} d0={0.6 + i * 0.12} dur={0.5} />)}
        {/* current flowing once the circuit is complete */}
        <Thread d={lineD([[0.6, cy], [term[0] - 0.75, cy]])} c={C.violet} w={2} op={0} glow={false} d0={lit - 0.6} pulse={3} pulseDur={2.4} pulseColor="#E6DBFF" />
        {xs.map((x, i) => (
          <g key={i}>
            <Dot x={x - 0.28} y={cy} r={0.055} c={C.violet} d0={0.8} />
            <Dot x={x + 0.28} y={cy} r={0.055} c={C.violet} d0={0.8} />
            <Thread d={lineD([[x - 0.26, cy], [x + 0.26, cy]])} c="#E6DBFF" w={2.5} d0={closeAt(i)} dur={0.35} />
            <Dot x={x} y={cy} r={0.12} c="none" glow={C.violet} op={0.9} d0={closeAt(i) + 0.4} />
          </g>
        ))}
        {/* exclusion branch: stays open */}
        <Thread d={lineD([[bx, cy], [bx, by], [2.7, by]])} c={C.coral} w={1.5} dash="10 7" d0={0.9} />
        <Dot x={2.72} y={by} r={0.05} c={C.coral} d0={1.1} />
        <line x1={px(2.75)} y1={px(by)} x2={px(3.2)} y2={px(by - 0.3)} stroke={C.coral} strokeWidth={4.4} strokeLinecap="round" />
      </Svg>
      {cond.map((c, i) => (
        <div key={c}>
          <T x={xs[i] - 1.05} y={cy - 0.88} w={2.1} h={0.62} s={16} al="center" lh={1.05} d={0.9 + i * 0.12}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", height: "100%" }}>{c}</div>
          </T>
          <T x={xs[i] - 0.3} y={cy + 0.12} w={0.6} s={16} f="semi" c={C.violetLt} al="center" d={closeAt(i)}>{i + 1}</T>
        </div>
      ))}
      <motion.div style={{ position: "absolute", inset: 0 }} initial={reduced ? false : { filter: "brightness(0.35) saturate(0.3)" }}
        animate={{ filter: "brightness(1) saturate(1)" }} transition={{ duration: 0.8, delay: lit, ease: EASE }}>
        <Icon k="copilot" x={term[0]} y={term[1]} size={1.05} d={0.5} glow="#9472C9" />
      </motion.div>
      <T x={term[0] - 1.1} y={term[1] + 0.6} w={2.2} s={16} f="semi" c={C.white} al="center" d={lit}>Copilot in Power BI</T>
      <T x={3.4} y={by - 0.19} w={6.5} s={16} c={C.coralLt} d={1.3}>Free trial or standalone PPU alone — does not qualify</T>
      <T x={0.6} y={5.42} w={12.13} s={20} d={lit + 0.3}><S f="semi" c={C.white}>No separate per-user Copilot add-on</S><S c={C.grey}>     ·     </S><S f="semi" c={C.white}>Eligible paid F2+ (or qualifying P) capacity</S></T>
      <T x={0.6} y={5.86} w={12.13} s={16} d={lit + 0.5}>Power BI licensing and permissions still apply   ·   Copilot consumes capacity   ·   Region, admin settings and access required</T>
      <Pill x={0.6} y={6.37} grad={[C.blue, C.violet, C.magenta]} s={12} d={lit + 0.8}>Live demo</Pill>
      <T x={2.15} y={6.36} w={9} s={16} c={C.grey} d={lit + 0.9}>Summarize  →  ask about gross margin by category  →  verify against the report</T>
    </>
  );
}
