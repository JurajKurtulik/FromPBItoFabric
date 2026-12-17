import { Appear, C, Chip, Dot, Headline, Icon, Light, S, Svg, T, Thread, lineD, px, spline, type IconKey } from "../visuals/kit";

/** 30 — The agent, the port and the playbooks inside a safe envelope.
 *  Beats: (0) agent + skills, (1) MCP sockets connect, (2) the Fabric tools light, (3) the governance envelope closes. */
export default function S30() {
  const W = 13.333, env = { x: 0.6, y: 2.3, w: W - 1.2, h: 4.2 };
  const ag = { x: 2.35, y: 4.62, r: 0.5 };
  const stripX = 5.42, rows = [3.04, 3.61, 4.18, 4.75, 5.32, 5.89], ix = 6.45;
  const tools: [IconKey, string, string, string][] = [
    ["fabric", "Manage items", "not arbitrary compute", "Fabric Core MCP — workspace and item management"],
    ["fabric", "Get API guidance", "", "Local Fabric MCP"],
    ["onelake", "Access data", "", "OneLake tools"],
    ["datafactory", "Move and orchestrate", "", "Data Factory tools"],
    ["notebook", "Run notebooks", "the supported execution route", "Notebook integration / toolkit"],
    ["powerbi", "Author BI", "DAX, semantic models, report definitions", "Power BI authoring plugin + skills"],
  ];
  const r = 0.28, e = env;
  const envD = `M${px(e.x + r)} ${px(e.y)}H${px(e.x + e.w - r)}A${px(r)} ${px(r)} 0 0 1 ${px(e.x + e.w)} ${px(e.y + r)}V${px(e.y + e.h - r)}A${px(r)} ${px(r)} 0 0 1 ${px(e.x + e.w - r)} ${px(e.y + e.h)}H${px(e.x + r)}A${px(r)} ${px(r)} 0 0 1 ${px(e.x)} ${px(e.y + e.h - r)}V${px(e.y + r)}A${px(r)} ${px(r)} 0 0 1 ${px(e.x + r)} ${px(e.y)}Z`;
  const skills: [string, number, number][] = [["Skills for Fabric", 1.95, 3.12], ["Medallion build", 3.98, 3.12], ["Notebook code", 1.95, 3.6], ["Report authoring", 3.98, 3.6]];
  return (
    <>
      <Light base="#0A0C12" glows={[
        { x: ag.x, y: ag.y, rx: 1.7, ry: 1.5, c: C.gPlum, a: 0.9 },
        { x: ag.x, y: ag.y, rx: 0.8, c: C.violet, a: 0.24 },
        { x: stripX, y: 4.45, rx: 0.55, ry: 2.2, c: C.cyan, a: 0.12 },
        { x: 9.0, y: 3.2, rx: 5.0, ry: 2.6, c: C.gNavy, a: 0.75 },
      ]} />
      <Headline s={38} w={9} d={0.1}>Connecting AI to Microsoft Fabric:<br /><S c={C.cyan}>MCP</S><S f="light"> and </S><S c={C.violetLt}>skills</S></Headline>
      <T x={W - 0.6 - 4.4} y={0.98} w={4.4} s={18} al="right" lh={1.1} d={0.4}>
        <S f="semi" c={C.white}>The agent</S> does the work<br /><S f="semi" c={C.cyan}>MCP</S> gives it the tools<br /><S f="semi" c={C.violetLt}>Skills</S> show how to use them well
      </T>
      <Svg>
        {/* beat 3: the envelope closes */}
        <Thread d={envD} grad={[C.teal, C.blue, C.violet]} gx={[e.x, e.x + e.w]} w={1.25} b={3} d0={0} dur={1.8} />
        {/* beat 0: skills feed the agent */}
        <Thread d={lineD([[ag.x, 3.82], [ag.x, ag.y - ag.r - 0.04]])} c={C.violet} w={1.5} dash="3 7" arrow d0={1.1} />
        <Dot x={ag.x} y={ag.y} r={ag.r} c="#1A1430" stroke={C.violet} sw={1.75} glow={C.violet} pulse d0={0.5} />
        {/* beat 1: MCP strip and sockets */}
        {rows.map((y, i) => (
          <Thread key={i} d={spline([[ag.x + ag.r, ag.y], [4.15, ag.y + (y - ag.y) * 0.1], [4.95, ag.y + (y - ag.y) * 0.6], [stripX - 0.2, y]])} grad={[C.violet, C.cyan]} gx={[ag.x, stripX]} w={1.3}
            b={1} d0={0.4 + i * 0.18} dur={0.8} pulse={1} pulseDur={2.4} pulseColor={C.cyanLt} />
        ))}
        {/* beat 2: tools */}
        {rows.map((y, i) => <Thread key={i} d={lineD([[stripX + 0.1, y], [ix - 0.32, y]])} c={C.cyan} w={1.25} arrow glow={false} b={2} d0={0.1 + i * 0.16} dur={0.4} />)}
      </Svg>
      {skills.map(([t, x, y], i) => <Chip key={t} x={x} y={y} s={14} h={0.36} minW={1.9} c={C.violet} text="#D9CCF5" fill="#1B1530" d={0.6 + i * 0.12}>{t}</Chip>)}
      <T x={0.95} y={2.55} w={3.9} s={14} f="semi" c={C.violetLt} ls={0.15} d={0.5}>SKILLS  ·  HOW TO DO THE TASK</T>
      <T x={ag.x - ag.r} y={ag.y - 0.2} w={2 * ag.r} s={18} f="semi" c={C.white} al="center" d={0.6}>Agent</T>
      <T x={ag.x - 1.7} y={ag.y + 0.62} w={3.4} s={14} c={C.grey} al="center" lh={1.05} d={0.8}>e.g. GitHub Copilot CLI, Claude Code<br />or Codex (supported setups)</T>
      <T x={stripX - 0.2} y={2.4} w={4} s={14} b={1} d={0.1}><S f="semi" c={C.cyan} s={18}>MCP</S><S c={C.grey}>   standard interface to tools</S></T>
      <Appear b={1} d={0.2} from="down" style={{ left: px(stripX - 0.22), top: px(2.8), width: px(0.44), height: px(3.33) }}>
        <div className="mcp-strip">{rows.map((y, i) => <i key={i} style={{ top: px(y - 2.8) - 14, animationDelay: `${0.6 + i * 0.18}s` }} />)}</div>
      </Appear>
      {tools.map(([ic, verb, note, name], i) => (
        <div key={i}>
          <Icon k={ic} x={ix} y={rows[i]} size={0.4} b={2} d={0.2 + i * 0.16} />
          <T x={ix + 0.36} y={rows[i] - 0.28} w={6} s={18} b={2} d={0.3 + i * 0.16} from="left"><S f="semi" c={i === 4 ? C.mintLt : C.white}>{verb}</S>{note && <S s={14} c={C.cyanLt} it>   {note}</S>}</T>
          <T x={ix + 0.36} y={rows[i] + 0.02} w={6.2} s={14} c={C.grey} b={2} d={0.35 + i * 0.16} from="left">{name}</T>
        </div>
      ))}
      <Appear b={3} d={1.0} from="up" style={{ left: px(W / 2 - 4.2), top: px(e.y + e.h - 0.2), width: px(8.4), height: px(0.4) }}>
        <div className="principles">Read-only first  ·  least privilege  ·  separate sandbox workspace  ·  approvals  ·  audit trail</div>
      </Appear>
      <T x={0.95} y={5.78} w={3.4} s={14} c={C.grey} it lh={1.05} b={3} d={1.4}>Tool availability differs by setup and release status</T>
    </>
  );
}
