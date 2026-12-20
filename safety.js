/* Six pesticide safety reminders shown on every result. [pictogram, {en, ta, si}] */
const SAFETY = [
  ["🧤", { en: "Wear gloves", ta: "கையுறை அணியவும்", si: "අත්වැසුම් පළඳින්න" }],
  ["😷", { en: "Wear a mask", ta: "முகக்கவசம் அணியவும்", si: "මුහුණු ආවරණයක් පළඳින්න" }],
  ["🥾", { en: "Wear boots", ta: "காலணி (பூட்ஸ்) அணியவும்", si: "බූට් සපත්තු පළඳින්න" }],
  ["📖", { en: "Read the label", ta: "லேபிளைப் படிக்கவும்", si: "ලේබලය කියවන්න" }],
  ["🚫", { en: "Never mix products unless the label says so", ta: "லேபிளில் சொல்லாவிட்டால் பொருட்களைக் கலக்க வேண்டாம்", si: "ලේබලයේ සඳහන් නොවන්නේ නම් නිෂ්පාදන මිශ්‍ර නොකරන්න" }],
  ["🗑️", { en: "Do not reuse empty containers", ta: "காலி கலன்களை மீண்டும் பயன்படுத்த வேண்டாம்", si: "හිස් බඳුන් නැවත භාවිතා නොකරන්න" }]
];
if (typeof module !== "undefined") module.exports = SAFETY;
