/** Conteúdo do cartaz "Herbicidas: quando o alvo é uma via metabólica" (Grupo 6). */

export const GROUP = {
  title: "Herbicidas: quando o alvo é uma via metabólica",
  team: "Grupo 6",
  members: ["Pedro Henrique Teixeira", "Renan Martins", "Gabriel Luz"],
  motto: "Uso consciente, lavoura sustentável!",
};

export const ALVOS = [
  {
    id: "foto",
    name: "Fotossíntese",
    impact: "Impede a produção de energia",
    organelle: "cloroplasto",
    symptom: "Amarelecimento das folhas e, se a via seguir bloqueada, morte da planta.",
    blurb:
      "No cloroplasto, a planta usa luz, água e gás carbônico para produzir açúcares. Esse é o alimento que sustenta o resto do metabolismo. Se o herbicida bloqueia a fotossíntese, a produção de energia para.",
  },
  {
    id: "elet",
    name: "Transporte de elétrons",
    impact: "Bloqueia a geração de energia",
    organelle: "cloroplasto",
    symptom: "A luz chega, mas a energia química da fotossíntese não é gerada.",
    blurb:
      "Durante a fotossíntese, elétrons percorrem uma cadeia dentro do cloroplasto e ajudam a formar a energia química da planta. Se esse transporte para, a geração de energia é bloqueada.",
  },
  {
    id: "amino",
    name: "Síntese de aminoácidos",
    impact: "Dificulta a produção de proteínas",
    organelle: "citoplasma",
    symptom: "A planta cresce mal porque produz menos proteínas.",
    blurb:
      "Aminoácidos são as peças das proteínas. Sem essa síntese, a planta não monta as proteínas de que precisa para crescer, se defender e funcionar.",
  },
  {
    id: "lip",
    name: "Metabolismo de lipídios",
    impact: "Afeta a formação de membranas",
    organelle: "citoplasma",
    symptom: "As membranas da célula ficam desorganizadas.",
    blurb:
      "Lipídios formam as membranas. Quando o herbicida atinge esse metabolismo, a célula perde a capacidade de formar e manter essas fronteiras.",
  },
  {
    id: "carot",
    name: "Carotenoides",
    impact: "Perda da proteção contra luz excessiva",
    organelle: "cloroplasto",
    symptom: "A clorofila fica exposta e a folha perde a proteção contra o sol forte.",
    blurb:
      "Carotenoides são pigmentos que protegem a clorofila do excesso de luz. Sem eles, a luz forte danifica o verde da folha.",
  },
  {
    id: "div",
    name: "Divisão celular",
    impact: "Paralisa o crescimento",
    organelle: "nucleo",
    symptom: "Redução do crescimento, principalmente nas pontas onde nascem células novas.",
    blurb:
      "A divisão celular forma novas células. Se ela para, o crescimento da planta é paralisado, mesmo que as folhas antigas ainda pareçam inteiras.",
  },
  {
    id: "enz",
    name: "Atividade enzimática",
    impact: "Interrompe reações químicas essenciais",
    organelle: "citoplasma",
    symptom: "Uma via inteira para, porque a reação que a enzima acelerava deixou de ocorrer.",
    blurb:
      "Enzimas aceleram as reações químicas da planta. Inibir uma enzima essencial interrompe a via metabólica que dependia dela.",
  },
];

export const ORGANELLES = [
  {
    id: "cloroplasto",
    name: "Cloroplasto",
    role: "Fotossíntese",
    detail: "Organela em que a luz vira açúcar. Também é o lugar do transporte de elétrons e dos carotenoides.",
  },
  {
    id: "nucleo",
    name: "Núcleo",
    role: "Controla a célula",
    detail: "Guarda o material genético e coordena a vida da célula, inclusive a divisão celular.",
  },
  {
    id: "vacuolo",
    name: "Vacúolo",
    role: "Armazena substâncias",
    detail: "Compartimento grande da célula vegetal. Armazena água, sais e outras substâncias.",
  },
  {
    id: "mitocondria",
    name: "Mitocôndria",
    role: "Respiração celular",
    detail: "Realiza a respiração celular. No cartaz ela explica a célula; não é um dos sete alvos do mapa.",
  },
  {
    id: "parede",
    name: "Parede celular",
    role: "Dá sustentação",
    detail: "Camada rígida de fora da célula vegetal. Dá sustentação e ajuda a manter o formato.",
  },
  {
    id: "membrana",
    name: "Membrana celular",
    role: "Controla a entrada e a saída",
    detail: "Fronteira seletiva logo abaixo da parede. Controla o que entra e o que sai da célula.",
  },
  {
    id: "citoplasma",
    name: "Citoplasma",
    role: "Onde ocorrem reações",
    detail: "Meio interno da célula, onde ocorrem reações como parte da síntese de aminoácidos, dos lipídios e da atividade enzimática.",
  },
];

export const SYMPTOMS = [
  {
    id: "bloqueio",
    name: "Bloqueio da fotossíntese",
    detail: "A planta deixa de transformar luz em açúcar. A folha perde vigor e amarela.",
  },
  {
    id: "reducao",
    name: "Redução do crescimento",
    detail: "Aparece quando a divisão celular ou a produção de proteínas não sustenta tecidos novos.",
  },
  {
    id: "amarelecimento",
    name: "Amarelecimento das folhas",
    detail: "Sinal visível de que a clorofila e a fotossíntese foram comprometidas.",
  },
  {
    id: "morte",
    name: "Morte da planta",
    detail: "Desfecho quando vias essenciais continuam impedidas e a planta não se recupera.",
  },
];

const ideia = (id, level, topic, prompt, answer, explain, choices) => ({
  id, kind: "ideia", level, topic, prompt, answer, explain, choices,
});

export const CARDS = [
  {
    id: "foto-acucar",
    kind: "alvo",
    level: 1,
    topic: "foto",
    prompt: "Qual processo permite que a planta produza açúcares com a luz?",
    answer: "foto",
    explain: "A fotossíntese, no cloroplasto, produz açúcares com a luz. É o exemplo central do cartaz.",
  },
  {
    id: "amino-produz",
    kind: "alvo",
    level: 1,
    topic: "amino",
    prompt: "Qual processo produz aminoácidos?",
    answer: "amino",
    explain: "A síntese de aminoácidos produz as peças das proteínas. O cartaz liga esse alvo à dificuldade de produzir proteínas.",
  },
  {
    id: "div-novas",
    kind: "alvo",
    level: 1,
    topic: "div",
    prompt: "Qual processo forma novas células?",
    answer: "div",
    explain: "A divisão celular forma novas células. Quando o herbicida a bloqueia, o crescimento para.",
  },
  {
    id: "carot-pigmento",
    kind: "alvo",
    level: 1,
    topic: "carot",
    prompt: "Quais pigmentos protegem a planta do excesso de luz?",
    answer: "carot",
    explain: "Os carotenoides protegem a clorofila contra luz excessiva. Sem essa proteção, o verde da folha fica vulnerável.",
  },
  {
    id: "elet-conduz",
    kind: "alvo",
    level: 1,
    topic: "elet",
    prompt: "Qual alvo conduz elétrons no cloroplasto e, com isso, gera a energia da fotossíntese?",
    answer: "elet",
    explain: "O transporte de elétrons bloqueado impede a geração de energia, mesmo com luz chegando à folha.",
  },
  {
    id: "lip-membran",
    kind: "alvo",
    level: 1,
    topic: "lip",
    prompt: "Qual processo está ligado à formação das membranas da célula?",
    answer: "lip",
    explain: "O metabolismo de lipídios forma as membranas. O impacto no cartaz é: afeta a formação de membranas.",
  },
  {
    id: "enz-acelera",
    kind: "alvo",
    level: 1,
    topic: "enz",
    prompt: "Qual alvo reúne as moléculas que aceleram as reações químicas essenciais da planta?",
    answer: "enz",
    explain: "A atividade enzimática acelera as reações. Inibi-la interrompe reações químicas essenciais.",
  },
  {
    id: "foto-energia",
    kind: "alvo",
    level: 1,
    topic: "foto",
    prompt: "Qual processo, ao ser bloqueado, impede a produção de energia da planta a partir da luz?",
    answer: "foto",
    explain: "No cartaz, o impacto da fotossíntese é direto: impede a produção de energia.",
  },

  {
    id: "sit-amarela",
    kind: "alvo",
    level: 2,
    topic: "foto",
    prompt: "Depois de uma aplicação, as folhas amarelam e a planta para de fabricar açúcar. Qual processo foi afetado?",
    answer: "foto",
    explain: "Amarelecimento com parada na fabricação de açúcar indica bloqueio da fotossíntese.",
  },
  {
    id: "sit-ponta",
    kind: "alvo",
    level: 2,
    topic: "div",
    prompt: "A planta não morre na hora, mas as pontas param de formar células novas. Qual processo foi afetado?",
    answer: "div",
    explain: "Sem divisão celular não nascem células novas, e o crescimento é paralisado.",
  },
  {
    id: "sit-proteina",
    kind: "alvo",
    level: 2,
    topic: "amino",
    prompt: "A lavoura produz poucas proteínas porque faltam as peças que as formam. Qual processo foi bloqueado?",
    answer: "amino",
    explain: "Sem síntese de aminoácidos, a produção de proteínas fica difícil, como mostra a tabela do cartaz.",
  },
  {
    id: "sit-memb",
    kind: "alvo",
    level: 2,
    topic: "lip",
    prompt: "As células continuam no lugar, mas as membranas não se formam direito. Qual processo foi afetado?",
    answer: "lip",
    explain: "Membranas dependem de lipídios. O alvo é o metabolismo de lipídios.",
  },
  {
    id: "sit-sol",
    kind: "alvo",
    level: 2,
    topic: "carot",
    prompt: "Sob sol forte, a clorofila se danifica porque faltou o pigmento que a protege. Qual alvo foi atingido?",
    answer: "carot",
    explain: "Os carotenoides dão proteção contra luz excessiva. Sem eles, a clorofila fica exposta.",
  },
  {
    id: "sit-eletrons",
    kind: "alvo",
    level: 2,
    topic: "elet",
    prompt: "A luz chega ao cloroplasto, mas os elétrons da fotossíntese não circulam e a energia não sai. Qual alvo foi bloqueado?",
    answer: "elet",
    explain: "Esse é o transporte de elétrons. O cartaz descreve o impacto como bloqueio da geração de energia.",
  },
  {
    id: "sit-enzima",
    kind: "alvo",
    level: 2,
    topic: "enz",
    prompt: "Uma molécula que acelerava uma reação vital foi inibida e a via inteira parou. Qual alvo é esse?",
    answer: "enz",
    explain: "Quem acelera a reação é a enzima. O alvo é a atividade enzimática.",
  },
  {
    id: "sit-cresc",
    kind: "alvo",
    level: 2,
    topic: "div",
    prompt: "O sintoma dominante é a redução do crescimento, e as pontas da planta não formam células novas. Qual processo explica isso?",
    answer: "div",
    explain: "O cartaz associa a divisão celular à paralisação do crescimento e mostra a redução do crescimento como consequência.",
  },

  {
    id: "tab-foto",
    kind: "alvo",
    level: 3,
    topic: "foto",
    prompt: "O cartaz escreve este impacto: “Impede a produção de energia”. Qual processo é esse?",
    answer: "foto",
    explain: "Essa frase é a da fotossíntese na tabela de funções e impactos. A frase da geração de energia é a do transporte de elétrons.",
  },
  {
    id: "tab-elet",
    kind: "alvo",
    level: 3,
    topic: "elet",
    prompt: "O cartaz escreve este impacto: “Bloqueia a geração de energia”. Qual processo é esse?",
    answer: "elet",
    explain: "“Bloqueia a geração de energia” é o impacto do transporte de elétrons, não o da fotossíntese inteira.",
  },
  {
    id: "tab-amino",
    kind: "alvo",
    level: 3,
    topic: "amino",
    prompt: "O cartaz escreve este impacto: “Dificulta a produção de proteínas”. Qual processo é esse?",
    answer: "amino",
    explain: "Dificultar a produção de proteínas é o impacto da síntese de aminoácidos.",
  },
  {
    id: "tab-lip",
    kind: "alvo",
    level: 3,
    topic: "lip",
    prompt: "O cartaz escreve este impacto: “Afeta a formação de membranas”. Qual processo é esse?",
    answer: "lip",
    explain: "A formação de membranas depende do metabolismo de lipídios.",
  },
  {
    id: "tab-carot",
    kind: "alvo",
    level: 3,
    topic: "carot",
    prompt: "O cartaz escreve este impacto: “Perda da proteção contra luz excessiva”. Qual alvo é esse?",
    answer: "carot",
    explain: "A proteção contra luz excessiva é a função dos carotenoides.",
  },
  {
    id: "tab-div",
    kind: "alvo",
    level: 3,
    topic: "div",
    prompt: "O cartaz escreve este impacto: “Paralisa o crescimento”. Qual processo é esse?",
    answer: "div",
    explain: "Paralisar o crescimento é o impacto da divisão celular bloqueada.",
  },
  {
    id: "tab-enz",
    kind: "alvo",
    level: 3,
    topic: "enz",
    prompt: "O cartaz escreve este impacto: “Interrompe reações químicas essenciais”. Qual alvo é esse?",
    answer: "enz",
    explain: "Interromper reações químicas essenciais é o impacto sobre a atividade enzimática.",
  },

  {
    id: "org-foto",
    kind: "organela",
    level: 1,
    topic: "cloroplasto",
    prompt: "A fotossíntese acontece em qual estrutura da maquete?",
    answer: "cloroplasto",
    explain: "O cartaz marca o cloroplasto com a função fotossíntese.",
  },
  {
    id: "org-nucleo",
    kind: "organela",
    level: 1,
    topic: "nucleo",
    prompt: "Qual estrutura controla a célula?",
    answer: "nucleo",
    explain: "Na maquete, o núcleo controla a célula.",
  },
  {
    id: "org-vac",
    kind: "organela",
    level: 1,
    topic: "vacuolo",
    prompt: "Qual estrutura armazena substâncias?",
    answer: "vacuolo",
    explain: "O vacúolo armazena substâncias na célula vegetal.",
  },
  {
    id: "org-mit",
    kind: "organela",
    level: 1,
    topic: "mitocondria",
    prompt: "Qual organela realiza a respiração celular?",
    answer: "mitocondria",
    explain: "A mitocôndria faz a respiração celular. Ela explica a maquete, mas não entra nos sete alvos do mapa.",
  },
  {
    id: "org-parede",
    kind: "organela",
    level: 1,
    topic: "parede",
    prompt: "Qual estrutura dá sustentação à célula vegetal?",
    answer: "parede",
    explain: "A parede celular dá sustentação e mantém o formato da célula.",
  },
  {
    id: "org-memb",
    kind: "organela",
    level: 1,
    topic: "membrana",
    prompt: "Qual estrutura controla a entrada e a saída de substâncias?",
    answer: "membrana",
    explain: "A membrana celular controla a entrada e a saída.",
  },
  {
    id: "org-cito",
    kind: "organela",
    level: 1,
    topic: "citoplasma",
    prompt: "Segundo a maquete, onde ocorrem as reações?",
    answer: "citoplasma",
    explain: "O citoplasma é o meio em que ocorrem as reações.",
  },
  {
    id: "org-elet",
    kind: "organela",
    level: 2,
    topic: "cloroplasto",
    prompt: "O transporte de elétrons da fotossíntese ocorre em qual organela?",
    answer: "cloroplasto",
    explain: "A cadeia de elétrons da fotossíntese fica no cloroplasto, o mesmo lugar em que a luz vira açúcar.",
  },
  {
    id: "org-carot",
    kind: "organela",
    level: 2,
    topic: "cloroplasto",
    prompt: "Os carotenoides, pigmentos que protegem a clorofila, ficam em qual organela?",
    answer: "cloroplasto",
    explain: "Clorofila e carotenoides atuam no cloroplasto.",
  },
  {
    id: "org-div",
    kind: "organela",
    level: 2,
    topic: "nucleo",
    prompt: "A divisão celular é coordenada principalmente por qual estrutura da maquete?",
    answer: "nucleo",
    explain: "O núcleo controla a célula e coordena a divisão, que forma novas células.",
  },

  {
    id: "sin-amarelo",
    kind: "sintoma",
    level: 2,
    topic: "foto",
    prompt: "Qual sinal visível nas folhas o cartaz mostra quando a fotossíntese falha?",
    answer: "amarelecimento",
    explain: "O amarelecimento das folhas é o sinal visível ligado à perda do verde e ao bloqueio da fotossíntese.",
  },
  {
    id: "sin-cresc",
    kind: "sintoma",
    level: 2,
    topic: "div",
    prompt: "Quando a divisão celular para, qual consequência o cartaz destaca no desenvolvimento da planta?",
    answer: "reducao",
    explain: "A consequência mostrada é a redução do crescimento.",
  },
  {
    id: "sin-morte",
    kind: "sintoma",
    level: 2,
    topic: "conclusao",
    prompt: "Se as vias essenciais continuam bloqueadas e a planta não se recupera, qual desfecho o cartaz apresenta?",
    answer: "morte",
    explain: "O cartaz fecha a sequência de danos com a morte da planta.",
  },
  {
    id: "sin-bloqueio",
    kind: "sintoma",
    level: 2,
    topic: "foto",
    prompt: "A planta recebe luz, mas não fabrica açúcar. Qual efeito nomeado no cartaz descreve essa falha?",
    answer: "bloqueio",
    explain: "O efeito tem nome no cartaz: bloqueio da fotossíntese.",
  },

  ideia(
    "ideia-acao",
    2,
    "conclusao",
    "Como os herbicidas agem, segundo o cartaz do grupo?",
    "bloqueiam",
    "A frase do cartaz: eles bloqueiam vias metabólicas, impedindo funções essenciais da planta.",
    [
      { id: "bloqueiam", label: "Bloqueiam vias metabólicas e impedem funções essenciais" },
      { id: "alimentam", label: "Entregam açúcares prontos para a planta crescer" },
      { id: "pintam", label: "Pintam a folha para aumentar a fotossíntese" },
      { id: "aceleram", label: "Aceleram a divisão celular em toda a lavoura" },
    ],
  ),
  ideia(
    "ideia-porque",
    2,
    "conclusao",
    "Por que conhecer o alvo do herbicida, segundo a conclusão do grupo?",
    "aplicar",
    "Conhecer os alvos ajuda a aplicar de forma correta, evitando danos às culturas e ao meio ambiente.",
    [
      { id: "aplicar", label: "Para aplicar de forma correta e evitar danos às culturas e ao meio ambiente" },
      { id: "dose", label: "Para usar a maior quantidade possível em qualquer planta" },
      { id: "rotulo", label: "Para não precisar ler o rótulo nem pedir orientação" },
      { id: "adubo", label: "Para trocar todo adubo por herbicida" },
    ],
  ),
  ideia(
    "ideia-lema",
    2,
    "conclusao",
    "Qual é o lema que fecha o cartaz do Grupo 6?",
    "lema",
    "O fechamento do trabalho é: uso consciente, lavoura sustentável.",
    [
      { id: "lema", label: "Uso consciente, lavoura sustentável!" },
      { id: "mais", label: "Quanto mais produto, melhor a colheita" },
      { id: "sem-alvo", label: "Herbicida não tem alvo definido" },
      { id: "igual", label: "Toda planta reage do mesmo jeito" },
    ],
  ),
  ideia(
    "ideia-sete",
    1,
    "conclusao",
    "Quantos alvos bioquímicos o mapa do cartaz destaca?",
    "sete",
    "O mapa traz sete alvos: fotossíntese, transporte de elétrons, síntese de aminoácidos, metabolismo de lipídios, carotenoides, divisão celular e atividade enzimática.",
    [
      { id: "sete", label: "Sete alvos" },
      { id: "tres", label: "Três alvos" },
      { id: "quatro", label: "Quatro alvos" },
      { id: "doze", label: "Doze alvos" },
    ],
  ),
  ideia(
    "ideia-mito",
    3,
    "mitocondria",
    "Na maquete, qual estrutura é descrita pela respiração celular e não entra na lista dos sete alvos do mapa?",
    "mito",
    "A mitocôndria faz a respiração celular. Os sete alvos do mapa estão em outras funções: energia da fotossíntese, aminoácidos, lipídios, carotenoides, divisão e enzimas.",
    [
      { id: "mito", label: "Mitocôndria" },
      { id: "cloro", label: "Cloroplasto" },
      { id: "nuc", label: "Núcleo" },
      { id: "vac", label: "Vacúolo" },
    ],
  ),
];

export function cardsFor(mode, difficulty) {
  if (mode === "celula") return CARDS.filter((c) => c.kind === "organela");
  if (mode === "relampago") return CARDS.filter((c) => c.level <= 2 && c.kind !== "organela");
  if (difficulty === "estudante") return CARDS.filter((c) => c.kind === "alvo" && c.level === 1);
  if (difficulty === "agronomo") return CARDS.filter((c) => c.level <= 2 && c.kind !== "organela");
  return CARDS.filter((c) => c.kind !== "organela");
}

export function optionsFor(card, rng = Math.random) {
  if (card.choices) return shuffle(card.choices, rng);
  const bank = card.kind === "alvo" ? ALVOS : card.kind === "organela" ? ORGANELLES : SYMPTOMS;
  const correct = bank.find((item) => item.id === card.answer);
  const distractors = shuffle(bank.filter((item) => item.id !== card.answer), rng).slice(0, 3);
  return shuffle([correct, ...distractors], rng).map((item) => ({ id: item.id, label: item.name }));
}

export function shuffle(list, rng = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function exploreCatalog() {
  return [
    ...ALVOS.map((item) => ({ id: `alvo:${item.id}`, group: "Alvos" })),
    ...ORGANELLES.map((item) => ({ id: `org:${item.id}`, group: "Célula" })),
    ...SYMPTOMS.map((item) => ({ id: `sin:${item.id}`, group: "Sintomas" })),
    { id: "conclusao", group: "Conclusão" },
  ];
}

export function validate() {
  const errors = [];
  const ids = new Set();
  const alvoIds = new Set(ALVOS.map((item) => item.id));
  const orgIds = new Set(ORGANELLES.map((item) => item.id));
  const sinIds = new Set(SYMPTOMS.map((item) => item.id));

  for (const card of CARDS) {
    if (ids.has(card.id)) errors.push(`Carta repetida: ${card.id}`);
    ids.add(card.id);
    if (!card.prompt || !card.explain || !card.answer || !card.topic) errors.push(`Carta incompleta: ${card.id}`);
    if (card.kind === "alvo" && !alvoIds.has(card.answer)) errors.push(`Alvo inválido em ${card.id}`);
    if (card.kind === "organela" && !orgIds.has(card.answer)) errors.push(`Organela inválida em ${card.id}`);
    if (card.kind === "sintoma" && !sinIds.has(card.answer)) errors.push(`Sintoma inválido em ${card.id}`);
    if (card.kind === "ideia") {
      if (!card.choices?.some((choice) => choice.id === card.answer)) errors.push(`Escolha inválida em ${card.id}`);
      if ((card.choices || []).length < 2) errors.push(`Poucas escolhas em ${card.id}`);
    }
    const options = optionsFor(card, () => 0.42);
    if (!options.some((option) => option.id === card.answer)) errors.push(`Resposta fora das opções em ${card.id}`);
    if (new Set(options.map((option) => option.id)).size !== options.length) errors.push(`Opção repetida em ${card.id}`);
  }

  const counts = {
    estudante: cardsFor("cartas", "estudante").length,
    agronomo: cardsFor("cartas", "agronomo").length,
    especialista: cardsFor("cartas", "especialista").length,
    celula: cardsFor("celula").length,
    relampago: cardsFor("relampago").length,
  };
  if (counts.estudante < 8) errors.push("Poucas cartas de estudante");
  if (counts.agronomo < 10) errors.push("Poucas cartas de agrônomo");
  if (counts.especialista < 12) errors.push("Poucas cartas de especialista");
  if (counts.celula < 7) errors.push("Poucas cartas da célula");
  if (counts.relampago < 12) errors.push("Poucas cartas do relâmpago");

  const topics = new Set(cardsFor("cartas", "estudante").map((card) => card.topic));
  for (const alvo of ALVOS) {
    if (!topics.has(alvo.id)) errors.push(`Estudante sem o alvo ${alvo.id}`);
  }

  return { errors, counts, total: CARDS.length };
}
