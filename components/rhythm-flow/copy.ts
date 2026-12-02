export type Language = "pt" | "en";
export type Interest = "platform" | "consulting" | "both";
export const interests: Interest[] = ["platform", "consulting", "both"];

const pt = {
  home: "Início", technology: "Tecnologia", consulting: "Consultoria", login: "Entrar",
  cta: "Solicitar uma conversa", experience: "Experimente o fluxo", switch: "English",
  hero: ["Boas ideias", "merecem fluir."],
  positioning: "Infraestrutura de automação inteligente e consultoria para negócios em movimento.",
  tech: "O trabalho chega em partes.", techIntro: "Acompanhe um pedido de sinalização e veja como cada informação prepara o próximo passo.",
  concept: "Demonstração conceitual · dados fictícios", order: "Pedido SB-024 · Sinalização",
  play: "Ver sequência", pause: "Pausar sequência", choose: "Experimente a decisão", approve: "Aprovar", adjust: "Pedir ajuste", result: "Saída da etapa",
  incoming: "Entra", outgoing: "Segue",
  fronts: "Duas formas de seguir.", platformLine: "A infraestrutura que conecta o trabalho.",
  consultingLine: "A inteligência humana que orienta a transformação.",
  platformDescription: "Formulários, dados e integrações ganham contexto ao longo do processo.",
  consultingDescription: "A conversa começa pelo jeito como sua equipe já trabalha.",
  cases: "Cada projeto começa de um jeito.", casesItems: [
    ["Lançamentos", "Organize áudio, capa e créditos no mesmo percurso."],
    ["Agências e produtoras", "Reúna briefing, referências, responsáveis e aprovações."],
    ["Operações e parceiros", "Dê um destino claro a cada solicitação interna."],
  ],
  headline: "Antes de automatizar, é preciso compreender.",
  method: "Seis movimentos, no seu ritmo.", methodIntro: "Da primeira escuta ao que muda no dia a dia.",
  movements: [["Escutar","Ouvir quem faz o trabalho."],["Compreender","Entender por onde ele passa e o que toma tempo."],["Organizar","Dar ordem aos passos, dados e responsabilidades."],["Conectar","Aproximar pessoas, informações e ferramentas."],["Automatizar","Escolher o que pode seguir com menos trabalho manual."],["Evoluir","Observar o uso e ajustar o que for preciso."]],
  services: "Onde podemos ajudar.", serviceList: ["Consultoria estratégica","Gestão de processos","Automação empresarial","Inteligência artificial","Gestão de dados","Integração de sistemas","Consultoria para o mercado musical","Transformação digital","Treinamentos corporativos"],
  scope: "Como funciona a contratação.", contracting: [["Consultoria","Entender o trabalho e orientar decisões."],["Implantação","Configurar e testar o escopo aprovado."],["Acompanhamento","Cuidar dos fluxos em uso e das melhorias combinadas."],["Sunbeat Platform","Assinatura da infraestrutura, contratada à parte."]],
  packages: ["Pacotes de projeto","Acompanhamento recorrente"],
  preliminary: "Valores em reais e escopos preliminares, sujeitos à aprovação comercial.",
  contact: "Por onde começamos?", contactIntro: "Uma conversa inicial gratuita de até 20 minutos para ouvir sua equipe e entender o próximo passo.",
  name: "Nome", email: "E-mail", company: "Empresa (opcional)", phone: "WhatsApp (opcional)",
  interest: "Área de interesse", options: ["Sunbeat Platform","Sunbeat Consulting","Quero entender as duas"], select: "Selecione",
  challenge: "O que toma tempo na sua equipe?", privacy: "Li o aviso de privacidade e solicito contato sobre esta conversa.", privacyLink: "Aviso de privacidade",
  sending: "Enviando…", received: "Recebemos sua solicitação. Vamos retornar pelo e-mail informado.", reference: "Protocolo",
  failed: "Não conseguimos confirmar o recebimento. Confira os dados e tente novamente.", limited: "Muitas tentativas. Aguarde alguns minutos e tente novamente.",
  invalid: "Revise seu e-mail, telefone e os campos obrigatórios.", unavailable: "O formulário está indisponível agora. Tente novamente mais tarde.",
};

const en: typeof pt = {
  home: "Home", technology: "Technology", consulting: "Consulting", login: "Sign in",
  cta: "Request a conversation", experience: "Try the workflow", switch: "Português",
  hero: ["Good ideas", "deserve to flow."],
  positioning: "Intelligent automation infrastructure and consulting for businesses in motion.",
  tech: "Work arrives in pieces.", techIntro: "Follow a signage request and see how each piece of information shapes the next step.",
  concept: "Concept demo · fictional data", order: "Request SB-024 · Signage",
  play: "Play the sequence", pause: "Pause the sequence", choose: "Try the decision", approve: "Approve", adjust: "Request changes", result: "Step outcome",
  incoming: "In", outgoing: "Next",
  fronts: "Two ways forward.", platformLine: "The infrastructure that connects your work.",
  consultingLine: "The human intelligence that guides transformation.",
  platformDescription: "Forms, data and integrations carry their context through each handoff.",
  consultingDescription: "The conversation begins with how your team already works.",
  cases: "Every project starts somewhere.", casesItems: [
    ["Music releases", "Bring audio, artwork and credits into the same workflow."],
    ["Agencies and production studios", "Gather briefs, references, owners and approvals."],
    ["Operations and partners", "Give every internal request a clear next step."],
  ],
  headline: "Before we automate, we need to understand.",
  method: "Six steps, at your pace.", methodIntro: "From the first conversation to what changes in the everyday.",
  movements: [["Listen","Hear from the people who do the work."],["Understand","See where work goes and what takes time."],["Organize","Clarify steps, responsibilities and data."],["Connect","Bring people, information and tools together."],["Automate","Choose what can move with less manual work."],["Evolve","Observe how it works and adjust what you need."]],
  services: "Where we can help.", serviceList: ["Strategic consulting","Process management","Business automation","Artificial intelligence","Data management","Systems integration","Music industry consulting","Digital transformation","Corporate training"],
  scope: "How we work together.", contracting: [["Consulting","Understand the work and guide decisions."],["Implementation","Configure and test the agreed scope."],["Ongoing support","Care for live workflows and agreed improvements."],["Sunbeat Platform","A separate infrastructure subscription."]],
  packages: ["Project packages","Ongoing support"],
  preliminary: "Ask us about scope and pricing for your market.",
  contact: "Where do we start?", contactIntro: "A free introductory conversation of up to 20 minutes to listen and understand your next step.",
  name: "Name", email: "Email", company: "Company (optional)", phone: "WhatsApp (optional)",
  interest: "What are you interested in?", options: ["Sunbeat Platform","Sunbeat Consulting","I’d like to explore both"], select: "Select",
  challenge: "What takes time for your team?", privacy: "I’ve read the privacy notice and would like to be contacted about this conversation.", privacyLink: "Privacy notice",
  sending: "Sending…", received: "We received your request and will reply to the email you provided.", reference: "Reference",
  failed: "We couldn’t confirm receipt. Check your details and try again.", limited: "Too many attempts. Wait a few minutes and try again.",
  invalid: "Check your email, phone and required fields.", unavailable: "The form is currently unavailable. Try again later.",
};
export const copy = { pt, en };

export const stages = {
  pt: [
    ["Receber","Receber informações","A equipe envia o formulário, a planta e uma observação.","Formulário, Planta.pdf e observação","Pedido SB-024","Pedido recebido"],
    ["Organizar","Organizar dados","O pedido vira um registro com material, prazo e o documento original.","Pedido SB-024","Registro com prazo e documento","Registro estruturado"],
    ["Encaminhar","Encaminhar tarefas","Produção recebe a tarefa de revisar. Operações acompanha o pedido.","Registro SB-024","Revisão para Produção","Tarefa encaminhada"],
    ["Automatizar","Automatizar processos","A aprovação libera a separação e avisa Operações.","Aprovação da Produção","Separação liberada e Operações avisada","Separação liberada"],
    ["Acompanhar","Acompanhar resultados","O resultado volta para Operações com o histórico.","Revisão concluída","Pedido em separação","Em separação"],
  ],
  en: [
    ["Receive","Receive information","The team sends a form, a floor plan and a note.","Form, Floorplan.pdf and note","Request SB-024","Request received"],
    ["Organize","Organize data","The request becomes a record with a due date and the original document.","Request SB-024","Record with deadline and file","Structured record"],
    ["Assign","Assign tasks","Production reviews the request while Operations follows it.","Record SB-024","Review task for Production","Task assigned"],
    ["Automate","Automate processes","Approval releases the kit for picking and notifies Operations.","Production approval","Picking released and Operations notified","Picking released"],
    ["Track","Track results","The outcome returns to Operations alongside the history.","Review complete","Request in picking","In picking"],
  ],
};
export const adjustments = {
  pt: [
    ["A Produção pede um ajuste. A regra devolve a tarefa ao solicitante com um aviso.","Pedido de ajuste","Solicitante avisado","Ajuste solicitado"],
    ["Operações vê o histórico. O pedido fica aberto até o solicitante enviar o ajuste.","Revisão concluída","Pedido aguardando ajuste","Aguardando ajuste"],
  ],
  en: [
    ["Production requests a change. The rule routes the task back and notifies the requester.","Change requested","Requester notified","Change requested"],
    ["Operations sees the history. The request stays open until the requester responds.","Review complete","Request awaiting changes","Awaiting changes"],
  ],
};
