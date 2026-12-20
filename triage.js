/* Rule-based triage. This is the "diagnosis" of the prototype.
   It does NOT analyse the photograph. It maps the crop and the symptom the
   farmer picked to a diagnosis id using the table in data/crops.js, and it
   turns the spread question into an urgency flag. */

(function (root) {
  const crops = typeof CROPS !== "undefined" ? CROPS : require("../data/crops.js");

  function getCrop(cropId) {
    return crops.find(function (c) { return c.id === cropId; });
  }

  /* Returns the diagnosis id, e.g. "blast", or "none" when nothing matches. */
  function diagnose(cropId, symptomIndex) {
    const crop = getCrop(cropId);
    if (!crop || !crop.options[symptomIndex]) return "none";
    return crop.options[symptomIndex].dx;
  }

  /* spread is "y" (new leaves marked within 3 days) or "n". */
  function isUrgent(spread) {
    return spread === "y";
  }

  const api = { getCrop: getCrop, diagnose: diagnose, isUrgent: isUrgent };
  if (typeof module !== "undefined") module.exports = api;
  else root.Triage = api;
})(typeof window !== "undefined" ? window : globalThis);
