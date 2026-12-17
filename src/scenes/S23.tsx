import { Appear, C, Dot, Icon, Light, S, Svg, T, Thread, lineD, px } from "../visuals/kit";

/** 23 — The threshold line. Beat 0: the rules. Beat 1: the F64 threshold draws and the identical people grids
 *  populate (badges everywhere on the left, only creators on the right). Beat 2: the Copilot band and the caveats. */
export default function S23() {
  const W = 13.333, tx = 7.28, L = 0.6, R = tx + 0.42;
  const grid = (x0: number, badgeAll: boolean, base: number) => Array.from({ length: 30 }).map((_, i) => {
    const r = Math.floor(i / 15), c = i % 15, x = x0 + c * 0.31, y = 4.56 + r * 0.31, creator = i < 2;
    return (
      <g key={i}>
        <Dot x={x} y={y} r={0.062} c={creator ? C.gold : "#C3CCD6"} b={1} d0={base + i * 0.025} />
        {(creator || badgeAll) && <Dot x={x} y={y} r={0.115} stroke={C.gold} sw={1.25} b={1} d0={base + 0.5 + i * 0.025} />}
      </g>
    );
  });
  const cav = ["PPU alone does not provide Fabric capacity", "Fabric Free can suffice for non-Power BI work with workspace access", "Capacity-backed features follow SKU guardrails — not unlimited", "External embedding is a separate licensing scenario"];
  const pos: [number, number, number][] = [[L, 5.52, 6.66], [R, 5.52, W - 0.6 - R], [L, 5.81, 6.66], [L, 6.1, 6.66]];
  return (
    <>
      <Light base="#0F1113" glows={[
        { x: tx, y: 3.9, rx: 0.9, ry: 2.4, c: C.cyan, a: 0.1 },
        { x: tx, y: 2.6, rx: 0.35, c: C.cyan, a: 0.35 },
        { x: 2.2, y: 0.8, rx: 3.5, ry: 1.6, c: "#1F3353", a: 0.45 },
      ]} />
      <T x={0.6} y={0.72} w={12.2} s={38} f="semi" c={C.white} ls={-0.01} d={0.1}>What happens to your existing <S c={C.goldPale}>Power BI licenses?</S></T>
      <T x={0.6} y={1.42} w={8} s={16} c={C.grey} d={0.3}><S f="semi" c={C.off}>Scope: </S>internal Power BI sharing on paid F capacity</T>
      <T x={L} y={2.5} w={4} s={28} f="semi" c={C.white} d={0.5}>F2 – F32</T>
      <T x={R} y={2.5} w={5} s={28} f="semi" c={C.white} d={0.7}>F64 and above</T>
      <T x={L} y={3.1} w={6.5} s={22} lh={1.08} d={0.7}><S f="semi" c={C.white}>Creators</S> and <S f="semi" c={C.white}>viewers</S> need <S f="semi" c={C.gold}>Pro or PPU</S></T>
      <T x={R} y={3.1} w={W - 0.6 - R} s={22} lh={1.08} d={0.9}><S f="semi" c={C.white}>Creators</S> need <S f="semi" c={C.gold}>Pro or PPU</S><br /><S f="semi" c={C.white}>Eligible read-only viewers:</S><br /><S f="semi" c={C.mint}>Fabric Free</S>, with access</T>
      <Svg>
        <Thread d={lineD([[tx, 2.58], [tx, 5.3]])} grad={[C.cyan, C.cyan, "#46C8DC00"]} gx={[tx, tx, 2.58, 5.3]} w={1.8} b={1} d0={0} dur={1.0} />
        <Dot x={tx} y={2.6} r={0.06} c="#BFF4FB" glow={C.cyan} pulse b={1} d0={0.3} />
        {grid(L + 0.14, true, 0.6)}
        {grid(R + 0.14, false, 0.9)}
      </Svg>
      <T x={tx - 1.8} y={2.62} w={1.68} s={14} f="semi" c={C.cyan} al="right" b={1} d={0.3}>F64 threshold</T>
      <T x={L} y={5.08} w={6.4} s={14} c={C.grey} b={1} d={1.8}>Northstar example (fictional, illustrative): 30 people, 2 creators</T>
      <Appear b={1} d={1.9} style={{ left: px(R), top: px(5.08) }}>
        <div className="legend"><i className="dot" /> creator <i className="ring" /> Pro or PPU license</div>
      </Appear>
      {/* beat 2 */}
      <Appear b={2} d={0.1} from="down" style={{ left: px(0.6), top: px(1.86), width: px(W - 1.2), height: px(0.44) }}>
        <div className="copilot-band" />
      </Appear>
      <Icon k="copilot" x={0.92} y={2.08} size={0.28} b={2} d={0.3} />
      <T x={1.18} y={1.92} w={W - 2} s={16} b={2} d={0.3}><S f="semi" c={C.violetLt}>Copilot in Power BI: </S>paid F2 and above (with requirements) — no extra per-user add-on for built-in Copilot</T>
      {cav.map((t, i) => <T key={t} x={pos[i][0]} y={pos[i][1]} w={pos[i][2]} s={15} lh={1.05} b={2} d={0.6 + i * 0.15}><S c={C.cyan}>—  </S>{t}</T>)}
      <T x={L} y={6.45} w={12} s={14} c={C.grey} it b={2} d={1.3}>Compare existing Pro entitlements, PPU needs and total cost for the whole customer situation.</T>
    </>
  );
}
