import {
  ALVOS,
  CARDS,
  GROUP,
  ORGANELLES,
  SYMPTOMS,
  cardsFor,
  exploreCatalog,
  optionsFor,
  shuffle,
} from "./data.js";

const KEY = "herbicidas-grupo6-v1";
const HASH_VIEWS = ["inicio", "jogar", "estudo", "ranking", "cartaz"];
const MODE_LABEL = {
  cartas: "Cartas",
  celula: "Célula",
  relampago: "Relâmpago",
  revisao: "Revisão",
};
const DIFF_LABEL = {
  estudante: "Estudante",
  agronomo: "Agrônomo",
  especialista: "Especialista",
};
const ALVO_COLOR = {
  foto: "#1f8a43",
  elet: "#1d7a8a",
  amino: "#3d8fd4",
  lip: "#e0a325",
  carot: "#ef8d3a",
  div: "#7a5bd6",
  enz: "#c4537a",
};
const SPOTS = [
  ["50%", "16%"],
  ["80%", "30%"],
  ["84%", "62%"],
  ["64%", "86%"],
  ["36%", "86%"],
  ["16%", "62%"],
  ["20%", "30%"],
];

const state = {
  view: "inicio",
  openExplore: null,
  example: null,
  teaserId: "foto-acucar",
  face: 5,
  rankFilter: "todos",
  scrollDetail: false,
};

let round = null;
let tickId = 0;
let audioCtx = null;
const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function load() {
  const empty = { player: "", sound: false, scores: [], explored: {}, mistakes: [] };
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      player: typeof raw.player === "string" ? raw.player.slice(0, 18) : "",
      sound: !!raw.sound,
      scores: Array.isArray(raw.scores) ? raw.scores.slice(0, 40) : [],
      explored: raw.explored && typeof raw.explored === "object" ? raw.explored : {},
      mistakes: Array.isArray(raw.mistakes) ? raw.mistakes.slice(0, 40) : [],
    };
  } catch {
    return empty;
  }
}

function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* navegador sem armazenamento */ }
}

function patch(fn) {
  const data = load();
  fn(data);
  save(data);
  return data;
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[char]));
}

function playerName() {
  return load().player.trim().slice(0, 18) || "Anônimo";
}

function alvoById(id) { return ALVOS.find((item) => item.id === id); }
function organelleById(id) { return ORGANELLES.find((item) => item.id === id); }
function cardById(id) { return CARDS.find((item) => item.id === id); }

function announce(message) {
  const live = document.getElementById("live");
  if (live) live.textContent = message;
}

function beep(kind) {
  if (!load().sound) return;
  try {
    audioCtx = audioCtx || new AudioContext();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    osc.type = kind === "bad" ? "triangle" : "sine";
    const start = kind === "bad" ? 196 : kind === "tick" ? 520 : 523;
    osc.frequency.setValueAtTime(start, now);
    if (kind === "ok") osc.frequency.setValueAtTime(659, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch { /* áudio opcional */ }
}

function dieMarkup(face, spinning) {
  const dots = Array.from({ length: 9 }, () => "<i></i>").join("");
  return `<span class="die ${spinning ? "spin" : ""}" data-face="${face}" aria-hidden="true">${dots}</span>`;
}

function starsMarkup(count) {
  return `<p class="stars" aria-label="${count} de 3 estrelas">${"★".repeat(count)}${"☆".repeat(3 - count)}</p>`;
}

function heartsMarkup(lives, max) {
  const icons = Array.from({ length: max }, (_, index) => (
    `<span class="${index < lives ? "on" : ""}" aria-hidden="true">♥</span>`
  )).join("");
  return `<p class="hearts">${icons}<span class="sr">${lives} de ${max} vidas</span></p>`;
}

function formatWhen(iso) {
  try {
    return `${new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso))} · Brasília`;
  } catch {
    return "";
  }
}

function modeTitle(mode, difficulty) {
  if (mode === "cartas") return `Cartas · ${DIFF_LABEL[difficulty] || ""}`.trim();
  return MODE_LABEL[mode] || "Jogo";
}

function balanced(cards, size) {
  const shuffled = shuffle(cards);
  const picked = [];
  const seen = new Set();
  for (const card of shuffled) {
    if (seen.has(card.topic)) continue;
    seen.add(card.topic);
    picked.push(card);
    if (picked.length === size) return picked;
  }
  for (const card of shuffled) {
    if (picked.includes(card)) continue;
    picked.push(card);
    if (picked.length === size) break;
  }
  return picked;
}

function buildDeck(mode, difficulty, onlyIds) {
  const source = onlyIds
    ? CARDS.filter((card) => onlyIds.includes(card.id))
    : cardsFor(mode, difficulty);
  if (mode === "relampago") return shuffle(source).map(deal);
  const size = mode === "revisao" ? Math.min(10, source.length)
    : mode === "celula" ? Math.min(8, source.length)
    : difficulty === "agronomo" ? 10
    : difficulty === "especialista" ? 12
    : 8;
  return balanced(source, size).map(deal);
}

function deal(card) {
  return { ...card, options: optionsFor(card) };
}

function answerLabel(card) {
  return card.options.find((option) => option.id === card.answer)?.label || card.answer;
}

function livesFor(mode, difficulty) {
  if (mode === "relampago") return 0;
  if (mode === "cartas" && difficulty === "estudante") return 4;
  return 3;
}

function exploredCount() {
  const explored = load().explored;
  return exploreCatalog().filter((item) => explored[item.id]).length;
}

function stopTicks() {
  if (tickId) clearInterval(tickId);
  tickId = 0;
  if (round?.auto) clearTimeout(round.auto);
}

function current() {
  return round?.deck[round.index];
}

function setChrome() {
  const currentView = state.view === "partida" || state.view === "resultado" ? "jogar" : state.view;
  document.querySelectorAll("header [data-go]").forEach((button) => {
    button.classList.toggle("is-on", button.dataset.go === currentView);
  });
  const sound = document.getElementById("sound");
  const on = load().sound;
  sound.setAttribute("aria-pressed", on ? "true" : "false");
  sound.textContent = on ? "Som ligado" : "Som";
  const titles = {
    inicio: "Alvos dos herbicidas",
    jogar: "Jogar",
    partida: "Partida",
    resultado: "Resultado",
    estudo: "Estudo",
    ranking: "Ranking",
    cartaz: "Cartaz",
  };
  document.title = `${titles[state.view] || "Jogo"} · Grupo 6`;
}

function enter(view) {
  if (view !== "partida" && view !== "resultado") {
    stopTicks();
    round = null;
  }
  state.view = view;
  render();
  setChrome();
}

function navigate(view) {
  if (!HASH_VIEWS.includes(view)) {
    enter(view);
    return;
  }
  const next = `#${view}`;
  if (location.hash !== next) {
    location.hash = next;
    return;
  }
  enter(view);
}

function confirmLeave() {
  if (state.view === "partida" && round && !round.over) {
    return confirm("Sair agora abandona a rodada em andamento. Deseja sair?");
  }
  return true;
}

function startRound(mode, difficulty) {
  const mistakes = load().mistakes;
  if (mode === "revisao" && mistakes.length === 0) {
    announce("Ainda não há cartas para revisar.");
    return;
  }
  const deck = buildDeck(mode, difficulty, mode === "revisao" ? mistakes : null);
  if (!deck.length) {
    announce("Não há cartas para esta rodada.");
    return;
  }
  const lives = livesFor(mode, difficulty);
  round = {
    mode,
    difficulty: mode === "cartas" ? difficulty : null,
    deck,
    index: 0,
    correct: 0,
    wrong: 0,
    streak: 0,
    bestStreak: 0,
    usesLives: mode !== "relampago",
    lives,
    maxLives: lives,
    phase: "ask",
    picked: null,
    timedOut: false,
    log: [],
    over: false,
    lastGain: 0,
    deadline: mode === "relampago" ? Date.now() + 60000 : null,
    cardDeadline: mode === "cartas" && difficulty === "especialista" ? Date.now() + 20000 : null,
  };
  history.pushState({ play: 1 }, "", location.hash || "#jogar");
  enter("partida");
}

function onPick(id) {
  if (!round || round.over || round.phase !== "ask" || state.view !== "partida") return;
  const card = current();
  const ok = id === card.answer;
  round.phase = "feedback";
  round.picked = id;
  round.timedOut = id == null;
  round.lastGain = ok ? 1 : 0;
  if (ok) {
    round.correct += 1;
    round.streak += 1;
    round.bestStreak = Math.max(round.bestStreak, round.streak);
    removeMistake(card.id);
    beep("ok");
  } else {
    round.wrong += 1;
    round.streak = 0;
    if (round.usesLives) round.lives -= 1;
    addMistake(card.id);
    beep("bad");
  }
  round.log.push({
    id: card.id,
    ok,
    topic: card.topic,
    prompt: card.prompt,
    answer: answerLabel(card),
    explain: card.explain,
  });
  const lead = round.timedOut ? "O tempo da carta acabou." : ok ? "Certo." : "Ainda não.";
  announce(`${lead} A resposta é ${answerLabel(card)}. ${card.explain}`);
  render();
  if (round.mode === "relampago" && !round.over) {
    round.auto = setTimeout(() => continueRound(), 1200);
  }
}

function continueRound() {
  if (!round || round.over || state.view !== "partida") return;
  if (round.auto) clearTimeout(round.auto);
  if (round.usesLives && round.lives <= 0) {
    finishRound();
    return;
  }
  if (round.mode !== "relampago" && round.index >= round.deck.length - 1) {
    finishRound();
    return;
  }
  if (round.mode === "relampago" && Date.now() >= round.deadline) {
    finishRound();
    return;
  }
  round.index += 1;
  if (round.mode === "relampago" && round.index >= round.deck.length) {
    const previous = round.deck[round.deck.length - 1]?.id;
    round.deck = buildDeck("relampago");
    if (round.deck[0]?.id === previous && round.deck.length > 1) {
      [round.deck[0], round.deck[1]] = [round.deck[1], round.deck[0]];
    }
    round.index = 0;
  }
  round.phase = "ask";
  round.picked = null;
  round.timedOut = false;
  round.lastGain = 0;
  if (round.difficulty === "especialista") round.cardDeadline = Date.now() + 20000;
  render();
}

function starsFor(entryRound) {
  if (entryRound.mode === "relampago") {
    if (entryRound.correct >= 12) return 3;
    if (entryRound.correct >= 8) return 2;
    return entryRound.correct >= 1 ? 1 : 0;
  }
  const total = entryRound.correct + entryRound.wrong;
  const accuracy = total ? entryRound.correct / total : 0;
  const finished = entryRound.usesLives && entryRound.lives > 0 && entryRound.index >= entryRound.deck.length - 1;
  if (entryRound.correct === 0) return 0;
  if (finished && accuracy >= 0.85) return 3;
  if (finished || accuracy >= 0.6) return 2;
  return 1;
}

function finishRound() {
  if (!round || round.over) return;
  round.over = true;
  stopTicks();
  const total = round.correct + round.wrong;
  const accuracy = total ? round.correct / total : 0;
  const stars = starsFor(round);
  const entry = {
    name: playerName(),
    points: round.correct,
    stars,
    accuracy,
    bestStreak: round.bestStreak,
    mode: round.mode,
    difficulty: round.difficulty,
    at: new Date().toISOString(),
  };
  if (total > 0) {
    patch((data) => {
      data.scores = [entry, ...data.scores].slice(0, 40);
    });
  }
  round.result = entry;
  enter("resultado");
}

function addMistake(id) {
  patch((data) => {
    data.mistakes = [id, ...data.mistakes.filter((item) => item !== id)].slice(0, 40);
  });
}

function removeMistake(id) {
  patch((data) => {
    data.mistakes = data.mistakes.filter((item) => item !== id);
  });
}

function timerFraction() {
  if (!round) return 1;
  if (round.mode === "relampago" && round.deadline) {
    return Math.max(0, (round.deadline - Date.now()) / 60000);
  }
  if (round.cardDeadline && round.phase === "ask") {
    return Math.max(0, (round.cardDeadline - Date.now()) / 20000);
  }
  return 1;
}

function startTicks() {
  stopTicks();
  if (state.view !== "partida" || !round || round.over) return;
  if (round.mode !== "relampago" && !(round.difficulty === "especialista" && round.phase === "ask")) return;
  tickId = setInterval(() => {
    if (!round || round.over) return;
    if (round.mode === "relampago" && Date.now() >= round.deadline) {
      finishRound();
      return;
    }
    if (round.phase === "ask" && round.cardDeadline && Date.now() >= round.cardDeadline) {
      onPick(null);
      return;
    }
    const bar = document.getElementById("timebar");
    const label = document.getElementById("timeleft");
    const fraction = timerFraction();
    if (bar) bar.style.transform = `scaleX(${fraction})`;
    if (label && round.mode === "relampago") label.textContent = `${Math.ceil((round.deadline - Date.now()) / 1000)} s`;
    if (label && round.cardDeadline && round.phase === "ask") {
      label.textContent = `${Math.max(0, Math.ceil((round.cardDeadline - Date.now()) / 1000))} s nesta carta`;
    }
  }, 200);
}

function openExplore(id) {
  state.openExplore = id;
  state.scrollDetail = true;
  patch((data) => { data.explored[id] = true; });
  if (state.view !== "estudo") navigate("estudo");
  else render();
}

function topicKey(topic) {
  if (ALVOS.some((item) => item.id === topic)) return `alvo:${topic}`;
  if (ORGANELLES.some((item) => item.id === topic)) return `org:${topic}`;
  if (topic === "conclusao") return "conclusao";
  return null;
}

function render() {
  const main = document.getElementById("main");
  const views = {
    inicio: renderHome,
    jogar: renderPlaySetup,
    partida: renderMatch,
    resultado: renderResult,
    estudo: renderStudy,
    ranking: renderRanking,
    cartaz: renderPoster,
  };
  main.innerHTML = (views[state.view] || renderHome)();
  afterRender();
}

function afterRender() {
  if (state.view === "partida") {
    startTicks();
    if (round?.phase === "ask" && current()) {
      announce(`Carta ${round.index + 1}. ${current().prompt}`);
    } else if (round?.phase === "feedback") {
      document.getElementById("feedback-title")?.focus();
    }
    return;
  }
  if (state.view === "estudo" && state.scrollDetail) {
    state.scrollDetail = false;
    document.getElementById("detalhe")?.scrollIntoView({ block: "nearest" });
    return;
  }
  if (state.lastView !== state.view) {
    document.getElementById("main")?.focus({ preventScroll: true });
  }
  state.lastView = state.view;
}

function renderHome() {
  const teaser = cardById(state.teaserId) || cardById("foto-acucar");
  const teaserAnswer = alvoById(teaser.answer)?.name || "";
  const total = exploreCatalog().length;
  const seen = exploredCount();
  const examples = [
    ["amino-produz", "blue"],
    ["div-novas", "orange"],
    ["carot-pigmento", "purple"],
  ];
  return `
    <section class="hero">
      <div>
        <p class="kicker">${esc(GROUP.team)} · Jogo educativo</p>
        <h1>${esc(GROUP.title)}</h1>
        <p class="lead">Os herbicidas podem bloquear processos essenciais para o desenvolvimento das plantas. Sorteie uma carta, descubra qual processo foi afetado e ganhe um ponto.</p>
        <div class="hero-actions">
          <button type="button" class="btn primary" data-go="jogar">Começar a jogar</button>
          <button type="button" class="btn" data-go="estudo">Estudar o mapa</button>
        </div>
        <ol class="steps">
          <li><b>1</b><span>Sorteie uma carta com uma situação.</span></li>
          <li><b>2</b><span>Descubra qual processo foi afetado.</span></li>
          <li><b>3</b><span>Acerte e ganhe um ponto.</span></li>
        </ol>
        <p class="by">${esc(GROUP.members.join(" · "))}</p>
      </div>
      <div class="stack">
        <article class="qcard">
          <header>
            <p class="kicker">Exemplo do cartaz</p>
            <button type="button" class="die-btn" data-roll aria-label="Sortear outro exemplo do cartaz">${dieMarkup(state.face, true)}</button>
          </header>
          <p class="ask">${esc(teaser.prompt)}</p>
          <div class="answer-band"><span>Resposta</span>${esc(teaserAnswer)}</div>
        </article>
      </div>
    </section>
    <section class="panel">
      <h2>Exemplos de cartões</h2>
      <p>Três cartas do cartaz. Toque para ler por que a resposta fecha com o alvo.</p>
      <div class="examples">
        ${examples.map(([id, color]) => {
          const card = cardById(id);
          const answer = alvoById(card.answer)?.name || "";
          return `<button type="button" class="ex ${color} ${state.example === id ? "is-on" : ""}" data-example="${esc(id)}" aria-pressed="${state.example === id ? "true" : "false"}">
            <span class="askline">${esc(card.prompt)}</span>
            <span class="resp">Resp: ${esc(answer)}</span>
          </button>`;
        }).join("")}
      </div>
      ${state.example ? `<p class="explain">${esc(cardById(state.example).explain)}</p>` : ""}
    </section>
    <section class="panel">
      <h2>Três jeitos de jogar</h2>
      <div class="tiles">
        <button type="button" class="tile" data-go="jogar"><strong>Cartas</strong><span class="muted">Situações da planta. Um ponto por acerto, com vidas e três níveis.</span></button>
        <button type="button" class="tile" data-start="celula"><strong>Célula</strong><span class="muted">A maquete vegetal. Toque na estrutura em que o processo acontece.</span></button>
        <button type="button" class="tile" data-start="relampago"><strong>Relâmpago</strong><span class="muted">60 segundos para somar o máximo de pontos.</span></button>
      </div>
    </section>
    <section class="quote-band">
      <p>Os herbicidas podem prejudicar diferentes processos bioquímicos das plantas. Conhecer seus alvos ajuda a aplicar de forma correta, evitando danos às culturas e ao meio ambiente.</p>
      <p class="motto">${esc(GROUP.motto)}</p>
      <div class="meter" role="meter" aria-valuenow="${seen}" aria-valuemin="0" aria-valuemax="${total}" aria-label="Partes do cartaz estudadas"><span style="width:${total ? (seen / total) * 100 : 0}%"></span></div>
      <p>${seen} de ${total} partes do cartaz estudadas.</p>
      <button type="button" class="btn" data-go="estudo">Continuar o estudo</button>
    </section>`;
}

function renderPlaySetup() {
  const mistakes = load().mistakes.length;
  return `
    <p class="kicker">3. Jogo educativo</p>
    <h1>Descubra onde o herbicida atua</h1>
    <p>O nome do ranking fica no topo da página e só existe neste navegador. Cada acerto vale um ponto.</p>
    <ol class="steps">
      <li><b>1</b><span>Sorteie uma carta com uma situação.</span></li>
      <li><b>2</b><span>Descubra qual processo foi afetado.</span></li>
      <li><b>3</b><span>Acerte e ganhe um ponto.</span></li>
    </ol>
    <div class="tiles">
      <article class="tile"><strong>Estudante</strong><p>8 cartas diretas do cartaz e 4 vidas. Os sete alvos aparecem na rodada.</p><button type="button" class="btn primary" data-start="cartas" data-difficulty="estudante">Jogar estudante</button></article>
      <article class="tile"><strong>Agrônomo</strong><p>10 cartas com situações, sintomas e a conclusão. 3 vidas.</p><button type="button" class="btn primary" data-start="cartas" data-difficulty="agronomo">Jogar agrônomo</button></article>
      <article class="tile"><strong>Especialista</strong><p>12 cartas, inclusive as frases exatas da tabela. 3 vidas e 20 segundos por carta.</p><button type="button" class="btn primary" data-start="cartas" data-difficulty="especialista">Jogar especialista</button></article>
      <article class="tile"><strong>Célula</strong><p>8 perguntas na maquete. Toque na estrutura ou escolha o nome. 3 vidas.</p><button type="button" class="btn primary" data-start="celula">Abrir a maquete</button></article>
      <article class="tile"><strong>Relâmpago</strong><p>60 segundos, sem vidas. Três estrelas a partir de 12 acertos.</p><button type="button" class="btn primary" data-start="relampago">Começar o tempo</button></article>
      <article class="tile"><strong>Revisão</strong><p>${mistakes ? `${mistakes} carta(s) que ainda escaparam.` : "Quando uma carta escapar, ela fica guardada aqui."}</p><button type="button" class="btn primary" data-start="revisao" ${mistakes ? "" : "disabled"}>Revisar erros</button></article>
    </div>
    <p class="note">Três estrelas nas cartas e na célula: termine a rodada com pelo menos 85% de acertos. O dado no início só apresenta o jogo; a rodada já sorteia as cartas.</p>`;
}

function renderMatch() {
  if (!round) return renderPlaySetup();
  const card = current();
  const showTimer = round.mode === "relampago" || (round.difficulty === "especialista" && round.phase === "ask");
  const fraction = timerFraction();
  const timeText = round.mode === "relampago" && round.deadline
    ? `${Math.max(0, Math.ceil((round.deadline - Date.now()) / 1000))} s`
    : round.cardDeadline && round.phase === "ask"
      ? `${Math.max(0, Math.ceil((round.cardDeadline - Date.now()) / 1000))} s nesta carta`
      : "";
  const choiceClass = (option) => {
    if (round.phase !== "feedback") return "";
    if (option.id === card.answer) return "correct";
    if (option.id === round.picked) return "wrong";
    return "dim";
  };
  const endLabel = (round.usesLives && round.lives <= 0) || (round.mode !== "relampago" && round.index >= round.deck.length - 1)
    ? "Ver resultado"
    : "Próxima carta";
  const lead = round.timedOut ? "O tempo da carta acabou." : round.lastGain ? "Ponto." : "Ainda não.";
  return `
    <section class="panel">
      <div class="hud">
        <div>
          <p class="kicker">${esc(modeTitle(round.mode, round.difficulty))}</p>
          <p class="score">${round.correct} ${round.correct === 1 ? "ponto" : "pontos"} ${round.phase === "feedback" && round.lastGain ? `<span class="pop">+1</span>` : ""}</p>
        </div>
        ${dieMarkup(((round.index % 6) + 1), round.phase === "ask" && motionOk)}
        <div>
          ${round.usesLives ? heartsMarkup(round.lives, round.maxLives) : `<p class="hint">Sem vidas · sequência ${round.streak}</p>`}
          <p class="hint">${round.mode === "relampago" ? `Carta ${round.index + 1}` : `Carta ${round.index + 1} de ${round.deck.length}`} · sequência ${round.streak}</p>
        </div>
      </div>
      ${showTimer ? `<div class="timer" role="timer" aria-label="${esc(timeText)}"><span id="timeleft">${esc(timeText)}</span><div class="track"><b id="timebar" style="transform:scaleX(${fraction})"></b></div></div>` : ""}
      ${round.mode === "celula" ? `<div class="cell-wrap">${cellMarkup({ phase: round.phase, answer: card.answer, picked: round.picked })}</div><p class="hint">A borda bege é a parede. A faixa verde por dentro é a membrana. Dá para tocar na estrutura ou usar os botões.</p>` : ""}
      <h1 class="ask" id="prompt" tabindex="-1">${esc(card.prompt)}</h1>
      <div class="choices">
        ${card.options.map((option, index) => `
          <button type="button" class="choice ${choiceClass(option)}" data-choice="${esc(option.id)}" ${round.phase === "feedback" ? "disabled" : ""}>
            <span class="n">${index + 1}</span><span>${esc(option.label)}</span>
          </button>`).join("")}
      </div>
      ${round.phase === "feedback" ? `
        <div class="explain">
          <h2 id="feedback-title" tabindex="-1">${esc(lead)} Resposta: ${esc(answerLabel(card))}</h2>
          <p>${esc(card.explain)}</p>
          ${round.mode === "relampago" ? `<p class="hint">A próxima carta entra sozinha.</p>` : `<button type="button" class="btn primary" data-next>${endLabel}</button>`}
        </div>` : `<p class="hint">Teclas 1 a 4 escolhem a resposta. Enter segue depois da explicação. Jogando como ${esc(playerName())}.</p>`}
    </section>`;
}

function renderResult() {
  if (!round?.result) return renderPlaySetup();
  const { result } = round;
  const wrong = round.log.filter((item) => !item.ok);
  const rightTopics = [...new Set(round.log.filter((item) => item.ok).map((item) => item.topic))];
  const finished = round.mode === "relampago"
    ? "O tempo fechou a rodada."
    : result.stars === 3
      ? "Rodada completa. Você ligou as situações aos alvos do cartaz."
      : round.usesLives && round.lives <= 0
        ? "As vidas acabaram antes do fim do baralho."
        : "Rodada encerrada.";
  const motto = result.stars === 3 ? `<p class="motto">${esc(GROUP.motto)}</p>` : "";
  return `
    ${result.stars === 3 && motionOk ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>` : ""}
    <section class="panel">
      <p class="kicker">${esc(modeTitle(round.mode, round.difficulty))} · ${esc(result.name)}</p>
      <h1>${finished}</h1>
      ${starsMarkup(result.stars)}
      <p class="score">${result.points} ${result.points === 1 ? "ponto" : "pontos"}</p>
      <p>${round.correct} acerto(s), ${round.wrong} erro(s), ${Math.round(result.accuracy * 100)}% de precisão, sequência máxima de ${round.bestStreak}.</p>
      ${motto}
      <div class="row no-print">
        <button type="button" class="btn primary" data-again>Jogar de novo</button>
        <button type="button" class="btn" data-go="jogar">Trocar de modo</button>
        <button type="button" class="btn" data-go="ranking">Ver ranking</button>
      </div>
    </section>
    ${wrong.length ? `<section class="panel"><h2>Vale revisar</h2>${wrong.map((item) => `
      <article class="explain">
        <p><strong>${esc(item.prompt)}</strong></p>
        <p>Resposta: ${esc(item.answer)}</p>
        <p>${esc(item.explain)}</p>
        ${topicKey(item.topic) ? `<button type="button" class="btn" data-explore="${esc(topicKey(item.topic))}">Abrir no estudo</button>` : ""}
      </article>`).join("")}</section>` : `<section class="panel"><h2>Nada ficou de fora</h2><p>Todas as cartas desta rodada fecharam com o cartaz.</p></section>`}
    ${rightTopics.length ? `<p class="note">Temas que renderam ponto: ${esc(rightTopics.map(topicLabel).join(", "))}.</p>` : ""}`;
}

function topicLabel(topic) {
  return alvoById(topic)?.name || organelleById(topic)?.name || (topic === "conclusao" ? "Conclusão do cartaz" : topic);
}

function detailMarkup() {
  const id = state.openExplore;
  if (!id) {
    return `<div class="detail panel" id="detalhe"><h3>Caderno do cartaz</h3><p>Escolha um alvo no mapa, uma estrutura na célula, uma linha da tabela ou um sintoma. O texto abre aqui.</p></div>`;
  }
  if (id === "conclusao") {
    return `<div class="detail panel" id="detalhe"><p class="kicker">6. Conclusão</p><h3>Uso consciente</h3><p>Os herbicidas podem prejudicar diferentes processos bioquímicos das plantas. Conhecer seus alvos ajuda a aplicar de forma correta, evitando danos às culturas e ao meio ambiente.</p><p><strong>${esc(GROUP.motto)}</strong></p><p class="note">Este jogo explica os alvos. A aplicação real segue a lei, o rótulo e um responsável técnico.</p></div>`;
  }
  if (id.startsWith("alvo:")) {
    const alvo = alvoById(id.slice(5));
    if (!alvo) return `<div class="detail panel" id="detalhe"><h3>Caderno do cartaz</h3><p>Escolha um item do mapa.</p></div>`;
    const where = organelleById(alvo.organelle);
    return `<div class="detail panel" id="detalhe"><p class="kicker">Alvo bioquímico</p><h3>${esc(alvo.name)}</h3><p><strong>Impacto do herbicida:</strong> ${esc(alvo.impact)}</p><p>${esc(alvo.blurb)}</p><p><strong>Onde atua na maquete:</strong> ${esc(where.name)} — ${esc(where.role)}.</p><p><strong>Como reconhecer:</strong> ${esc(alvo.symptom)}</p></div>`;
  }
  if (id.startsWith("org:")) {
    const organelle = organelleById(id.slice(4));
    if (!organelle) return `<div class="detail panel" id="detalhe"><h3>Caderno do cartaz</h3><p>Escolha uma estrutura da maquete.</p></div>`;
    const related = ALVOS.filter((alvo) => alvo.organelle === organelle.id);
    return `<div class="detail panel" id="detalhe"><p class="kicker">2. Maquete da célula vegetal</p><h3>${esc(organelle.name)}</h3><p><strong>${esc(organelle.role)}</strong></p><p>${esc(organelle.detail)}</p>${related.length ? `<p>Alvos ligados a esta estrutura: ${esc(related.map((alvo) => alvo.name).join(", "))}.</p>` : `<p>Esta estrutura explica a célula e não é um dos sete alvos do mapa.</p>`}</div>`;
  }
  if (id.startsWith("sin:")) {
    const symptom = SYMPTOMS.find((item) => item.id === id.slice(4));
    if (!symptom) return `<div class="detail panel" id="detalhe"><h3>Caderno do cartaz</h3><p>Escolha um sintoma.</p></div>`;
    return `<div class="detail panel" id="detalhe"><p class="kicker">4. Como os herbicidas agem</p><h3>${esc(symptom.name)}</h3><p>${esc(symptom.detail)}</p></div>`;
  }
  return `<div class="detail panel" id="detalhe"></div>`;
}

function cellMarkup(active) {
  const mark = (id) => {
    if (!active || active.phase !== "feedback") return "";
    if (id === active.answer) return "is-right";
    if (id === active.picked) return "is-bad";
    return "";
  };
  const label = (x, y, text, light = false) => (
    `<text class="clabel ${light ? "light" : ""}" x="${x}" y="${y}" text-anchor="middle">${esc(text)}</text>`
  );
  return `<svg class="cell" viewBox="0 0 760 540" role="img" aria-label="Maquete da célula vegetal">
    <g data-pick="parede" class="${mark("parede")}"><rect class="shape wall" x="16" y="14" width="728" height="512" rx="88"/></g>
    <g data-pick="membrana" class="${mark("membrana")}"><rect class="shape membrane" x="46" y="44" width="668" height="452" rx="72"/></g>
    <g data-pick="citoplasma" class="${mark("citoplasma")}"><rect class="shape cyto" x="70" y="68" width="620" height="404" rx="58"/></g>
    <g data-pick="vacuolo" class="${mark("vacuolo")}"><ellipse class="shape vacuole" cx="330" cy="310" rx="170" ry="124"/>${label(330, 316, "Vacúolo")}</g>
    <g data-pick="cloroplasto" class="${mark("cloroplasto")}">
      <ellipse class="shape chloro" cx="168" cy="148" rx="64" ry="32" transform="rotate(-28 168 148)"/>
      <path class="lamella" d="M132 156c24-14 48-14 74 0"/>
      <ellipse class="shape chloro" cx="126" cy="236" rx="48" ry="26" transform="rotate(16 126 236)"/>
      <ellipse class="shape chloro" cx="500" cy="430" rx="72" ry="34" transform="rotate(-14 500 430)"/>
      ${label(168, 172, "Cloroplasto", true)}
    </g>
    <g data-pick="mitocondria" class="${mark("mitocondria")}">
      <ellipse class="shape mito" cx="600" cy="250" rx="52" ry="28" transform="rotate(24 600 250)"/>
      <path class="lamella" d="M566 246c22 10 46 10 68 0"/>
      <ellipse class="shape mito" cx="150" cy="400" rx="50" ry="26" transform="rotate(-18 150 400)"/>
      ${label(600, 300, "Mitocôndria")}
    </g>
    <g data-pick="nucleo" class="${mark("nucleo")}">
      <circle class="shape nucleus" cx="545" cy="132" r="64"/>
      <circle class="nucleolus" cx="566" cy="120" r="16"/>
      ${label(545, 136, "Núcleo", true)}
    </g>
    ${label(380, 34, "Parede celular")}
    ${label(200, 492, "Membrana")}
    ${label(455, 168, "Citoplasma")}
  </svg>`;
}

function renderStudy() {
  const total = exploreCatalog().length;
  const seen = exploredCount();
  const explored = load().explored;
  return `
    <p class="kicker">Caderno do Grupo 6</p>
    <h1>Estudar o cartaz</h1>
    <p>Os herbicidas podem bloquear processos essenciais para o desenvolvimento das plantas. Percorra o mapa, a célula, os sintomas e a tabela.</p>
    <div class="meter" role="meter" aria-valuenow="${seen}" aria-valuemin="0" aria-valuemax="${total}" aria-label="Partes do cartaz estudadas"><span style="width:${(seen / total) * 100}%"></span></div>
    <p class="hint">${seen} de ${total} partes estudadas.</p>
    <div class="row no-print">
      <button type="button" class="btn" data-print>Imprimir o estudo</button>
      <button type="button" class="btn" data-go="jogar">Ir para o jogo</button>
    </div>
    <div class="study-grid">
      <section>
        <h2>1. Mapa dos alvos bioquímicos</h2>
        <div class="orbit">
          <div class="hub"><strong>Alvos dos herbicidas</strong><small>Sete vias do cartaz</small></div>
          ${ALVOS.map((alvo, index) => `
            <button type="button" class="node ${state.openExplore === `alvo:${alvo.id}` ? "is-open" : ""}" data-explore="alvo:${esc(alvo.id)}" style="left:${SPOTS[index][0]};top:${SPOTS[index][1]}">
              ${explored[`alvo:${alvo.id}`] ? `<span class="seen">lido</span>` : ""}
              <span class="dot" style="background:${ALVO_COLOR[alvo.id]}"></span>
              <strong>${esc(alvo.name)}</strong>
              <small>${esc(alvo.impact)}</small>
            </button>`).join("")}
        </div>
      </section>
      ${detailMarkup()}
    </div>
    <section class="panel">
      <h2>2. Maquete da célula vegetal</h2>
      <p>A maquete mostra os principais componentes da célula vegetal e onde os herbicidas atuam.</p>
      <div class="cell-wrap">${cellMarkup(null)}</div>
      <div class="legend">
        ${ORGANELLES.map((item) => `<button type="button" class="textish" data-explore="org:${esc(item.id)}"><span class="swatch" style="background:${item.id === "cloroplasto" ? "#2f9a49" : item.id === "nucleo" ? "#8d62c4" : item.id === "vacuolo" ? "#8fd0ea" : item.id === "mitocondria" ? "#ef8d3a" : item.id === "parede" ? "#e4b56a" : item.id === "membrana" ? "#7dcea0" : "#d7efc8"}"></span>${esc(item.name)} · ${esc(item.role)}</button>`).join("")}
      </div>
    </section>
    <section class="panel">
      <h2>4. Como os herbicidas agem</h2>
      <p>Eles bloqueiam vias metabólicas, impedindo funções essenciais da planta.</p>
      <div class="symptom-grid">
        ${SYMPTOMS.map((item) => `<button type="button" class="sym ${state.openExplore === `sin:${item.id}` ? "is-open" : ""}" data-explore="sin:${esc(item.id)}"><span class="askline">${esc(item.name)}</span><span class="resp" style="background:${item.id === "morte" ? "#6b4a32" : "var(--green-800)"}">${explored[`sin:${item.id}`] ? "Lido" : "Abrir"}</span></button>`).join("")}
      </div>
    </section>
    <section class="panel">
      <h2>5. Principais funções e impactos</h2>
      <table>
        <caption class="sr">Processo bioquímico e impacto do herbicida</caption>
        <thead><tr><th>Processo bioquímico</th><th>Impacto do herbicida</th></tr></thead>
        <tbody>
          ${ALVOS.map((alvo) => `<tr class="${state.openExplore === `alvo:${alvo.id}` ? "is-open" : ""}"><td><button type="button" class="textish" data-explore="alvo:${esc(alvo.id)}">${esc(alvo.name)}</button></td><td>${esc(alvo.impact)}</td></tr>`).join("")}
        </tbody>
      </table>
    </section>
    <section class="quote-band">
      <p class="kicker" style="color:#d9f5cf">6. Conclusão</p>
      <p>Os herbicidas podem prejudicar diferentes processos bioquímicos das plantas. Conhecer seus alvos ajuda a aplicar de forma correta, evitando danos às culturas e ao meio ambiente.</p>
      <p class="motto">${esc(GROUP.motto)}</p>
      <button type="button" class="btn" data-explore="conclusao">${explored.conclusao ? "Conclusão marcada" : "Marcar a conclusão como estudada"}</button>
    </section>`;
}

function renderRanking() {
  const filters = [["todos", "Todos"], ["cartas", "Cartas"], ["celula", "Célula"], ["relampago", "Relâmpago"], ["revisao", "Revisão"]];
  const rows = load().scores
    .filter((row) => state.rankFilter === "todos" || row.mode === state.rankFilter)
    .slice()
    .sort((a, b) => b.points - a.points || b.stars - a.stars || b.bestStreak - a.bestStreak || String(b.at).localeCompare(String(a.at)))
    .slice(0, 10);
  return `
    <p class="kicker">Só neste navegador</p>
    <h1>Ranking</h1>
    <p>Os pontos são os acertos. Nada é enviado para um servidor. O horário aparece em Brasília.</p>
    <div class="filters" role="group" aria-label="Filtrar ranking">
      ${filters.map(([id, label]) => `<button type="button" class="btn" data-filter="${id}" aria-pressed="${state.rankFilter === id ? "true" : "false"}">${label}</button>`).join("")}
    </div>
    ${rows.length ? `<ol class="rank-list">${rows.map((row, index) => `
      <li>
        <strong>${index + 1}</strong>
        <span><strong>${esc(row.name || "Anônimo")}</strong><br><span class="note">${esc(modeTitle(row.mode, row.difficulty))} · ${Math.round((row.accuracy || 0) * 100)}% · sequência ${row.bestStreak || 0}<br>${esc(formatWhen(row.at))}</span></span>
        <span><b>${row.points} pts</b><br>${"★".repeat(row.stars || 0)}${"☆".repeat(3 - (row.stars || 0))}</span>
      </li>`).join("")}</ol>` : `<section class="panel"><p>Ainda não há rodadas neste filtro. Jogue uma carta e o resultado aparece aqui.</p></section>`}
    <p><button type="button" class="btn" data-clear-rank>Apagar ranking</button></p>`;
}

function renderPoster() {
  return `
    <p class="kicker">${esc(GROUP.team)}</p>
    <h1>Cartaz original</h1>
    <p>O jogo, o mapa e a maquete foram montados em cima deste cartaz de ${esc(GROUP.members.join(", "))}.</p>
    <figure class="poster-fig">
      <img src="img/poster-grupo6.jpg" width="1280" height="853" alt="Cartaz do Grupo 6, Herbicidas: quando o alvo é uma via metabólica. Mostra o mapa dos sete alvos, a maquete da célula vegetal, as regras do jogo educativo, os sintomas, a tabela de impactos e a conclusão de uso consciente.">
      <figcaption class="note">${esc(GROUP.members.join(" · "))}. ${esc(GROUP.motto)}</figcaption>
    </figure>
    <div class="row">
      <button type="button" class="btn primary" data-go="estudo">Estudar em texto</button>
      <button type="button" class="btn" data-go="jogar">Jogar</button>
    </div>`;
}

function onClick(event) {
  if (event.target.closest("#sound")) {
    const data = load();
    data.sound = !data.sound;
    save(data);
    setChrome();
    if (data.sound) beep("tick");
    return;
  }
  const print = event.target.closest("[data-print]");
  if (print) { window.print(); return; }
  const pick = event.target.closest("[data-pick]");
  if (pick && state.view === "partida" && round?.mode === "celula") {
    onPick(pick.dataset.pick);
    return;
  }
  if (pick && state.view === "estudo") {
    openExplore(`org:${pick.dataset.pick}`);
    return;
  }
  const explore = event.target.closest("[data-explore]");
  if (explore) { openExplore(explore.dataset.explore); return; }
  const example = event.target.closest("[data-example]");
  if (example) {
    state.example = state.example === example.dataset.example ? null : example.dataset.example;
    render();
    return;
  }
  if (event.target.closest("[data-roll]")) {
    const pool = cardsFor("cartas", "estudante");
    const next = pool[Math.floor(Math.random() * pool.length)];
    state.teaserId = next.id;
    state.face = 1 + Math.floor(Math.random() * 6);
    beep("tick");
    render();
    return;
  }
  const start = event.target.closest("[data-start]");
  if (start && !start.disabled) {
    startRound(start.dataset.start, start.dataset.difficulty || null);
    return;
  }
  const choice = event.target.closest("[data-choice]");
  if (choice && !choice.disabled) { onPick(choice.dataset.choice); return; }
  if (event.target.closest("[data-next]")) { continueRound(); return; }
  if (event.target.closest("[data-again]") && round) {
    startRound(round.mode, round.difficulty);
    return;
  }
  if (event.target.closest("[data-clear-rank]")) {
    if (confirm("Apagar o ranking salvo neste navegador?")) {
      patch((data) => { data.scores = []; });
      render();
    }
    return;
  }
  const filter = event.target.closest("[data-filter]");
  if (filter) { state.rankFilter = filter.dataset.filter; render(); return; }
  const go = event.target.closest("[data-go]");
  if (go) {
    if (!confirmLeave()) return;
    navigate(go.dataset.go);
  }
}

function onInput(event) {
  if (event.target.id !== "player") return;
  patch((data) => { data.player = event.target.value.slice(0, 18); });
}

function onKey(event) {
  if (event.target.closest("input, textarea")) return;
  if (!round || state.view !== "partida" || round.over) return;
  if (round.phase === "ask" && /^[1-4]$/.test(event.key)) {
    const option = current().options[Number(event.key) - 1];
    if (!option) return;
    event.preventDefault();
    onPick(option.id);
  }
  if (round.phase === "feedback" && event.key === "Enter" && event.target.tagName !== "BUTTON" && round.mode !== "relampago") {
    event.preventDefault();
    continueRound();
  }
}

function init() {
  const input = document.getElementById("player");
  input.value = load().player;
  document.body.addEventListener("click", onClick);
  document.body.addEventListener("input", onInput);
  document.addEventListener("keydown", onKey);
  window.addEventListener("hashchange", () => {
    const view = location.hash.replace(/^#/, "") || "inicio";
    if (HASH_VIEWS.includes(view)) enter(view);
  });
  window.addEventListener("popstate", () => {
    if (state.view === "partida" || state.view === "resultado") {
      const view = location.hash.replace(/^#/, "") || "inicio";
      enter(HASH_VIEWS.includes(view) ? view : "inicio");
    }
  });
  const initial = location.hash.replace(/^#/, "") || "inicio";
  enter(HASH_VIEWS.includes(initial) ? initial : "inicio");
}

init();
