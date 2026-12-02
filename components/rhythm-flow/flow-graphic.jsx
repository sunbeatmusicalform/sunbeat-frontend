import { useRef } from "react";
import { useFlowMotion } from "./motion.js";

function Artifact({ x, y, type, label, accent = false }) {
  const shapes = {
    form: "M5 1h18l7 7v29H5zM23 1v8h7M11 16h13m-13 7h13m-13 7h9",
    file: "M3 33V8h11l5 5h13v20zM9 24h15",
    note: "M3 3h31v25H18l-9 7v-7H3zM10 12h17m-17 7h13",
    record: "M3 4h31v30H3zM3 12h31M10 12v22m0-14h24m-24 7h24",
    task: "M4 3h29v31H4zM10 16l5 5 11-11m-16 17h16",
    team: "M12 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM5 33v-3a13 11 0 0 1 26 0v3z",
  };
  return <g transform={`translate(${x} ${y})`}>
    <g className={`scene-source${accent ? " scene-accent" : ""}`}>
      <rect className="scene-block" x="-2" y="-3" width="42" height="42" rx="5" />
      <path className="scene-icon" transform="translate(4 4) scale(.8)" d={shapes[type]} />
      <text className="scene-label" x="51" y="24">{label}</text>
    </g>
  </g>;
}

function Route({ d, delay = 0, quiet = false }) {
  return <g className={quiet ? "scene-route scene-route--quiet" : "scene-route"}>
    <path className="scene-track" d={d} pathLength="1" />
    {!quiet && <>
      <path className="scene-trace" d={d} data-delay={delay} pathLength="1" />
      <circle className="scene-packet" r="4" />
    </>}
  </g>;
}

function Board({ x, y, w, h, kicker, title, children }) {
  return <g transform={`translate(${x} ${y})`}>
    <g className="scene-output">
      <rect className="scene-panel" width={w} height={h} rx="6" />
      <path className="scene-corner" d="M0 23V6Q0 0 6 0h17" />
      <text className="scene-meta" x="19" y="29">{kicker}</text>
      <text className="scene-head" x="19" y="62">{title}</text>
      {children}
    </g>
  </g>;
}

const english = {
  "Formulário": "Form",
  "Planta.pdf": "Floorplan.pdf",
  "Observação": "Note",
  "PEDIDO RECEBIDO": "REQUEST RECEIVED",
  "Kit de sinalização": "Signage kit",
  "Material": "Material",
  "Prazo": "Due date",
  "16 abr": "16 Apr",
  "Documento": "File",
  "REGISTRO · SB-024": "RECORD · SB-024",
  "Sinalização": "Signage",
  "PRODUÇÃO · RESPONSÁVEL": "PRODUCTION · OWNER",
  "Revisar o pedido": "Review request",
  "Aprovar ou pedir ajuste": "Approve or request changes",
  "OPERAÇÕES · EM CÓPIA": "OPERATIONS · WATCHING",
  "Acompanhar": "Follow",
  "DECISÃO HUMANA": "HUMAN DECISION",
  "Aprovado": "Approved",
  "Pedir ajuste": "Revise",
  "REGRA DO FLUXO": "WORKFLOW RULE",
  "Se / então": "If / then",
  "Separação": "Picking",
  "Avisar operação": "Notify Operations",
  "Ajuste": "Changes",
  "Avisar solicitante": "Notify requester",
  "Operações": "Operations",
  "HISTÓRICO · SB-024": "HISTORY · SB-024",
  "Pedido recebido": "Request received",
  "Revisão concluída": "Review complete",
  "Em separação": "In picking",
  "Aguardando ajuste": "Awaiting changes",
  "RETORNO À EQUIPE": "BACK TO THE TEAM"
};

function Intake({ t }) {
  return <>
    <Route d="M203 66H258C328 66 338 111 416 122H474" />
    <Route d="M203 134H474" delay={.08} />
    <Route d="M203 202H258C328 202 338 157 416 146H474" delay={.16} />
    <Artifact x={29} y={48} type="form" label={t("Formulário")} />
    <Artifact x={29} y={116} type="file" label={t("Planta.pdf")} />
    <Artifact x={29} y={184} type="note" label={t("Observação")} />
    <Board x={474} y={79} w={225} h={111} kicker={t("PEDIDO RECEBIDO")} title="SB-024">
      <text className="scene-info" x="19" y="90">{t("Kit de sinalização")}</text>
    </Board>
  </>;
}

function Register({ t }) {
  const fields = [["Material", "Kit de sinalização"], ["Prazo", "16 abr"], ["Documento", "Planta.pdf"]];
  return <>
    {fields.map(([name], i) => <Route key={name} d={`M180 134H233Q268 134 291 ${94+i*39}H345`} delay={i*.09} />)}
    <Artifact x={29} y={116} type="record" label="SB-024" accent />
    <Board x={345} y={24} w={354} h={220} kicker={t("REGISTRO · SB-024")} title={t("Kit de sinalização")}>
      {fields.map(([key, value], i) => <g transform={`translate(0 ${84+i*40})`} key={key}><g className="scene-field">
        <path d="M19 0H335" className="scene-divider" />
        <text x="19" y="25" className="scene-detail">{t(key)}</text>
        <text x="335" y="25" className="scene-info" textAnchor="end">{t(value)}</text>
      </g></g>)}
    </Board>
  </>;
}

function Delegate({ t }) {
  return <>
    <Route d="M228 134H303Q350 134 377 91H418" />
    <Route d="M228 134H303Q350 134 377 181H418" delay={.15} />
    <Board x={24} y={84} w={204} h={101} kicker={t("REGISTRO · SB-024")} title={t("Sinalização")} />
    <Board x={418} y={32} w={281} h={105} kicker={t("PRODUÇÃO · RESPONSÁVEL")} title={t("Revisar o pedido")}>
      <text className="scene-detail" x="19" y="86">{t("Aprovar ou pedir ajuste")}</text>
    </Board>
    <Board x={418} y={153} w={281} h={84} kicker={t("OPERAÇÕES · EM CÓPIA")} title={t("Acompanhar")} />
  </>;
}

function Automate({ approved, t }) {
  return <>
    <Route d="M194 134H262" />
    <Route d="M456 134H490Q515 134 531 75H550" delay={.25} quiet={!approved} />
    <Route d="M456 134H490Q515 134 531 194H550" delay={.25} quiet={approved} />
    <Board x={20} y={87} w={174} h={94} kicker={t("DECISÃO HUMANA")} title={t(approved ? "Aprovado" : "Pedir ajuste")} />
    <g className="scene-output">
      <path className="scene-panel" d="M262 134 317 82h84l55 52-55 52h-84z" />
      <text className="scene-meta" x="360" y="126" textAnchor="middle">{t("REGRA DO FLUXO")}</text>
      <text className="scene-info" x="360" y="151" textAnchor="middle">{t("Se / então")}</text>
    </g>
    {[["Separação", "Avisar operação", 44, approved], ["Ajuste", "Avisar solicitante", 161, !approved]].map(([title, info, y, active]) =>
      <g key={title} transform={`translate(550 ${y})`} className={active ? "scene-output" : "scene-inactive"}>
        <rect className="scene-panel" width="149" height="67" rx="5" />
        <text className="scene-label" x="13" y="28">{t(title)}</text>
        <text className="scene-detail" x="13" y="49">{t(info)}</text>
      </g>
    )}
  </>;
}

function Return({ approved, t }) {
  return <>
    <Route d="M627 197V218Q627 242 588 242H146Q94 242 94 197V164" delay={.1} />
    <Artifact x={28} y={102} type="team" label={t("Operações")} accent />
    <g className="scene-output">
      <text x="267" y="47" className="scene-meta">{t("HISTÓRICO · SB-024")}</text>
      <path className="scene-axis" d="M273 78v99" />
      {["Pedido recebido", "Revisão concluída", approved ? "Em separação" : "Aguardando ajuste"].map((label, i) => <g key={label} transform={`translate(273 ${80+i*47})`}><g className="scene-field">
        <circle r={i === 2 ? 7 : 4} className={i === 2 ? "scene-current" : "scene-dot"} />
        <text x="23" y="7" className={i === 2 ? "scene-head" : "scene-info"}>{t(label)}</text>
      </g></g>)}
      <text x="688" y="183" textAnchor="end" className="scene-meta">{t("RETORNO À EQUIPE")}</text>
    </g>
  </>;
}

const scenes = [Intake, Register, Delegate, Automate, Return];

export function FlowGraphic({ step, index, approved = true, animate = false, lang, order, concept, outcome }) {
  const graph = useRef(null);
  useFlowMotion(graph, step.id, approved, animate);
  const Scene = scenes[index];
  const t = (value) => lang === "en" ? (english[value] ?? value) : value;
  return <figure ref={graph} className="flow-figure" data-stage={step.id} aria-label={`${order}. ${step.input} → ${step.output}`}>
    <div className="flow-caption"><span>{order}</span><span>{concept}</span></div>
    <svg className="flow-diagram" viewBox="0 0 720 270" aria-hidden="true" focusable="false" key={`${step.id}-${approved}`}>
      <path className="scene-guide" d="M22 17h677M22 252h677" />
      <Scene approved={approved} t={t} />
    </svg>
    <figcaption className="flow-result"><span>{outcome}</span><strong>{step.result}</strong></figcaption>
  </figure>;
}
