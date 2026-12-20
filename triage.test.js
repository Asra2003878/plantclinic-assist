/* Automated check of the triage rule table (Table 7 test T4 and Appendix B of the report).
   Run with:  node tests/triage.test.js
   This checks the RULES. It does not test the screens, so the usability tests
   T8 to T10 still need real people. */

const { check, finish } = require("./helpers.js");
const Triage = require("../js/triage.js");
const CROPS = require("../data/crops.js");
const DIAGNOSES = require("../data/diagnoses.js");

// Expected outcome for every crop and symptom option (copy of report Appendix B)
const expected = {
  paddy:  ["blast", "brownspot", "none", "none"],
  tomato: ["early", "late", "tcurl", "none"],
  chilli: ["ccurl", "cerco", "anthr", "none"]
};

CROPS.forEach(function (crop) {
  check(crop.id + " has " + expected[crop.id].length + " options", crop.options.length === expected[crop.id].length);
  crop.options.forEach(function (option, i) {
    const got = Triage.diagnose(crop.id, i);
    check(crop.id + " / " + option.text.en + " -> " + expected[crop.id][i], got === expected[crop.id][i]);
    check(crop.id + " option " + i + " has advice text", Boolean(DIAGNOSES[got] && DIAGNOSES[got].tips.en.length));
  });
});

check("unknown crop gives 'none'", Triage.diagnose("banana", 0) === "none");
check("unknown option gives 'none'", Triage.diagnose("paddy", 99) === "none");
check("fast spread is urgent", Triage.isUrgent("y") === true);
check("slow spread is not urgent", Triage.isUrgent("n") === false);
check("unanswered spread is not urgent", Triage.isUrgent(null) === false);

// Safety rule: advice must not contain doses or product names
const forbidden = /\b\d+\s?(ml|g|kg|litre|liter|l)\b|\bper\s+(acre|hectare)\b/i;
Object.keys(DIAGNOSES).forEach(function (id) {
  const text = DIAGNOSES[id].description.en + " " + DIAGNOSES[id].tips.en.join(" ");
  check("no dose wording in " + id, !forbidden.test(text));
});

finish();
