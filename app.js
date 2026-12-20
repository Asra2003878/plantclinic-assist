/* PlantClinic Assist - user interface.
   One screen at a time: 0 home (crop) -> 1 photo -> 2 symptoms -> 3 result.
   Depends on: data/*.js, js/storage.js (CheckStore), js/triage.js (Triage), loaded in index.html. */

const LANGUAGES = [["en", "EN"], ["ta", "தமிழ்"], ["si", "සිං"]];
const LOCALES = { en: "en-LK", ta: "ta-LK", si: "si-LK" };
const SCREEN = { HOME: 0, PHOTO: 1, SYMPTOMS: 2, RESULT: 3 };

/* Everything the screens need to remember */
const state = {
  lang: "en",
  step: SCREEN.HOME,
  crop: null,      // crop id
  photo: null,     // object URL of the chosen photo (stays in memory only)
  symptom: null,   // index of the chosen symptom option
  spread: null,    // "y" or "n"
  diagnosis: null, // diagnosis id from Triage.diagnose()
  checkDate: null, // date of this result, "YYYY-MM-DD"
  offlineReady: false
};

/* ---------- language helpers ---------- */

/* Translate a UI key. Falls back to English if a label is missing. */
function t(key) {
  const table = TRANSLATIONS[state.lang];
  return (table && table[key]) || TRANSLATIONS.en[key] || key;
}

/* Pick the current language from a {en, ta, si} object. */
function L(obj) {
  return (obj && (obj[state.lang] || obj.en)) || "";
}

function esc(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function today() {
  const d = new Date();
  const pad = function (n) { return (n < 10 ? "0" : "") + n; };
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function showDate(iso) {
  const p = iso.split("-").map(Number);
  try {
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString(LOCALES[state.lang], { day: "numeric", month: "short", year: "numeric" });
  } catch (err) {
    return iso;
  }
}

/* ---------- small HTML helpers ---------- */

function progressBar(current) {
  let out = '<div class="steps" aria-hidden="true">';
  for (let i = 0; i < 4; i++) out += '<i class="' + (i <= current ? "on" : "") + '"></i>';
  return out + "</div>";
}

function header() {
  const buttons = LANGUAGES.map(function (l) {
    return '<button data-action="lang" data-value="' + l[0] + '" lang="' + l[0] + '" aria-pressed="' + (state.lang === l[0]) + '">' + l[1] + "</button>";
  }).join("");
  return "<header><h1>🌿 " + esc(t("app")) + '</h1><div class="lang" role="group" aria-label="' + esc(t("langLabel")) + '">' + buttons + "</div></header>";
}

function photoThumb() {
  return state.photo ? '<img class="thumb" alt="' + esc(t("photoAlt")) + '" src="' + state.photo + '">' : "";
}

function crumbName(cropId) {
  const c = Triage.getCrop(cropId);
  return c ? L(c.name) : cropId;
}

/* ---------- screens ---------- */

function homeScreen() {
  const tiles = CROPS.map(function (c) {
    return '<button class="tile" data-action="crop" data-value="' + c.id + '"><span class="e" aria-hidden="true">' + c.icon + "</span><b>" + esc(L(c.name)) + "</b></button>";
  }).join("");

  const history = CheckStore.load().filter(function (x) { return Triage.getCrop(x.crop) && DIAGNOSES[x.dx]; });
  let historyHtml;
  if (history.length) {
    historyHtml = history.map(function (x) {
      return '<div class="row"><span>' + esc(crumbName(x.crop)) + " · " + esc(L(DIAGNOSES[x.dx].name)) + '</span><span class="meta">' + esc(showDate(x.date)) + "</span></div>";
    }).join("") + '<button class="link" data-action="clear">' + esc(t("clear")) + "</button>";
  } else {
    historyHtml = '<span class="meta">' + esc(t("nothing")) + "</span>";
  }

  return '<h2 tabindex="-1">' + esc(t("crop")) + '</h2><div class="tiles">' + tiles + "</div>" +
         '<h2 class="small">' + esc(t("hist")) + '</h2><div class="card">' + historyHtml + "</div>";
}

function photoScreen() {
  return '<h2 tabindex="-1">' + esc(t("photo")) + '</h2><p class="meta">' + esc(t("hint")) + "</p>" + photoThumb() +
    '<button class="btn" data-action="pick-camera">📷 ' + esc(state.photo ? t("change") : t("take")) + "</button>" +
    '<button class="btn ghost" data-action="pick-gallery">🖼️ ' + esc(t("gallery")) + "</button>" +
    '<input id="cam" type="file" accept="image/*" capture="environment" hidden>' +
    '<input id="gal" type="file" accept="image/*" hidden>' +
    '<button class="btn' + (state.photo ? "" : " ghost") + '" data-action="toSymptoms">' + esc(state.photo ? t("next") : t("skip")) + "</button>" +
    '<button class="link" data-action="back">' + esc(t("back")) + "</button>";
}

function symptomScreen() {
  const crop = Triage.getCrop(state.crop);
  const options = crop.options.map(function (o, i) {
    return '<button class="opt" data-action="symptom" data-value="' + i + '" aria-pressed="' + (state.symptom === i) + '">' + esc(L(o.text)) + "</button>";
  }).join("");
  const notReady = state.symptom === null || state.spread === null;
  return '<h2 tabindex="-1">' + esc(t("look")) + '</h2><div class="tiles">' + options + "</div>" +
    "<h2>" + esc(t("fast")) + '</h2><div class="tiles two">' +
    '<button class="opt" data-action="spread" data-value="y" aria-pressed="' + (state.spread === "y") + '">' + esc(t("yes")) + "</button>" +
    '<button class="opt" data-action="spread" data-value="n" aria-pressed="' + (state.spread === "n") + '">' + esc(t("no")) + "</button></div>" +
    (notReady ? '<p class="meta need" id="need">' + esc(t("need")) + "</p>" : "") +
    '<button class="btn" data-action="result"' + (notReady ? ' disabled aria-describedby="need"' : "") + ">" + esc(t("see")) + "</button>" +
    '<button class="link" data-action="back">' + esc(t("back")) + "</button>";
}

function resultScreen() {
  const d = DIAGNOSES[state.diagnosis];
  const matchText = state.diagnosis === "none" ? t("m0") : t("m1");
  const urgent = Triage.isUrgent(state.spread);
  const urgencyText = urgent ? t("u1") : t("u0");
  const tipList = (d.tips[state.lang] || d.tips.en).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
  const icons = SAFETY.map(function (s) {
    return '<div><span aria-hidden="true">' + s[0] + "</span>" + esc(L(s[1])) + "</div>";
  }).join("");

  return '<h2 tabindex="-1">' + esc(t("result")) + "</h2>" +
    '<div class="card' + (urgent ? " alert" : "") + '"><h3>' + esc(L(d.name)) + "</h3><p>" + esc(L(d.description)) + "</p>" +
    '<p class="meta">' + esc(matchText) + " · " + esc(urgencyText) + "</p>" + photoThumb() + "</div>" +
    '<div class="card"><h3>' + esc(t("advice")) + "</h3><ul>" + tipList + "</ul></div>" +
    '<div class="card"><h3>' + esc(t("safety")) + '</h3><div class="pics">' + icons + "</div></div>" +
    '<div class="card alert"><p>' + esc(t("clinic")) + "</p></div>" +
    '<div class="card summary"><h3>' + esc(t("summary")) + "</h3><dl>" +
    "<dt>" + esc(t("cropLabel")) + "</dt><dd>" + esc(crumbName(state.crop)) + "</dd>" +
    "<dt>" + esc(t("problemLabel")) + "</dt><dd>" + esc(L(d.name)) + " (" + esc(matchText) + ")</dd>" +
    "<dt>" + esc(t("urgencyLabel")) + "</dt><dd>" + esc(urgencyText) + "</dd>" +
    "<dt>" + esc(t("dateLabel")) + "</dt><dd>" + esc(showDate(state.checkDate)) + "</dd></dl>" +
    '<p class="meta">' + esc(t("sim")) + "</p></div>" +
    '<button class="btn ghost" data-action="print">🖨️ ' + esc(t("print")) + "</button>" +
    '<button class="btn" data-action="reset">' + esc(t("again")) + "</button>";
}

/* ---------- drawing ---------- */

/* Tiny helper text under the header once the offline copy is stored. */
function offlineBadge() {
  return state.offlineReady ? '<p class="badge">✓ ' + esc(t("offline")) + "</p>" : "";
}

/* focusTarget: "heading" moves focus to the screen heading, "lang" keeps it on the language button */
function render(focusTarget) {
  let html = header() + offlineBadge() + '<div class="sim">' + esc(t("sim")) + "</div>" + progressBar(state.step);
  if (state.step === SCREEN.HOME) html += homeScreen();
  if (state.step === SCREEN.PHOTO) html += photoScreen();
  if (state.step === SCREEN.SYMPTOMS) html += symptomScreen();
  if (state.step === SCREEN.RESULT) html += resultScreen();

  document.documentElement.lang = state.lang;
  const main = document.getElementById("app");
  main.innerHTML = html;

  if (focusTarget === "lang") {
    const b = main.querySelector('.lang button[aria-pressed="true"]');
    if (b) b.focus();
  } else if (focusTarget === "heading") {
    const h = main.querySelector("h2");
    if (h) {
      h.focus({ preventScroll: true });
      const status = document.getElementById("status");
      if (status) status.textContent = h.textContent;
    }
    window.scrollTo(0, 0);
  }
}

function resetAnswers() {
  if (state.photo) URL.revokeObjectURL(state.photo);
  state.crop = null;
  state.photo = null;
  state.symptom = null;
  state.spread = null;
  state.diagnosis = null;
  state.checkDate = null;
}

/* ---------- navigation (so the phone's Back button works) ---------- */

/* A step is only allowed if the answers it needs exist. */
function allowedStep(step) {
  if (step >= SCREEN.PHOTO && !state.crop) return SCREEN.HOME;
  if (step >= SCREEN.RESULT && state.diagnosis === null) return state.crop ? SCREEN.SYMPTOMS : SCREEN.HOME;
  return step;
}

function goTo(step) {
  state.step = step;
  history.pushState({ step: step }, "");
}

window.addEventListener("popstate", function (e) {
  state.step = allowedStep(e.state && typeof e.state.step === "number" ? e.state.step : SCREEN.HOME);
  render("heading");
});

/* ---------- events ---------- */

document.addEventListener("click", function (e) {
  const button = e.target.closest("[data-action]");
  if (!button || button.disabled) return;
  const action = button.dataset.action;
  const value = button.dataset.value;
  let focus = "heading";
  let stay = false;   // true when the screen does not change

  if (action === "lang") { state.lang = value; focus = "lang"; stay = true; }
  else if (action === "crop") { state.crop = value; state.symptom = null; state.spread = null; goTo(SCREEN.PHOTO); }
  else if (action === "toSymptoms") { state.symptom = null; state.spread = null; goTo(SCREEN.SYMPTOMS); }
  else if (action === "back") { history.back(); return; }
  else if (action === "symptom") { state.symptom = Number(value); stay = true; focus = null; }
  else if (action === "spread") { state.spread = value; stay = true; focus = null; }
  else if (action === "pick-camera") { document.getElementById("cam").click(); return; }
  else if (action === "pick-gallery") { document.getElementById("gal").click(); return; }
  else if (action === "print") { window.print(); return; }
  else if (action === "result") {
    state.diagnosis = Triage.diagnose(state.crop, state.symptom);
    state.checkDate = today();
    CheckStore.save({ crop: state.crop, dx: state.diagnosis, urgent: Triage.isUrgent(state.spread), date: state.checkDate });
    goTo(SCREEN.RESULT);
  }
  else if (action === "reset") { resetAnswers(); goTo(SCREEN.HOME); }
  else if (action === "clear") { CheckStore.clear(); stay = true; focus = null; }

  render(focus);
  /* keep keyboard focus on the button that was pressed when the screen did not change */
  if (stay && focus === null) {
    const again = document.querySelector('[data-action="' + action + '"]' + (value !== undefined ? '[data-value="' + value + '"]' : ""));
    if (again) again.focus({ preventScroll: true });
  }
});

/* Photo chosen: show it as a preview only. It is never uploaded or analysed. */
document.addEventListener("change", function (e) {
  if ((e.target.id !== "cam" && e.target.id !== "gal") || !e.target.files[0]) return;
  const file = e.target.files[0];
  if (!/^image\//.test(file.type)) return;
  if (state.photo) URL.revokeObjectURL(state.photo);
  state.photo = URL.createObjectURL(file);
  render(null);
  const next = document.querySelector('[data-action="toSymptoms"]');
  if (next) next.focus({ preventScroll: true });
});

/* ---------- offline support ---------- */

/* sw.js stores the app files on the phone after the first visit.
   The badge is shown only once a service worker is really in control. */
function watchOffline() {
  if (!("serviceWorker" in navigator)) return;
  const mark = function () {
    if (state.offlineReady) return;
    state.offlineReady = true;
    const head = document.querySelector("#app header");
    if (head) head.insertAdjacentHTML("afterend", offlineBadge());
  };
  navigator.serviceWorker.register("sw.js").then(function () {
    return navigator.serviceWorker.ready;
  }).then(function () {
    if (navigator.serviceWorker.controller) mark();
    else navigator.serviceWorker.addEventListener("controllerchange", mark);
  }).catch(function () { /* not available (for example opened as a file) */ });
}

history.replaceState({ step: SCREEN.HOME }, "");
render(null);
watchOffline();
