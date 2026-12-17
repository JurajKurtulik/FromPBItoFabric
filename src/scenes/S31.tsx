import { C, Dot, Headline, Light, Pill, Plate, S, Star, Svg, T, Thread, lineD, px, useShown } from "../visuals/kit";
import { FlowSparks } from "../motion/FlowSparks";

const W = 13.333, H = 7.5;
const STAR: [number, number] = [0.75 * W, 0.545 * H];

/** 31 — The whole journey as one thread (bookend to slide 1).
 *  Beats: (0) the brief, (1) the journey runs through five checkpoints into the one trusted number and the weave, (2) the close. */
export default function S31() {
  const journey = useShown(1);
  const o: [number, number] = [0.95, STAR[1]];
  const cps = ["Inspect", "Build", "Validate", "Model", "Review"];
  const x0 = o[0] + 1.3, x1 = STAR[0] - 1.55;
  const cx = (i: number) => x0 + (i * (x1 - x0)) / 4;
  const reach = (i: number) => 0.2 + ((cx(i) - o[0]) / (STAR[0] - o[0])) * 2.2;
  return (
    <>
      <Light base="#060608" glows={[
        { x: 0.8, y: 6.8, rx: 3.6, ry: 2.2, c: C.gold, a: 0.1 },
        { x: 6.0, y: 7.2, rx: 5.0, ry: 1.8, c: C.gTeal, a: 0.7 },
        { x: 11.8, y: 2.2, rx: 4.2, ry: 2.8, c: C.gPlum, a: 0.95 },
        { x: o[0], y: o[1], rx: 0.8, c: C.gold, a: 0.32 },
      ]} />
      {journey && <Plate src="b5" reveal={STAR} d0={2.2} />}
      {journey && <FlowSparks ox={px(STAR[0])} oy={px(STAR[1])} delay={3.2} reach={520} down={430} up={330} count={46} />}
      <Pill x={0.6} y={0.52} grad={[C.teal, C.blue, C.violet, C.coral]} s={12} d={0.05}>Live demonstration</Pill>
      <Headline s={40} w={12.2} d={0.15}>From a business requirement to a Fabric solution</Headline>
      <T x={0.6} y={1.9} w={5} s={14} f="semi" c={C.grey} ls={0.17} d={0.5}>NORTHSTAR BUSINESS BRIEF</T>
      <T x={0.6} y={2.22} w={9.8} s={22} it lh={1.1} d={0.7}>“Understand sales and gross margin by product, customer and region — without duplicate invoice lines inflating revenue.”</T>
      <Svg>
        <Dot x={o[0]} y={o[1]} r={0.07} c="#FFF3C2" glow={C.gold} pulse d0={0.9} />
        <Thread d={lineD([o, [STAR[0] - 0.22, STAR[1]]])} grad={[C.gold, C.teal, C.blue, C.violet, C.coral]} gx={[o[0], STAR[0]]} w={2.25} b={1} d0={0.2} dur={2.2}
          pulse={2} pulseDur={4} pulseColor="#FFFFFF" />
        {cps.map((_, i) => <Dot key={i} x={cx(i)} y={o[1]} r={0.1} c="#0B0B10" stroke={C.white} sw={1.5} glow={i === 2 ? C.mint : undefined} b={1} d0={reach(i)} />)}
        <Star x={STAR[0]} y={STAR[1]} r={0.2} glow={C.star} twinkle b={1} d0={2.3} />
      </Svg>
      {cps.map((t, i) => (
        <div key={t}>
          <T x={cx(i) - 0.5} y={o[1] - 0.5} w={1} s={14} f="semi" c={C.grey} al="center" b={1} d={reach(i)}>0{i + 1}</T>
          <T x={cx(i) - 0.9} y={o[1] + 0.2} w={1.8} s={18} f="semi" c={C.white} al="center" b={1} d={reach(i) + 0.05}>{t}</T>
        </div>
      ))}
      <T x={STAR[0] - 2.55} y={STAR[1] + 0.6} w={2.4} s={16} f="semi" c={C.star} al="right" b={1} d={2.5}>One trusted number</T>
      <T x={0.6} y={5.32} w={8} s={18} b={2} d={0.1}><S f="semi" c={C.violetLt}>AI for using data</S><S c={C.grey}>   ·   </S><S f="semi" c={C.magentaLt}>AI for building solutions</S></T>
      <T x={0.6} y={5.72} w={11} s={28} f="light" c={C.white} b={2} d={0.5} from="blur" dur={1.4}>Your next Fabric customer may <S f="semi" c={C.gold}>already</S> be using Power BI today.</T>
      <T x={0.6} y={6.62} w={8} s={16} c={C.grey} d={1.0}>Synthetic data  ·  Sandbox workspace  ·  Proof of concept, not production</T>
    </>
  );
}
