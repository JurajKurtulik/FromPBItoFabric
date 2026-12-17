import { C, G, Headline, Light, S, Svg, T, Thread, lineD, px } from "../visuals/kit";

/** 08 — The ascent with many doors: terraces rise in sequence; independent entry threads drop onto each. */
export default function S08() {
  const cols = [C.gold, "#A9C34F", C.teal, C.violet];
  const T4: [number, number][] = [[2.55, 4.95], [5.3, 4.15], [8.05, 3.35], [10.8, 2.55]];
  const stages = [["Basic reporting", "Power BI Pro may be enough"], ["Growing BI", "Assess reuse and integration"], ["Complex data", "Strong platform candidate"], ["AI-enabled business", "Trusted data, new workloads"]];
  const poly = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${px(x)} ${px(y)}`).join("") + "Z";
  return (
    <>
      <Light base="#101010" glows={[
        { x: 2.6, y: 5.4, rx: 3.0, ry: 1.8, c: C.gold, a: 0.14 },
        { x: 6.4, y: 4.4, rx: 3.4, ry: 2.0, c: C.gTeal, a: 0.7 },
        { x: 11.2, y: 2.4, rx: 3.0, ry: 2.0, c: C.gPlum, a: 0.85 },
      ]} />
      <Headline s={40} d={0.1}>When is a customer ready<br />for Microsoft Fabric?</Headline>
      <T x={0.6} y={2.4} w={4.6} s={18} lh={1.1} d={0.4}><S f="semi" c={C.white}>Customers can enter at any stage</S><br /><S c={C.mint}>Start where value is clear</S></T>
      <T x={0.6} y={3.2} w={4.3} s={14} c={C.grey} lh={1.05} d={0.55}>Illustrative maturity model — not a licensing framework or a fixed growth rule</T>
      <Svg>
        {T4.map(([cx, cy], i) => {
          const w = 1.15, d = 0.4, t = 0.13, col = cols[i], dl = 0.6 + i * 0.35;
          const top = i === 0 ? 1.05 : i === 1 ? 1.0 : 1.55;
          return (
            <g key={i}>
              <G d0={dl} from="up">
                <path d={poly([[cx - w, cy + t], [cx, cy + d + t], [cx, cy + d], [cx - w, cy]])} fill={col} fillOpacity={0.28} stroke={col} strokeOpacity={0.7} strokeWidth={1.5} />
                <path d={poly([[cx, cy + d + t], [cx + w, cy + t], [cx + w, cy], [cx, cy + d]])} fill={col} fillOpacity={0.18} stroke={col} strokeOpacity={0.6} strokeWidth={1.5} />
                <path d={poly([[cx - w, cy], [cx, cy - d], [cx + w, cy], [cx, cy + d]])} fill={col} fillOpacity={0.1} stroke={col} strokeWidth={4} filter="url(#glow4)" opacity={0.7} />
                <path d={poly([[cx - w, cy], [cx, cy - d], [cx + w, cy], [cx, cy + d]])} fill="#0F171A" fillOpacity={0.92} stroke={col} strokeWidth={3} />
              </G>
              <Thread d={lineD([[cx, cy - top], [cx, cy - 0.45]])} c={col} w={1.25} dash="10 8" arrow d0={dl + 0.9} />
            </g>
          );
        })}
      </Svg>
      {T4.map(([cx, cy], i) => (
        <div key={i}>
          <T x={cx - 1.95} y={cy - 0.62} w={0.8} s={62} f="light" c={cols[i]} lh={1} d={0.8 + i * 0.35} from="scale">
            <span style={{ WebkitTextStroke: `2.5px ${cols[i]}`, color: "transparent" }}>{i + 1}</span>
          </T>
          <T x={cx - 1.15} y={cy + 0.62} w={3.0} s={16} lh={1.05} d={1.0 + i * 0.35}><S f="semi" c={C.white} s={20}>{stages[i][0]}</S><br /><S c={C.grey}>{stages[i][1]}</S></T>
        </div>
      ))}
      <T x={0.6} y={6.38} w={12.1} s={20} d={2.4}><S c={C.grey} s={18}>Judge each opportunity by   </S><S f="semi">Value  ·  Complexity  ·  Cost  ·  Readiness  ·  Ownership</S></T>
    </>
  );
}
