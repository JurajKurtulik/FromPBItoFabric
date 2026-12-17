import { Appear, C, Light, Plate, S, Shade, Svg, T, Thread, px } from "../visuals/kit";

const W = 13.333, H = 7.5;
const CS = [0.5 * W, 0.6 * H], GL = [-1.658 * W, 1.3549 * H];

/** 12 — One gold thread in the fabric: light travels the gold thread into the teal cloth. */
export default function S12() {
  const slope = (CS[1] - GL[1]) / (CS[0] - GL[0]);
  const yAt = (x: number) => CS[1] + (x - CS[0]) * slope;
  const ang = (Math.atan(slope) * 180) / Math.PI;
  const thread = `M${px(0)} ${px(yAt(0))}L${px(CS[0] + 0.02)} ${px(yAt(CS[0] + 0.02))}`;
  return (
    <>
      <Light base="#071113" glows={[
        { x: 9.6, y: 4.3, rx: 4.0, ry: 2.6, c: C.gTeal, a: 0.85 },
        { x: 3.2, y: yAt(3.2), rx: 3.6, ry: 0.7, c: C.gold, a: 0.09 },
      ]} />
      <Plate src="b2" reveal={[0, yAt(0)]} d0={0.2} />
      <Shade items={[{ x: 6.6, y: 6.3, rx: 3.0, ry: 0.5, a: 0.8 }, { x: 8.6, y: 2.0, rx: 1.6, ry: 0.42, a: 0.6 }]} />
      <Svg>
        <Thread d={thread} c={C.gold} w={2} op={0} glow={false} d0={1.2} pulse={3} pulseDur={3.6} pulseColor="#FFE680" />
      </Svg>
      <T x={0.6} y={0.92} w={10} s={40} f="semi" c={C.white} lh={1.04} d={0.15}>Power BI isn't going away.<br /><S c={C.mint} f="light">It's becoming part of something bigger.</S></T>
      <Appear d={1.4} from="left" style={{ left: px(0.75), top: px(yAt(0.75) - 0.5), whiteSpace: "nowrap" }}>
        <span style={{ display: "inline-block", transform: `rotate(${ang}deg)`, transformOrigin: "0% 100%", fontSize: 32, color: "#F6E3A0" }}>
          Reports  ·  DAX measures  ·  Power Query  ·  Semantic models  ·  Your analyst's knowledge
        </span>
      </Appear>
      <T x={0.6} y={2.72} w={5} s={14} f="semi" c={C.mint} ls={0.17} d={1.8}>TWO SEPARATE DECISIONS</T>
      <T x={0.6} y={3.1} w={7} s={20} c={C.white} d={2.0}><S c={C.mint} f="semi">1  </S>Move a workspace onto Fabric capacity</T>
      <T x={0.6} y={3.5} w={6.2} s={20} c={C.white} lh={1.05} d={2.25}><S c={C.mint} f="semi">2  </S>Change where and how the data is prepared<S c={C.grey}> — when there is a clear benefit</S></T>
      {([["Pro / PPU still cover normal BI use", 0.6, 6.02], ["No automatic switch to Direct Lake", 0.6, 6.32], ["No need to adopt every workload", 4.2, 6.02], ["Check workspace, permission and capacity settings", 4.2, 6.32]] as const)
        .map(([t, x, y], i) => <T key={t} x={x} y={y} w={5.6} s={15} c="#C3C8CD" d={2.6 + i * 0.12}><S c={C.mint}>—  </S>{t}</T>)}
    </>
  );
}
