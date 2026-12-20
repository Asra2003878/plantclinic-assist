/* Checks the local history (js/storage.js) with a fake localStorage.
   Run with:  node tests/storage.test.js */

const { check, finish } = require("./helpers.js");

function fakeStorage() {
  const data = {};
  return {
    getItem: function (k) { return k in data ? data[k] : null; },
    setItem: function (k, v) { data[k] = String(v); },
    removeItem: function (k) { delete data[k]; },
    _data: data
  };
}

globalThis.localStorage = fakeStorage();
const Store = require("../js/storage.js");
const e = function (n) { return { crop: "paddy", dx: "blast", urgent: false, date: "2026-12-" + (10 + n) }; };

check("starts empty", Store.load().length === 0);
Store.save(e(1));
check("saves one entry", Store.load().length === 1);
for (let i = 2; i <= 8; i++) Store.save(e(i));
check("keeps only the last five", Store.load().length === 5);
check("newest entry is first", Store.load()[0].date === "2026-12-18");
Store.clear();
check("clear empties history", Store.load().length === 0);

localStorage.setItem("pca-history", "{not json");
check("damaged data gives an empty list", Store.load().length === 0);
localStorage.setItem("pca-history", JSON.stringify([{ crop: "Paddy", problem: "Rice blast", date: "20/12/2026" }, e(3)]));
check("old-format entries are dropped, valid ones kept", Store.load().length === 1);

delete globalThis.localStorage;
check("works (empty) when storage is blocked", Store.load().length === 0);
Store.save(e(1));
check("saving does not crash when storage is blocked", true);

finish();
