import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { C, G, Kicker, Light, S, Svg, T, Thread, px, spline } from "../visuals/kit";

const Q = "“Which product categories are driving the drop in margin — and which customers are involved?”";

/** 18 — The question becomes the interface: the managing director's question types itself over a ghosted dashboard. */
export default function S18() {
  const W = 13.333;
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? Q.length : 0);
  useEffect(() => {
    if (reduced) return;
    let i = 0;
    const start = setTimeout(() => {
      const id = setInterval(() => { i += 1; setN(i); if (i >= Q.length) clearInterval(id); }, 32);
    }, 1500);
    return () => clearTimeout(start);
  }, [reduced]);
  const done = n >= Q.length;
  const gx = 0.75, gy = 1.05, gw = 11.83, gh = 5.35;
  return (
    <>
      <Light base="#120E1A" glows={[
        { x: W / 2, y: 3.3, rx: 5.6, ry: 2.9, c: C.gPlum, a: 0.95 },
        { x: W / 2, y: 2.6, rx: 2.6, ry: 1.0, c: C.violet, a: 0.14 },
      ]} />
      <Svg z={0}>
        <G d0={0.2} op={0.07}>
          <rect x={px(gx)} y={px(gy)} width={px(gw)} height={px(gh)} rx={px(0.2)} fill="none" stroke={C.ice} strokeWidth={2} />
          {[1.1, 1.6, 1.3, 2.1, 1.8, 2.6, 2.2, 1.5, 1.2].map((h, i) => <rect key={i} x={px(gx + 1.9 + i * 0.5)} y={px(gy + gh - 0.6 - h)} width={px(0.3)} height={px(h)} fill={C.ice} />)}
          <path d={spline([[gx + 7.0, gy + 3.9], [gx + 7.8, gy + 3.3], [gx + 8.6, gy + 3.6], [gx + 9.7, gy + 2.7]])} fill="none" stroke={C.ice} strokeWidth={3} />
        </G>
      </Svg>
      <Kicker c={C.violetLt} d={0.05}>05  ·  Beyond dashboards</Kicker>
      <T x={0.9} y={1.12} w={W - 1.8} s={40} al="center" lh={1.04} ls={-0.01} d={0.2} from="blur" dur={1.3}>
        <S f="light" c={C.white}>What if your employees could simply</S><br /><S f="semi" c={C.violetLt} s={58}>talk to their data?</S>
      </T>
      <T x={2.1} y={3.35} w={W - 4.2} s={24} al="center" lh={1.1} d={1.2} from="fade">
        <span>{Q.slice(0, n)}</span><span style={{ opacity: 0 }}>{Q.slice(n)}</span>
      </T>
      <T x={3} y={4.38} w={W - 6} s={18} c={C.grey} it al="center" d={done ? 0.2 : 4.6} from="fade">
        …and then ask a follow-up.<span className="caret" />
      </T>
      <Svg>
        <Thread d={spline([[8.35, 4.58], [9.6, 4.78], [10.8, 4.38], [W + 0.2, 4.63]])} grad={[C.blue, C.violet, C.magenta]} gx={[8.35, W]} w={1.6}
          op={0.75} d0={4.9} dur={1.6} pulse={2} pulseDur={4} pulseColor={C.violetLt} />
      </Svg>
      <T x={0.9} y={5.38} w={W - 1.8} s={18} al="center" d={5.2}>Ask ad hoc questions   ·   Follow up without commissioning a report   ·   Answers within governed data</T>
      <T x={0.9} y={5.85} w={W - 1.8} s={16} c={C.grey} al="center" d={5.4}>Dashboards still track agreed metrics. Clear definitions make answers reliable — verify the important ones.</T>
    </>
  );
}
