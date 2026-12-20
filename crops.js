/* Crops and the symptom descriptions a farmer can choose from.
   Each option is { text: {en, ta, si}, dx: diagnosis id }.
   The diagnosis ids point into data/diagnoses.js.
   dx "none" means the prototype has no match and refers the farmer to a clinic. */
const CROPS = [
  {
    id: "paddy", icon: "🌾",
    name: { en: "Paddy", ta: "நெல்", si: "වී" },
    options: [
      { dx: "blast", text: { en: "Spindle-shaped spots with grey centres", ta: "நடுவில் சாம்பல் நிறம் கொண்ட, கதிர் வடிவப் புள்ளிகள்", si: "මැද අළු පැහැති, දුම්කුරු හැඩැති පුල්ලි" } },
      { dx: "brownspot", text: { en: "Small oval brown spots", ta: "சிறிய நீள்வட்டப் பழுப்பு நிறப் புள்ளிகள்", si: "කුඩා ඉලිප්සාකාර දුඹුරු පුල්ලි" } },
      { dx: "none", text: { en: "Yellow patches, no clear spots", ta: "மஞ்சள் திட்டுகள், தெளிவான புள்ளிகள் இல்லை", si: "කහ පැහැති තැලි, පැහැදිලි පුල්ලි නැත" } },
      { dx: "none", text: { en: "I’m not sure", ta: "எனக்குத் தெரியவில்லை", si: "මට විශ්වාස නැහැ" } }
    ]
  },
  {
    id: "tomato", icon: "🍅",
    name: { en: "Tomato", ta: "தக்காளி", si: "තක්කාලි" },
    options: [
      { dx: "early", text: { en: "Brown spots with a ring pattern", ta: "வளையம் போன்ற அமைப்புடன் பழுப்புப் புள்ளிகள்", si: "වළලු රටාවක් සහිත දුඹුරු පුල්ලි" } },
      { dx: "late", text: { en: "Dark, water-soaked patches", ta: "நீரில் ஊறியது போன்ற கருமையான திட்டுகள்", si: "වතුරෙන් පෙඟුණු ලෙස තද පැහැති තැලි" } },
      { dx: "tcurl", text: { en: "Leaves curling up, plant stunted", ta: "இலைகள் மேல்நோக்கிச் சுருள்கின்றன, செடி வளர்ச்சி குன்றியுள்ளது", si: "කොළ උඩට නැමෙයි, ශාකය කුරු වී ඇත" } },
      { dx: "none", text: { en: "I’m not sure", ta: "எனக்குத் தெரியவில்லை", si: "මට විශ්වාස නැහැ" } }
    ]
  },
  {
    id: "chilli", icon: "🌶️",
    name: { en: "Chilli", ta: "மிளகாய்", si: "මිරිස්" },
    options: [
      { dx: "ccurl", text: { en: "Leaves curling or crinkled", ta: "இலைகள் சுருள்கின்றன அல்லது சுருக்கமாக உள்ளன", si: "කොළ ඇකිලෙයි හෝ රැලි වී ඇත" } },
      { dx: "cerco", text: { en: "Round spots with pale grey centres", ta: "நடுவில் வெளிர் சாம்பல் நிறம் கொண்ட வட்டப் புள்ளிகள்", si: "මැද ලා අළු පැහැති රවුම් පුල්ලි" } },
      { dx: "anthr", text: { en: "Dark sunken spots on fruit", ta: "பழத்தில் கருமையான உள்ளமுங்கிய புள்ளிகள்", si: "ගෙඩියේ තද පැහැති ගිලුණු පුල්ලි" } },
      { dx: "none", text: { en: "I’m not sure", ta: "எனக்குத் தெரியவில்லை", si: "මට විශ්වාස නැහැ" } }
    ]
  }
];
if (typeof module !== "undefined") module.exports = CROPS;
