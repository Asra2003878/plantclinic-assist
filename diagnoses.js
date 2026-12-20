/* Problem descriptions and integrated pest management (IPM) advice, in English (en), Tamil (ta) and Sinhala (si).
   Rules for this file:
   - no pesticide product names and no doses (the prototype must never give them)
   - advice starts with non-chemical steps
   - wording was taken from the sources in the report; the English text still needs review by an
     Agricultural Instructor, and the Tamil and Sinhala text by native speakers, before any real use.
   Every entry has name, description (each {en,ta,si}) and tips (each {en,ta,si} holding an array). */
const DIAGNOSES = {
  blast: {
    name: { en: "Rice blast", ta: "நெல் குலை நோய் (Rice blast)", si: "වී බ්ලාස්ට් රෝගය (Rice blast)" },
    description: {
      en: "A fungal disease. Spots are spindle-shaped with grey centres and it spreads in humid, cloudy weather.",
      ta: "பூஞ்சை நோய். புள்ளிகள் நடுவில் சாம்பல் நிறத்துடன் கதிர் வடிவில் இருக்கும்; ஈரப்பதமான, மேகமூட்டமான வானிலையில் பரவும்.",
      si: "දිලීර රෝගයකි. පුල්ලි මැද අළු පැහැයෙන් යුත් දුම්කුරු හැඩයක් ගනී; තෙතමනය සහිත, වළාකුළු සහිත කාලගුණයේදී පැතිරේ."
    },
    tips: {
      en: ["Hold back extra nitrogen fertiliser until the problem is confirmed.",
           "Mark the affected patch and check the rows around it every 2 days.",
           "Avoid very dense planting next season and ask for a recommended variety."],
      ta: ["பிரச்சினை உறுதிசெய்யப்படும் வரை கூடுதல் நைட்ரஜன் உரம் இடுவதைத் தவிர்க்கவும்.",
           "பாதிக்கப்பட்ட பகுதியை அடையாளமிட்டு, அதைச் சுற்றியுள்ள வரிசைகளை 2 நாட்களுக்கு ஒருமுறை பார்க்கவும்.",
           "அடுத்த பருவத்தில் மிக நெருக்கமாக நடுவதைத் தவிர்த்து, பரிந்துரைக்கப்பட்ட இரகத்தைப் பற்றிக் கேட்கவும்."],
      si: ["ගැටලුව තහවුරු වන තුරු අමතර නයිට්‍රජන් පොහොර යෙදීම නවත්වන්න.",
           "බලපෑමට ලක් වූ කොටස සලකුණු කර, එය අවට පේළි දින 2කට වරක් පරීක්ෂා කරන්න.",
           "ඊළඟ කන්නයේ ඉතා ඝන ලෙස වැපිරීම නොකර, නිර්දේශිත වී ප්‍රභේදයක් ගැන විමසන්න."]
    }
  },
  brownspot: {
    name: { en: "Brown spot", ta: "பழுப்புப் புள்ளி நோய் (Brown spot)", si: "දුඹුරු පුල්ලි රෝගය (Brown spot)" },
    description: {
      en: "A fungal leaf disease with small oval brown spots. It is often worse where plants are short of nutrients.",
      ta: "சிறிய நீள்வட்டப் பழுப்புப் புள்ளிகள் கொண்ட பூஞ்சை இலை நோய். சத்துக் குறைவான இடங்களில் இது அதிகமாக இருக்கும்.",
      si: "කුඩා ඉලිප්සාකාර දුඹුරු පුල්ලි සහිත දිලීර කොළ රෝගයකි. පෝෂක හිඟ තැන්වල බොහෝ විට වැඩි වේ."
    },
    tips: {
      en: ["Ask your Agricultural Instructor about soil nutrition.",
           "Keep seed and field clean of old infected straw and weeds.",
           "Check the patch again in 2 days and note whether it grows."],
      ta: ["மண் சத்து பற்றி உங்கள் விவசாயப் போதனாசிரியரிடம் கேளுங்கள்.",
           "பழைய நோய்த் தாக்கிய வைக்கோல் மற்றும் களைகள் இல்லாமல் விதையையும் வயலையும் சுத்தமாக வைக்கவும்.",
           "2 நாட்களில் அந்தப் பகுதியை மீண்டும் பார்த்து, அது பெரிதாகிறதா என்று குறித்துக்கொள்ளவும்."],
      si: ["පාංශු පෝෂණය ගැන ඔබේ කෘෂිකර්ම උපදේශකගෙන් විමසන්න.",
           "පරණ රෝගී පිදුරු සහ වල් පැළ නැතිව බීජ සහ කුඹුර පිරිසිදුව තබාගන්න.",
           "දින 2කින් එම කොටස නැවත බලා, එය විශාල වන්නේදැයි සටහන් කරගන්න."]
    }
  },
  early: {
    name: { en: "Early blight", ta: "முன்பருவக் கருகல் நோய் (Early blight)", si: "කලින් පිළිස්සුම් රෝගය (Early blight)" },
    description: {
      en: "A fungal disease with brown spots that show rings, usually on the older, lower leaves first.",
      ta: "வளையங்கள் தெரியும் பழுப்புப் புள்ளிகள் கொண்ட பூஞ்சை நோய்; பொதுவாக முதலில் பழைய, கீழ் இலைகளில் தோன்றும்.",
      si: "වළලු පෙනෙන දුඹුරු පුල්ලි සහිත දිලීර රෝගයකි; සාමාන්‍යයෙන් මුලින්ම පරණ, පහළ කොළවල ඇති වේ."
    },
    tips: {
      en: ["Remove the worst lower leaves and take them out of the field.",
           "Water at the base of the plant and not over the leaves.",
           "Rotate with a non-tomato crop next season."],
      ta: ["மிகவும் பாதிக்கப்பட்ட கீழ் இலைகளை அகற்றி வயலுக்கு வெளியே எடுத்துச் செல்லவும்.",
           "இலைகள் மேல் அல்லாமல், செடியின் அடிப்பகுதியில் நீர் ஊற்றவும்.",
           "அடுத்த பருவத்தில் தக்காளி அல்லாத பயிருடன் சுழற்சி முறையில் பயிரிடவும்."],
      si: ["වඩාත් රෝගී පහළ කොළ ඉවත් කර කුඹුරෙන් පිටතට ගෙන යන්න.",
           "කොළ මතට නොව, ශාකයේ පාදම ළඟට වතුර දමන්න.",
           "ඊළඟ කන්නයේ තක්කාලි නොවන බෝගයක් සමඟ මාරුවෙන් මාරුවට වගා කරන්න."]
    }
  },
  late: {
    name: { en: "Late blight", ta: "தாமதக் கருகல் நோய் (Late blight)", si: "පසු පිළිස්සුම් රෝගය (Late blight)" },
    description: {
      en: "A fast-moving disease with dark, water-soaked patches. It thrives in cool, wet weather.",
      ta: "நீரில் ஊறியது போன்ற கருமையான திட்டுகளுடன் வேகமாகப் பரவும் நோய்; குளிர்ந்த, ஈரமான வானிலையில் அதிகரிக்கும்.",
      si: "වතුරෙන් පෙඟුණු ලෙස තද පැහැති තැලි සහිත වේගයෙන් පැතිරෙන රෝගයකි; සිසිල්, තෙත් කාලගුණයේදී වැඩි වේ."
    },
    tips: {
      en: ["Remove and bag badly affected plants. Do not leave them in the bed.",
           "Avoid watering in the evening.",
           "Contact your Agricultural Instructor the same day. Late blight can spread quickly."],
      ta: ["மிகவும் பாதிக்கப்பட்ட செடிகளை அகற்றி பையில் போடவும்; பாத்தியிலேயே விட வேண்டாம்.",
           "மாலையில் நீர் ஊற்றுவதைத் தவிர்க்கவும்.",
           "அதே நாளில் உங்கள் விவசாயப் போதனாசிரியரைத் தொடர்புகொள்ளவும். தாமதக் கருகல் நோய் விரைவாகப் பரவும்."],
      si: ["දැඩි ලෙස රෝගී ශාක ඉවත් කර මල්ලක දමන්න; පාත්තියේ තබන්න එපා.",
           "සවස වතුර දැමීමෙන් වළකින්න.",
           "එදිනම ඔබේ කෘෂිකර්ම උපදේශකට දන්වන්න. පසු පිළිස්සුම් රෝගය ඉක්මනින් පැතිරිය හැක."]
    }
  },
  tcurl: {
    name: { en: "Possible leaf curl virus", ta: "சாத்தியமான இலைச் சுருட்டை வைரஸ்", si: "කොළ ඇකිලීමේ වෛරසය විය හැක" },
    description: {
      en: "Upward curling and stunting can point to a virus that whiteflies carry from plant to plant.",
      ta: "இலைகள் மேல்நோக்கிச் சுருள்வதும் வளர்ச்சி குன்றுவதும், வெள்ளை ஈக்கள் செடிக்குச் செடி பரப்பும் வைரஸைக் குறிக்கலாம்.",
      si: "කොළ උඩට නැමීම සහ කුරු වීම, සුදු මැස්සන් ශාකයෙන් ශාකයට ගෙන යන වෛරසයක් පෙන්විය හැක."
    },
    tips: {
      en: ["Look under leaves for small white flies.",
           "Use yellow sticky traps to check how many there are.",
           "Remove badly affected young plants early, and do not spray anything unless an Agricultural Instructor advises it."],
      ta: ["இலைகளின் அடியில் சிறிய வெள்ளை ஈக்கள் உள்ளனவா என்று பார்க்கவும்.",
           "எத்தனை உள்ளன என்பதை அறிய மஞ்சள் ஒட்டும் பொறிகளைப் பயன்படுத்தவும்.",
           "மிகவும் பாதிக்கப்பட்ட இளம் செடிகளை முன்கூட்டியே அகற்றவும்; விவசாயப் போதனாசிரியர் பரிந்துரைத்தால் மட்டுமே எதையும் தெளிக்கவும்."],
      si: ["කොළ යට කුඩා සුදු මැස්සන් සිටීදැයි බලන්න.",
           "ඒවා කොපමණ ඇත්දැයි බැලීමට කහ පැහැති ඇලෙන උගුල් භාවිතා කරන්න.",
           "දැඩි ලෙස රෝගී බාල ශාක කලින්ම ඉවත් කරන්න; කෘෂිකර්ම උපදේශකයෙකු නිර්දේශ කළහොත් පමණක් යමක් ඉසින්න."]
    }
  },
  ccurl: {
    name: { en: "Chilli leaf curl", ta: "மிளகாய் இலைச் சுருட்டை", si: "මිරිස් කොළ ඇකිලීම" },
    description: {
      en: "Curled, crinkled leaves can come from a virus carried by whiteflies, or from mite or thrips damage. A plant clinic can tell which.",
      ta: "சுருண்ட, சுருக்கமான இலைகள் வெள்ளை ஈக்கள் பரப்பும் வைரஸாலோ, சிலந்திப்பேன் (mite) அல்லது இலைப்பேன் (thrips) சேதத்தாலோ வரலாம். எது என்பதைத் தாவர மருத்துவ நிலையம் சொல்லும்.",
      si: "ඇකිලුණු, රැලි වූ කොළ සුදු මැස්සන් ගෙන යන වෛරසයකින්, නැතහොත් මයිට් හෝ ත්‍රිප්ස් හානියෙන් ඇති විය හැක. කුමක්දැයි ශාක සායනයට පැවසිය හැක."
    },
    tips: {
      en: ["Bring one curled shoot to a plant clinic in a closed bag.",
           "Look under leaves for whiteflies, thrips or tiny mites.",
           "Remove badly affected plants early and keep weeds down."],
      ta: ["சுருண்ட ஒரு தளிரை மூடிய பையில் தாவர மருத்துவ நிலையத்துக்குக் கொண்டு செல்லவும்.",
           "இலைகளின் அடியில் வெள்ளை ஈக்கள், இலைப்பேன் அல்லது சிறிய சிலந்திப்பேன் உள்ளனவா என்று பார்க்கவும்.",
           "மிகவும் பாதிக்கப்பட்ட செடிகளை முன்கூட்டியே அகற்றி, களைகளைக் கட்டுப்படுத்தவும்."],
      si: ["ඇකිලුණු දලුවක් වසා ඇති මල්ලක දමා ශාක සායනයට ගෙන යන්න.",
           "කොළ යට සුදු මැස්සන්, ත්‍රිප්ස් හෝ කුඩා මයිට් සිටීදැයි බලන්න.",
           "දැඩි ලෙස රෝගී ශාක කලින්ම ඉවත් කර වල් පැළ පාලනය කරන්න."]
    }
  },
  cerco: {
    name: { en: "Cercospora leaf spot", ta: "செர்கோஸ்போரா இலைப் புள்ளி நோய்", si: "සර්කොස්පෝරා කොළ පුල්ලි රෝගය" },
    description: {
      en: "A fungal leaf spot with round marks that have pale grey centres and darker edges.",
      ta: "நடுவில் வெளிர் சாம்பல் நிறமும் ஓரங்களில் கருமையும் கொண்ட வட்டக் குறிகளுடன் வரும் பூஞ்சை இலைப் புள்ளி நோய்.",
      si: "මැද ලා අළු පැහැයක් සහ දාර තද පැහැයක් සහිත රවුම් ලකුණු ඇති දිලීර කොළ පුල්ලි රෝගයකි."
    },
    tips: {
      en: ["Remove the most spotted leaves.",
           "Avoid working in the field while leaves are wet.",
           "Space plants so air can move between rows."],
      ta: ["அதிகப் புள்ளிகள் உள்ள இலைகளை அகற்றவும்.",
           "இலைகள் ஈரமாக இருக்கும்போது வயலில் வேலை செய்வதைத் தவிர்க்கவும்.",
           "வரிசைகளுக்கு இடையே காற்று செல்லும்படி செடிகளுக்கு இடைவெளி விடவும்."],
      si: ["වැඩිම පුල්ලි ඇති කොළ ඉවත් කරන්න.",
           "කොළ තෙත්ව ඇති විට කුඹුරේ වැඩ කිරීමෙන් වළකින්න.",
           "පේළි අතර වාතය ගමන් කළ හැකි ලෙස ශාක අතර පරතරය තබන්න."]
    }
  },
  anthr: {
    name: { en: "Anthracnose of fruit", ta: "பழ அந்த்ராக்னோஸ் நோய்", si: "ගෙඩි ඇන්ත්‍රැක්නෝස් රෝගය" },
    description: {
      en: "A fungal disease that causes dark, sunken spots on chilli fruit.",
      ta: "மிளகாய்ப் பழத்தில் கருமையான, உள்ளமுங்கிய புள்ளிகளை ஏற்படுத்தும் பூஞ்சை நோய்.",
      si: "මිරිස් ගෙඩි මත තද පැහැති, ගිලුණු පුල්ලි ඇති කරන දිලීර රෝගයකි."
    },
    tips: {
      en: ["Pick off and remove infected fruit.",
           "Avoid harvesting when plants are wet.",
           "Use clean seed next season."],
      ta: ["நோய் தாக்கிய பழங்களைப் பறித்து அகற்றவும்.",
           "செடிகள் ஈரமாக இருக்கும்போது அறுவடை செய்வதைத் தவிர்க்கவும்.",
           "அடுத்த பருவத்தில் சுத்தமான விதையைப் பயன்படுத்தவும்."],
      si: ["රෝගී ගෙඩි නෙළා ඉවත් කරන්න.",
           "ශාක තෙත්ව ඇති විට අස්වනු නෙළීමෙන් වළකින්න.",
           "ඊළඟ කන්නයේ පිරිසිදු බීජ භාවිතා කරන්න."]
    }
  },
  none: {
    name: { en: "No clear match", ta: "தெளிவான பொருத்தம் இல்லை", si: "පැහැදිලි ගැලපීමක් නැත" },
    description: {
      en: "The answers do not point to one problem this prototype knows.",
      ta: "உங்கள் பதில்கள் இந்த முன்மாதிரிக்குத் தெரிந்த ஒரு பிரச்சினையைச் சுட்டவில்லை.",
      si: "ඔබේ පිළිතුරු මෙම මූලාකෘතියට හඳුනාගත හැකි එක් ගැටලුවක් පෙන්වන්නේ නැත."
    },
    tips: {
      en: ["Take a fresh sample of the affected plant to the nearest plant clinic.",
           "Note when the marks first appeared and how fast they spread."],
      ta: ["பாதிக்கப்பட்ட செடியின் புதிய மாதிரியை அருகிலுள்ள தாவர மருத்துவ நிலையத்துக்கு எடுத்துச் செல்லவும்.",
           "குறிகள் எப்போது முதலில் தோன்றின, எவ்வளவு வேகமாகப் பரவின என்பதைக் குறித்துக்கொள்ளவும்."],
      si: ["රෝගී ශාකයේ නැවුම් නියැදියක් ආසන්නතම ශාක සායනයට ගෙන යන්න.",
           "ලකුණු මුලින්ම පහළ වූ වේලාව සහ ඒවා පැතිරුණු වේගය සටහන් කරගන්න."]
    }
  }
};
if (typeof module !== "undefined") module.exports = DIAGNOSES;
