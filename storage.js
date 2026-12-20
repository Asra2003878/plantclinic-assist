/* Local history of the last five checks, kept in the browser (localStorage).
   Nothing is sent anywhere. An entry stores only ids and a date:
     { crop: "paddy", dx: "blast", urgent: true, date: "2026-12-20" }
   so it can be shown again in whichever language is selected.
   Every call is wrapped in try/catch because localStorage can be blocked
   (private mode, some embedded browsers). Works in the browser and in Node tests. */
(function (root) {
  const KEY = "pca-history";
  const MAX = 5;

  function store() {
    try { return root.localStorage || null; } catch (err) { return null; }
  }

  /* Only entries with the right shape are kept (old or damaged data is dropped). */
  function valid(x) {
    return x && typeof x.crop === "string" && typeof x.dx === "string" &&
           typeof x.urgent === "boolean" && /^\d{4}-\d{2}-\d{2}$/.test(x.date || "");
  }

  function load() {
    try {
      const raw = JSON.parse(store().getItem(KEY) || "[]");
      return Array.isArray(raw) ? raw.filter(valid).slice(0, MAX) : [];
    } catch (err) {
      return [];
    }
  }

  function save(entry) {
    try {
      const list = load();
      list.unshift(entry);
      store().setItem(KEY, JSON.stringify(list.slice(0, MAX)));
    } catch (err) {
      /* history is optional, so ignore storage errors */
    }
  }

  function clear() {
    try { store().removeItem(KEY); } catch (err) { /* ignore */ }
  }

  const api = { load: load, save: save, clear: clear, MAX: MAX };
  if (typeof module !== "undefined") module.exports = api;
  else root.CheckStore = api;
})(typeof window !== "undefined" ? window : globalThis);
