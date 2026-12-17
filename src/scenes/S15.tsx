import { Appear, C, Chip, G, Headline, Icon, Light, S, Svg, T, Thread, lineD, px, spline } from "../visuals/kit";
import { rng } from "./util";

/** 15 — Refinement: one invoice line travels Bronze → Silver → Gold; the duplicate is struck out; the star schema snaps together. */
export default function S15() {
  const r = rng(1515);
  const Z: [number, number, string, string, string][] = [
    [0.6, 3.75, C.bronze, "Bronze", "Preserve source records"],
    [3.95, 7.1, C.silver, "Silver", "Clean · standardize · deduplicate · validate"],
    [7.3, 10.45, C.champagne, "Gold", "Curated, business-ready tables"],
  ];
  const zy0 = 2.2, zy1 = 5.72, sc = [8.88, 4.4] as const;
  const angs = [-14, -6, 4, 11, -9, 7, -3, 13, -12, 5];
  const frags = Array.from({ length: 12 }, (_, i) => ({ x: 0.85 + (i % 4) * 0.7 + (r() - 0.5) * 0.18, y: 3.45 + Math.floor(i / 4) * 0.42 + (r() - 0.5) * 0.1, w: 0.5 + r() * 0.2, a: angs[i % angs.length] }));
  const dims: [string, number, number][] = [["Customer", sc[0] - 0.85, 3.55], ["Product", sc[0] + 0.85, 3.55], ["Date", sc[0], 5.3]];
  const rec = (x: number, y: number, rot: number, txt: string, dup: boolean, d: number) => (
    <Appear d={d} from={dup ? "right" : "left"} style={{ left: px(x), top: px(y), width: px(2.2), height: px(0.44) }}>
      <div className="record" style={{ transform: `rotate(${rot}deg)`, borderColor: dup ? C.coral : C.bronze, color: dup ? "#F6C3D1" : "#F0D2B4",
        background: dup ? "#2A1820" : "#2A2016", boxShadow: dup ? undefined : `0 0 16px ${C.bronze}66` }}>{txt}</div>
    </Appear>
  );
  return (
    <>
      <Light base="#0C0F11" glows={[
        { x: 2.2, y: 4.0, rx: 2.0, ry: 1.8, c: "#3A2A1E", a: 0.75 },
        { x: 5.5, y: 4.0, rx: 2.0, ry: 1.8, c: "#283038", a: 0.75 },
        { x: 8.9, y: 4.0, rx: 2.0, ry: 1.8, c: "#3A3424", a: 0.75 },
        { x: 11.6, y: 3.9, rx: 1.3, ry: 1.8, c: C.gold, a: 0.12 },
      ]} />
      <Headline s={40} w={11} d={0.1}>From raw data to business-ready data</Headline>
      <T x={0.6} y={1.62} w={9} s={20} f="light" c={C.grey} d={0.3}>The Medallion pattern — useful, not a Fabric requirement</T>
      <Svg>
        {Z.map(([x0, x1, col], i) => (
          <G key={i} d0={0.4 + i * 0.25}>
            <rect x={px(x0)} y={px(zy0)} width={px(x1 - x0)} height={px(zy1 - zy0)} rx={px(0.14)} fill={col} fillOpacity={0.07} stroke={col} strokeOpacity={0.35} strokeWidth={1.5} />
          </G>
        ))}
        <G d0={0.8}>
          {frags.map((f, i) => (
            <rect key={i} x={px(f.x)} y={px(f.y)} width={px(f.w)} height={px(0.16)} rx={px(0.05)} fill={C.bronze} fillOpacity={0.12} stroke={C.bronze} strokeOpacity={0.65} strokeWidth={1.8}
              transform={`rotate(${f.a} ${px(f.x + f.w / 2)} ${px(f.y + 0.08)})`} className="float-y" style={{ animationDelay: `${-i * 0.7}s`, animationDuration: `${5 + (i % 4)}s` }} />
          ))}
        </G>
        {Array.from({ length: 5 }).map((_, i) => {
          const hero = i === 2;
          return (
            <G key={i} d0={1.6 + i * 0.1} from="up">
              <rect x={px(4.2)} y={px(3.35 + i * 0.38)} width={px(2.65)} height={px(0.3)} rx={px(0.07)} fill={hero ? "#26303A" : "#171C21"} stroke={C.silver} strokeOpacity={hero ? 1 : 0.55} strokeWidth={hero ? 3 : 1.5} />
            </G>
          );
        })}
        <G d0={2.3}>
          <rect x={px(4.2)} y={px(5.27)} width={px(2.65)} height={px(0.3)} rx={px(0.07)} fill="none" stroke={C.coral} strokeWidth={2.5} strokeDasharray="10 7" />
        </G>
        <Thread d={lineD([[4.35, 5.42], [6.7, 5.42]])} c={C.coral} w={1} glow={false} d0={2.7} dur={0.6} />
        {dims.map(([, x, y], i) => <Thread key={i} d={lineD([[sc[0], sc[1]], [x, y]])} c={C.champagne} w={1.25} op={0.7} glow={false} d0={3.0 + i * 0.1} dur={0.5} />)}
        <Thread d={spline([[3.12, 4.86], [3.65, 4.18], [4.15, 4.11]])} grad={[C.bronze, C.silver]} gx={[3.12, 4.15]} w={1.6} d0={1.4} dur={0.6} pulse={1} pulseDur={2} pulseColor="#F0D2B4" />
        <Thread d={lineD([[6.88, 4.11], [sc[0] - 0.85, sc[1]]])} c={C.champagne} w={1.6} arrow d0={2.9} dur={0.6} pulse={1} pulseDur={2} pulseColor="#FFF1CF" />
        <Thread d={lineD([[sc[0] + 0.82, sc[1]], [10.66, sc[1]]])} c={C.gold} w={1.6} arrow d0={3.6} dur={0.5} pulse={1} pulseDur={1.6} pulseColor="#FFE58A" />
        <G d0={3.5}>
          <rect x={px(10.68)} y={px(zy0)} width={px(2.05)} height={px(zy1 - zy0)} rx={px(0.14)} fill="#1E1A08" fillOpacity={0.7} stroke={C.gold} strokeWidth={3} />
        </G>
      </Svg>
      {Z.map(([x0, x1, col, t, v], i) => (
        <div key={t}>
          <T x={x0 + 0.22} y={zy0 + 0.14} w={3} s={26} f="semi" c={col} d={0.5 + i * 0.25}>{t}</T>
          <T x={x0 + 0.22} y={zy0 + 0.58} w={x1 - x0 - 0.35} s={16} lh={1.05} d={0.6 + i * 0.25}>{v}</T>
        </div>
      ))}
      {rec(0.88, 4.78, -4, "INV 1048 · line 3", false, 1.0)}
      {rec(1.05, 5.2, 3, "INV 1048 · line 3", true, 1.2)}
      <T x={4.2} y={3.35 + 2 * 0.38 + 0.02} w={2.65} s={14} f="semi" c="#E3EAF1" al="center" d={1.9}>INV 1048 · line 3</T>
      <T x={4.2} y={5.29} w={2.65} s={14} c={C.coral} al="center" d={2.5}>duplicate removed</T>
      {dims.map(([t, x, y], i) => <Chip key={t} x={x} y={y} s={15} h={0.36} minW={1.1} c={C.champagne} text="#F1E2BE" fill="#221E14" d={3.1 + i * 0.12}>{t}</Chip>)}
      <Chip x={sc[0]} y={sc[1]} s={16} h={0.48} minW={1.6} c={C.champagne} text="#FFF1CF" fill="#3A321E" glow d={3.0}>Sales fact</Chip>
      <Icon k="semantic" x={11.7} y={3.3} size={0.62} d={3.7} glow="#F2C81166" />
      <T x={10.78} y={3.75} w={1.85} s={16} al="center" lh={1.05} d={3.8}><S f="semi" c={C.gold} s={20}>Semantic model</S><br />agreed business calculations</T>
      <T x={0.6} y={5.86} w={6} s={14} f="semi" c={C.grey} ls={0.16} d={4.0}>CHOOSE THE SIMPLEST RELIABLE TOOL</T>
      {([["pipeline", "Pipelines", "schedule & coordinate", 0.6, 6.2], ["dataflow", "Dataflows Gen2", "Power Query-based", 4.9, 6.2], ["notebook", "Notebooks", "code", 0.6, 6.55], [null, "SQL", "another option", 4.9, 6.55]] as const).map(([ic, n, d, x, y], i) => (
        <div key={n}>
          {ic ? <Icon k={ic} x={x + 0.13} y={y + 0.17} size={0.26} d={4.1 + i * 0.1} /> :
            <T x={x - 0.02} y={y + 0.05} w={0.32} s={7} f="semi" c={C.ice} al="center" d={4.4}><span className="sql-glyph">SQL</span></T>}
          <T x={x + 0.36} y={y} w={4.4} s={16} d={4.1 + i * 0.1}><S f="semi" c={C.white}>{n}</S><S c={C.grey}>   {d}</S></T>
        </div>
      ))}
    </>
  );
}
