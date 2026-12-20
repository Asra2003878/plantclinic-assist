/* Checks that nothing is missing in Tamil or Sinhala.
   Run with:  node tests/i18n.test.js
   It cannot check that the translations are GOOD. Native speakers must still review them. */

const fs = require("fs");
const path = require("path");
const { check, finish } = require("./helpers.js");
const TR = require("../data/translations.js");
const CROPS = require("../data/crops.js");
const DIAGNOSES = require("../data/diagnoses.js");
const SAFETY = require("../data/safety.js");

const LANGS = ["en", "ta", "si"];
const filled = function (s) { return typeof s === "string" && s.trim().length > 0; };
const script = { ta: /[\u0B80-\u0BFF]/, si: /[\u0D80-\u0DFF]/ };

// 1. every English UI key exists in ta and si, and nothing extra exists
Object.keys(TR.en).forEach(function (k) {
  LANGS.forEach(function (l) { check("ui key '" + k + "' filled in " + l, filled(TR[l][k])); });
});
LANGS.forEach(function (l) {
  check("no extra keys in " + l, Object.keys(TR[l]).every(function (k) { return k in TR.en; }));
});

// 2. Tamil and Sinhala labels really are in Tamil / Sinhala script (the app name is allowed to stay English)
["ta", "si"].forEach(function (l) {
  Object.keys(TR[l]).filter(function (k) { return k !== "app"; }).forEach(function (k) {
    check("ui key '" + k + "' uses " + l + " script", script[l].test(TR[l][k]));
  });
});

// 3. crops, symptom options, diagnoses, safety reminders
CROPS.forEach(function (c) {
  LANGS.forEach(function (l) { check("crop name " + c.id + " in " + l, filled(c.name[l])); });
  c.options.forEach(function (o, i) {
    LANGS.forEach(function (l) { check(c.id + " option " + i + " in " + l, filled(o.text[l])); });
    check(c.id + " option " + i + " points to a known diagnosis", o.dx in DIAGNOSES);
  });
});
Object.keys(DIAGNOSES).forEach(function (id) {
  const d = DIAGNOSES[id];
  LANGS.forEach(function (l) {
    check(id + " name in " + l, filled(d.name[l]));
    check(id + " description in " + l, filled(d.description[l]));
    check(id + " tips in " + l + " match the English count", Array.isArray(d.tips[l]) && d.tips[l].length === d.tips.en.length && d.tips[l].every(filled));
  });
});
SAFETY.forEach(function (s, i) {
  LANGS.forEach(function (l) { check("safety reminder " + i + " in " + l, filled(s[1][l])); });
});

// 4. every t("key") used in js/app.js exists
const app = fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8");
const used = new Set();
let m; const re = /\bt\("([A-Za-z0-9]+)"\)/g;
while ((m = re.exec(app))) used.add(m[1]);
used.forEach(function (k) { check("app.js key '" + k + "' exists", k in TR.en); });
Object.keys(TR.en).forEach(function (k) { check("ui key '" + k + "' is used by app.js", used.has(k)); });

finish();
