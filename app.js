document.documentElement.classList.add("js");

const ENDPOINT = "https://ulkqedfxgogayealzqpv.supabase.co/functions/v1/ask-cv";
const isGerman = document.documentElement.lang === "de";
const isSpanish = document.documentElement.lang.startsWith("es");
const SUGGESTIONS = isSpanish ? [
  {label: "Implantación de IA", question: "¿Qué hizo Marco para que los equipos de atención al cliente pudieran gestionar sus propios chatbots?"},
  {label: "Gestión de cuentas", question: "¿Qué cartera gestionaba Marco en Ryte y cómo consiguió que un cliente ampliara su contrato?"},
  {label: "Desarrollo de ManeMap", question: "¿Qué partes de ManeMap desarrolló Marco y en cuáles contó con un equipo externo o con herramientas de IA?"},
  {label: "Adopción del producto", question: "¿Cómo utilizaba Marco los datos de uso para ayudar a sus clientes?"},
  {label: "Integraciones", question: "¿Cómo coordinó Marco las integraciones con los clientes y el equipo técnico de e-bot7?"},
  {label: "Encaje profesional", question: "Según su trayectoria, ¿en qué puestos encajaría Marco?"}
] : isGerman ? [
  {label: "KI-Einführung", question: "Was hat Marco bei der Einführung von KI-Lösungen für Kunden konkret übernommen?"},
  {label: "Kundenverantwortung", question: "Welche Kundenverantwortung hatte Marco bei Ryte und was hat er dort erreicht?"},
  {label: "Eigene Entwicklung", question: "Was hat Marco bei ManeMap selbst entwickelt und wo kamen ein externes Team oder KI-Tools zum Einsatz?"},
  {label: "Nutzung im Alltag", question: "Wie hat Marco Unternehmen dabei geholfen, KI-Lösungen im Alltag zu nutzen?"},
  {label: "Projektumsetzung", question: "Wie hat Marco Kundenanforderungen, Schnittstellen und den Start mit technischen Teams abgestimmt?"},
  {label: "Passende Rollen", question: "Welche Rollen passen zu Marcos Erfahrung laut Lebenslauf?"}
] : [
  {label: "AI implementation", question: "What experience supports Marco’s fit for customer-facing AI implementation roles?"},
  {label: "Customer ownership", question: "What customer responsibilities and outcomes did Marco own at Ryte?"},
  {label: "Hands-on experience", question: "What did Marco personally develop at ManeMap, and where did external developers and AI tools contribute?"},
  {label: "Enterprise adoption", question: "How has Marco helped enterprise teams adopt AI products and improve customer outcomes?"},
  {label: "Project delivery", question: "How has Marco coordinated integrations, customer requirements and go-live with technical teams?"},
  {label: "Role fit", question: "Which roles best match Marco's experience, based on his CV?"}
];
const COPY = isSpanish ? {
  rate_limited: "Se ha alcanzado el límite de hoy. Vuelve mañana o escribe directamente a Marco.",
  refused: "Prueba a preguntar por la experiencia profesional de Marco.",
  too_long: "Acorta la pregunta a un máximo de 600 caracteres.",
  bad_request: "No he podido leer la pregunta. Prueba a formularla de otra manera.",
  unavailable: "El asistente no está disponible. Vuelve a intentarlo en un minuto.",
  not_configured: "El asistente aún no está listo. Puedes escribir directamente a Marco.",
  upstream_error: "El servicio no ha respondido. Vuelve a intentarlo en un minuto.",
  empty: "No ha llegado ninguna respuesta. Prueba a reformular la pregunta.",
  invalid_answer: "La respuesta ha llegado incompleta. Vuelve a enviar tu pregunta.",
  timeout: "La respuesta ha tardado demasiado. Vuelve a intentarlo.",
  network: "No se puede conectar con el asistente. Comprueba tu conexión e inténtalo de nuevo.",
  default: "No se ha podido obtener una respuesta. Vuelve a intentarlo."
} : isGerman ? {
  rate_limited: "Du hast das Tageslimit erreicht. Frag morgen wieder oder schreib Marco direkt.",
  refused: "Das kann der Assistent hier nicht beantworten. Frag nach Marcos Arbeit oder Erfahrung.",
  too_long: "Kürze deine Frage auf höchstens 600 Zeichen.",
  bad_request: "Die Frage ließ sich nicht verarbeiten. Formuliere sie bitte neu.",
  unavailable: "Der Assistent ist gerade nicht verfügbar. Versuch es in einer Minute wieder.",
  not_configured: "Der Assistent ist gerade nicht eingerichtet. Schreib Marco stattdessen direkt.",
  upstream_error: "Der Antwortdienst hat nicht reagiert. Versuch es in einer Minute wieder.",
  empty: "Es kam keine Antwort zurück. Formuliere deine Frage bitte neu.",
  invalid_answer: "Die Antwort war unvollständig. Stell deine Frage noch einmal.",
  timeout: "Die Antwort hat zu lange gedauert. Versuch es erneut.",
  network: "Der Assistent ist nicht erreichbar. Prüfe deine Verbindung und versuch es erneut.",
  default: "Die Antwort ist nicht angekommen. Stell deine Frage noch einmal."
} : {
  rate_limited: "The question limit for today is reached. Email Marco directly, or ask again tomorrow.",
  refused: "That question can't be answered here. Ask about Marco's work instead.",
  too_long: "That question is too long. Keep it under 600 characters.",
  bad_request: "That question couldn't be read. Rephrase it and ask again.",
  unavailable: "The assistant is briefly unavailable. Ask again in a minute.",
  not_configured: "The assistant is being set up. Email Marco directly in the meantime.",
  upstream_error: "The answer service didn't respond. Ask again in a minute.",
  empty: "No answer came back. Rephrase the question and ask again.",
  invalid_answer: "The answer was incomplete. Please ask again.",
  timeout: "The answer took too long. Ask again.",
  network: "The assistant can't be reached. Check your connection and ask again.",
  default: "The answer didn't come through. Ask again."
};
const CLIENT_TIMEOUT_MS = 30000;
const $ = (id) => document.getElementById(id);
const q = $("q"), askBtn = $("askBtn"), stopBtn = $("stopBtn"), thread = $("thread");
let asked = [], ctl = null, busy = false, suggestionButtons = [];

SUGGESTIONS.forEach(s => {
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button"; b.textContent = s.label;
  b.setAttribute("aria-label", `${s.label}: ${s.question}`);
  b.onclick = () => ask(s.question);
  suggestionButtons.push(b);
  $("chips").append(b);
});

function setBusy(nextBusy){
  busy = nextBusy;
  askBtn.disabled = nextBusy;
  stopBtn.hidden = !nextBusy;
  suggestionButtons.forEach(button => { button.disabled = nextBusy; });
}

function appendInline(el, text){
  const emphasis = /(\*{1,2})(?!\s)([^*\n]+?)\1/g;
  let end = 0;
  for (const match of text.matchAll(emphasis)) {
    el.append(document.createTextNode(text.slice(end, match.index)));
    const span = document.createElement(match[1] === "**" ? "strong" : "em");
    span.textContent = match[2];
    el.append(span);
    end = match.index + match[0].length;
  }
  el.append(document.createTextNode(text.slice(end)));
}

function joinCategoryPairs(body){
  const lines = body.split("\n");
  const isPair = i => {
    const label = lines[i]?.trim() || "";
    const value = lines[i + 1]?.trim() || "";
    return /^[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9 &/+\-]{2,40}$/.test(label)
      && value.length > label.length + 8 && !/^[-*•]/.test(value);
  };
  if (lines.filter((_, i) => isPair(i)).length < 2) return body;
  const joined = [];
  for (let i = 0; i < lines.length; i++) {
    if (isPair(i)) { joined.push(`${lines[i].trim()}: ${lines[i + 1].trim()}`); i++; }
    else joined.push(lines[i]);
  }
  return joined.join("\n");
}

function formatSourceLine(sourceLine){
  const labels = sourceLine.replace(/^source:\s*/i, "").split("; ");
  const hasGap = labels.includes("not in CV");
  const evidence = labels.filter(label => label !== "not in CV");
  if (isSpanish) {
    if (!evidence.length) return "El CV no recoge ese dato";
    const sections = {
      "Summary": "Perfil profesional", "Technical architecture & decisions": "Arquitectura y decisiones técnicas",
      "Skills": "Competencias", "Certifications & Education": "Formación y certificaciones", "Languages": "Idiomas"
    };
    const names = evidence.map(label => sections[label] || label.replace(/^Experience — /, ""));
    return "Ver en el CV · " + names.join(" · ") + (hasGap ? " · Faltan algunos datos" : "");
  }
  if (!evidence.length) return isGerman ? "Im Lebenslauf nicht angegeben" : "CV source: Not stated in the CV";
  if (isGerman) {
    const prefix = hasGap ? "Abschnitte im Lebenslauf (mit Hinweis auf eine Lücke, Englisch): " : "Abschnitte im Lebenslauf (Englisch): ";
    return `${prefix}${evidence.join(" · ")}`;
  }
  const prefix = hasGap ? "CV evidence (with a gap noted): " : "CV evidence: ";
  return `${prefix}${evidence.join(" · ")}`;
}

function renderAnswer(el, text){
  el.replaceChildren();
  const lines = text.trim().split(/\r?\n/);
  const src = /^source:/i.test(lines[lines.length - 1]?.trim() || "") ? lines.pop().trim() : null;
  // Keep model line breaks. A single text node collapses them into one paragraph in HTML.
  const body = joinCategoryPairs(lines.join("\n")).replace(/([^\n])\s+-\s+(?=(?:\*\*)?[^:\n]{2,40}:(?:\*\*)?\s)/g, "$1\n- ");
  const entries = body.split("\n").map(raw => {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.+)$/);
    const content = bullet ? bullet[1] : line;
    const category = content.replace(/\*\*/g, "").match(/^([^:.!?]{2,40}):\s+(.+)$/);
    return {line, bullet, category};
  });
  const hasCategories = entries.filter(entry => entry.category).length >= 2;
  let list = null, details = null;
  for (const {line, bullet, category} of entries) {
    if (!line) { list = null; details = null; continue; }
    if (hasCategories && category) {
      if (!details) { details = document.createElement("dl"); details.className = "answer-details"; el.append(details); }
      const row = document.createElement("div");
      const label = document.createElement("dt"); appendInline(label, category[1]);
      const value = document.createElement("dd"); appendInline(value, category[2]);
      row.append(label, value); details.append(row);
      list = null;
    } else if (bullet) {
      details = null;
      if (!list) { list = document.createElement("ul"); el.append(list); }
      const li = document.createElement("li");
      appendInline(li, bullet[1]);
      list.append(li);
    } else {
      list = null; details = null;
      const p = document.createElement("p");
      appendInline(p, line);
      el.append(p);
    }
  }
  if (src){ const s = document.createElement("a"); s.href = isSpanish ? "cv.md" : isGerman ? "lebenslauf.md" : "resume.md"; s.className = "src"; s.textContent = formatSourceLine(src); el.append(s); }
}

async function ask(question = q.value){
  const fromInput = arguments.length === 0;
  const text = question.trim();
  if (!text || busy) return;
  setBusy(true);
  const item = document.createElement("div");
  const qe = document.createElement("div"); qe.className = "q"; qe.textContent = text;
  const ae = document.createElement("div"); ae.className = "a";
  const st = document.createElement("span"); st.className = "status"; st.textContent = isSpanish ? "Consultando el CV…" : isGerman ? "Suche im Lebenslauf …" : "Thinking...";
  ae.append(st); item.append(qe, ae); thread.prepend(item);
  item.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "nearest" });
  if (fromInput) q.value = "";
  const history = asked.slice(-4);
  asked.push(text);
  ctl = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => { timedOut = true; ctl.abort(); }, CLIENT_TIMEOUT_MS);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({question: text, history}), signal: ctl.signal
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.text) throw {code: data.error || "default"};
    renderAnswer(ae, data.text);
  } catch (e) {
    asked.pop();
    if (e && e.name === "AbortError" && !timedOut){ ae.textContent = isSpanish ? "Consulta cancelada." : isGerman ? "Abgebrochen." : "Stopped."; }
    else {
      const code = timedOut ? "timeout" : (e && e.code) || (e instanceof TypeError ? "network" : "default");
      ae.textContent = "";
      const er = document.createElement("p"); er.className = "err"; er.textContent = COPY[code] || COPY.default; ae.append(er);
    }
  } finally {
    clearTimeout(timer);
    setBusy(false); ctl = null;
  }
}
askBtn.onclick = () => ask();
stopBtn.onclick = () => ctl && ctl.abort();
q.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey){ e.preventDefault(); ask(); } });

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const rotatingBorders = [...document.querySelectorAll(".rotating-border")];
if (rotatingBorders.length && !reduceMotion.matches) {
  if ("IntersectionObserver" in window) {
    const glowObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle("is-glow-active", entry.isIntersecting);
      });
    }, {threshold: .04});
    rotatingBorders.forEach(target => glowObserver.observe(target));
  } else {
    rotatingBorders.forEach(target => target.classList.add("is-glow-active"));
  }
}

const productShots = $("product-shots");
const screenButtons = [...document.querySelectorAll("[data-screen-target]")];
const screenNotes = [...document.querySelectorAll("[data-screen-note]")];
const screenIndex = document.querySelector(".product-visual-label span");
if (productShots && screenButtons.length) {
  screenButtons.forEach(button => {
    button.addEventListener("click", () => {
      const target = button.dataset.screenTarget;
      productShots.dataset.active = target;
      screenButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      screenNotes.forEach(note => { note.hidden = note.dataset.screenNote !== target; });
      if (screenIndex) screenIndex.textContent = target === "profile" ? "01 / 02" : "02 / 02";
    });
  });
}

if (productShots && !reduceMotion.matches) {
  productShots.classList.add("shots-ready");
  const revealShots = () => {
    if (productShots.classList.contains("shots-visible")) return;
    productShots.classList.add("shots-visible");
    window.setTimeout(() => productShots.classList.add("shots-entered"), 850);
  };
  if ("IntersectionObserver" in window) {
    const shotsObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      revealShots();
      shotsObserver.disconnect();
    }, {rootMargin: "0px 0px -7%", threshold: .08});
    shotsObserver.observe(productShots);
  } else {
    requestAnimationFrame(revealShots);
  }
}

initProfileView({ document, window, history, navigator });

// The original screenshot links still work when native dialogs are unavailable.
const viewer = $("screen-viewer");
if (productShots && typeof viewer?.showModal === "function") {
  const links = [...productShots.querySelectorAll("a[data-screen]")];
  const photo = new Image(1170, 2532);
  let opener, index;
  function showScreen(i) {
    index = (i + links.length) % links.length;
    const source = links[index].querySelector("img");
    photo.src = source.currentSrc || source.src;
    photo.alt = source.alt;
    if (!photo.isConnected) viewer.querySelector(".viewer-toolbar").after(photo);
    $("viewer-label").textContent = "ManeMap · " + screenButtons[index].textContent;
    viewer.querySelector(".viewer-index").textContent = (index + 1) + " / " + links.length;
  }
  links.forEach((link, i) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      opener = link;
      showScreen(i);
      viewer.showModal();
    });
  });
  viewer.querySelectorAll("[data-step]").forEach(button => {
    button.addEventListener("click", () => showScreen(index + Number(button.dataset.step)));
  });
  viewer.addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showScreen(index + (event.key === "ArrowLeft" ? -1 : 1));
  });
  viewer.querySelector("[data-close]").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener("close", () => {
    if (document.activeElement === document.body) opener?.focus({ preventScroll: true });
  });
}
