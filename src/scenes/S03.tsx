import { C, G, Headline, Icon, Light, NodeRing, Person, Sheet, Star, Svg, T, Thread, S, flowD, lineD, px } from "../visuals/kit";

/** 03 — Meet Northstar: a calm constellation. ERP -> Power BI -> 15 consumers. */
export default function S03() {
  const erp = [6.05, 4.05] as const, pbi = [8.55, 4.05] as const, R = 2.45;
  const spec = [["1", "ERP system", "orders, inventory, invoices"], ["1", "report developer", ""], ["15", "report consumers", ""]];
  return (
    <>
      <Light base="#0B141D" glows={[
        { x: pbi[0], y: pbi[1], rx: 1.4, c: C.gold, a: 0.24 },
        { x: 9.6, y: 3.9, rx: 4.0, ry: 3.0, c: C.gNavy, a: 0.6 },
        { x: 0.8, y: 7.4, rx: 3.0, ry: 2.0, c: C.gold, a: 0.06 },
      ]} />
      <Svg>
        <Star x={0.72} y={0.68} r={0.1} glow={C.star} d0={0.1} />
        <Thread d={lineD([[erp[0] + 0.48, erp[1]], [pbi[0] - 0.5, pbi[1]]])} c={C.gold} w={2} d0={1.0} dur={1.0} pulse={1} pulseDur={2.6} pulseColor="#FFE58A" />
        <Thread d={flowD([erp[0] - 0.42, erp[1] - 0.2], [erp[0] - 1.02, 3.22], 0.4)} c={C.ice} w={1} op={0.55} glow={false} d0={1.4} />
        <G d0={1.5} from="scale" origin={[erp[0] - 1.25, 3.15]}>
          <circle cx={px(erp[0] - 1.25)} cy={px(3.15)} r={px(0.26)} fill="#0D141B" stroke={C.ice} strokeWidth={2.5} />
          <Sheet x={erp[0] - 1.25} y={3.15} s={0.26} />
        </G>
        <Person x={pbi[0]} y={pbi[1] + 0.92} s={0.36} d0={1.6} />
        {Array.from({ length: 15 }).map((_, i) => {
          const a = ((-62 + i * (124 / 14)) * Math.PI) / 180;
          const x = pbi[0] + R * Math.cos(a), y = pbi[1] + R * Math.sin(a) * 0.98;
          return (
            <g key={i}>
              <Thread d={lineD([[pbi[0] + 0.45 * Math.cos(a), pbi[1] + 0.45 * Math.sin(a)], [x - 0.08 * Math.cos(a), y - 0.08 * Math.sin(a)]])}
                c={C.gold} w={0.75} op={0.35} glow={false} d0={1.9 + i * 0.07} dur={0.8} />
              <Star x={x} y={y} r={0.07} glow={C.gold} twinkle d0={2.4 + i * 0.07} />
            </g>
          );
        })}
      </Svg>
      <T x={0.92} y={0.53} w={4} s={18} d={0.1}><S f="semi" c={C.white}>Northstar</S><S f="light"> Distribution</S></T>
      <Headline s={44} d={0.2}>Meet Northstar</Headline>
      <T x={0.6} y={1.66} w={6} s={26} f="light" d={0.4}>A typical Power BI customer</T>
      <T x={0.6} y={2.14} w={6} s={18} c={C.grey} d={0.55}>A fictional, mid-sized wholesale distributor</T>
      {spec.map(([n, a, b], i) => (
        <div key={i}>
          <T x={0.6} y={2.85 + i * 0.95} w={1} s={54} f="light" c={C.star} lh={1} d={0.7 + i * 0.18}>{n}</T>
          <T x={1.55} y={3.05 + i * 0.95} w={3.2} s={18} lh={1.05} d={0.8 + i * 0.18}><S f="semi">{a}</S>{b && <><br /><S c={C.grey} s={16}>{b}</S></>}</T>
        </div>
      ))}
      <NodeRing x={erp[0]} y={erp[1]} r={0.46} label="ERP" s={18} d={0.9} />
      <T x={(erp[0] + pbi[0]) / 2 - 0.95} y={erp[1] - 0.78} w={1.9} s={16} c={C.grey} al="center" lh={1.05} d={1.5}>Import · prepare ·<br />calculate · publish</T>
      <T x={erp[0] - 1.6} y={erp[1] + 0.56} w={3.2} s={16} c={C.grey} al="center" d={1.2}>Orders · Inventory · Invoices</T>
      <T x={erp[0] - 2.0} y={2.68} w={1.5} s={14} c={C.grey} al="center" d={1.6}>Spreadsheets</T>
      <Icon k="powerbi" x={pbi[0]} y={pbi[1]} size={0.78} d={1.3} glow="#F2C81188" />
      <T x={pbi[0] - 0.8} y={pbi[1] + 1.18} w={1.6} s={14} c={C.grey} al="center" d={1.7}>1 analyst</T>
      <T x={11.28} y={3.45} w={1.45} s={16} c={C.grey} lh={1.05} d={3.1}>Sales by product, customer and month</T>
      <T x={4.0} y={6.05} w={5.3} s={18} al="center" lh={1.1} d={3.4}><S f="semi" c={C.white} s={22}>Simple. Refreshed. Understood.</S><br />At this stage, Power BI is exactly the right tool.</T>
      <T x={9.73} y={0.58} w={3} s={14} c={C.grey} al="right" d={0.6}>Fictional company · illustrative</T>
    </>
  );
}
