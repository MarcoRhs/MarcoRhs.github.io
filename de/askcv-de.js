const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ENDPOINT = "https://ulkqedfxgogayealzqpv.supabase.co/functions/v1/ask-cv";
const SUGGESTIONS = [
 {label: "KI-Einführung", question: "Welche Erfahrung hat Marco mit der Einführung von KI-Lösungen?"},
 {label: "Kundenbetreuung", question: "Welche Kundenverantwortung und Ergebnisse hatte Marco bei Ryte?"},
 {label: "ManeMap", question: "Was hat Marco selbst bei ManeMap entwickelt und wobei haben externe Entwickler und KI-Werkzeuge unterstützt?"},
 {label: "Projekte", question: "Wie hat Marco Integrationen und Projekte koordiniert?"},
 {label: "Passende Rollen", question: "Welche Rollen passen zu Marcos Erfahrung?"}
];
const COPY = {rate_limited: "Das Tageslimit ist erreicht. Bitte versuchen Sie es morgen erneut oder schreiben Sie Marco eine E-Mail.", refused: "Bitte stellen Sie eine Frage zu Marcos Erfahrung.", too_long: "Bitte kürzen Sie Ihre Frage auf höchstens 600 Zeichen.", bad_request: "Die Frage konnte nicht verarbeitet werden. Bitte formulieren Sie sie neu.", unavailable: "Der Assistent ist kurzzeitig nicht verfügbar. Bitte versuchen Sie es erneut.", not_configured: "Der Assistent ist derzeit nicht verfügbar. Bitte schreiben Sie Marco eine E-Mail.", upstream_error: "Der Antwortdienst ist kurzzeitig nicht verfügbar. Bitte versuchen Sie es erneut.", empty: "Es wurde keine Antwort zurückgegeben. Bitte versuchen Sie es erneut.", invalid_answer: "Die Antwort war unvollständig. Bitte versuchen Sie es erneut.", timeout: "Die Antwort hat zu lange gedauert. Bitte versuchen Sie es erneut.", network: "Der Assistent ist nicht erreichbar. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.", default: "Die Antwort konnte nicht geladen werden. Bitte versuchen Sie es erneut."};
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
  const bold = /\*\*([^*\n]+)\*\*/g;
  let end = 0;
  for (const match of text.matchAll(bold)) {
    el.append(document.createTextNode(text.slice(end, match.index)));
    const strong = document.createElement("strong");
    strong.textContent = match[1];
    el.append(strong);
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
  if (!evidence.length) return "Quelle: Nicht im Lebenslauf angegeben";
  const prefix = hasGap ? "Quelle im Lebenslauf (mit Hinweis auf eine Lücke): " : "Quelle im Lebenslauf: ";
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
      const label = document.createElement("dt"); label.textContent = category[1];
      const value = document.createElement("dd"); value.textContent = category[2];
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
  if (src){ const s = document.createElement("a"); s.href = "resume.md"; s.className = "src"; s.textContent = formatSourceLine(src); el.append(s); }
}

async function ask(question = q.value){
  const fromInput = arguments.length === 0;
  const text = question.trim();
  if (!text || busy) return;
  setBusy(true);
  const item = document.createElement("div");
  const qe = document.createElement("div"); qe.className = "q"; qe.textContent = text;
  const ae = document.createElement("div"); ae.className = "a";
  const st = document.createElement("span"); st.className = "status"; st.textContent = "Antwort wird erstellt …";
  ae.append(st); item.append(qe, ae); thread.prepend(item);
  item.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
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
    if (e && e.name === "AbortError" && !timedOut){ ae.textContent = "Gestoppt."; }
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

