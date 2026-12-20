# PlantClinic Assist (prototype)

A clickable, mobile-first web prototype for smallholder paddy and vegetable farmers in Sri Lanka.
It was built for the module HDIT 21143 Emerging Technologies (group project, ICST).

**Live prototype:** https://asra2003878.github.io/plantclinic-assist/

## What it does
1. The farmer picks a crop (paddy, tomato or chilli).
2. The farmer can add a leaf photo (optional): "Take a photo" or "Choose from gallery".
3. The farmer describes the marks on the leaf and says whether new leaves are being marked within 3 days.
4. The app shows a likely problem, integrated pest management (IPM) advice, six pesticide safety pictograms, a reminder to show the result to an Agricultural Instructor or plant clinic, and a one-card summary that can be printed or saved as PDF.

The whole interface (screens, symptom descriptions, problems, advice, safety reminders) works in English, Tamil and Sinhala.

## Scope and limits (please read)
- The diagnosis is **rule-based and simulated**. The crop and the chosen symptom are looked up in a table (`data/crops.js`). It is not an AI model.
- The photo is only a preview on the result screen. It is **not analysed and not uploaded**.
- After the first visit the app files are stored on the phone (`sw.js`), so the app opens without internet. This has been checked in a desktop browser with the automated test. It has **not yet been tested on real phones in the field**.
- Only three crops are covered. The English advice has **not** been reviewed by an Agricultural Instructor, and the Tamil and Sinhala wording has **not** been reviewed by native speakers.
- No pesticide product names and no doses are given, on purpose.

## Project structure
```
plantclinic-assist/
├── index.html              Page shell, loads the files below
├── manifest.webmanifest    Lets the phone "Add to home screen" as an app
├── sw.js                   Service worker: stores the app files for offline use
├── package.json            Defines "npm test"
├── css/style.css           All styling (mobile first, light/dark mode, print layout)
├── data/                   Content tables (plain data, no logic)
│   ├── translations.js     English, Tamil, Sinhala interface labels
│   ├── crops.js            Crops, symptom options (3 languages) and the diagnosis each points to
│   ├── diagnoses.js        Problem names, descriptions and IPM advice (3 languages)
│   └── safety.js           Six safety reminders (3 languages)
├── js/
│   ├── storage.js          Local history of the last five checks (ids + date only)
│   ├── triage.js           The rule lookup (crop + symptom -> diagnosis) and urgency flag
│   └── app.js              Screens, state, events, navigation, offline badge
├── assets/                 favicon.svg, icon.svg (source of the app icons)
├── icons/                  App icons (192, 512, maskable)
├── tests/                  triage, i18n, storage, files (node) and e2e.playwright.js (browser)
└── docs/                   triage-rules.md, test-log-template.md
```

## Run it
- **Online:** open the live link above. On Android Chrome use menu > "Add to Home screen" or "Install app".
- **On your computer:** `index.html` opens by double-click, but offline storage only works through a web address (GitHub Pages or `npx serve .`).
- **Automated checks:** install Node.js, then run `npm test`.
- **Browser check (optional):** `npm i -D playwright`, `npx playwright install chromium`, then `node tests/e2e.playwright.js`.

## Publish with GitHub Pages
Repository **Settings > Pages > Deploy from a branch > main > / (root) > Save**.
When you change any file, also raise `CACHE_VERSION` in `sw.js` (for example `pca-v3`) so phones pick up the new files.

## Privacy
Nothing leaves the phone. The history stores only the crop id, the problem id, whether it was urgent and the date, and can be cleared from the home screen.

## Version history
- **v2.0** Full Tamil and Sinhala content, offline use (service worker, manifest, icons), separate camera and gallery buttons, phone Back button support, focus and screen-reader announcements, history shown in the selected language, print/PDF summary, no external fonts, more tests.
- **v1.1** Reorganised the single `index.html` into separate files (no change in behaviour).
- **v1.0** Single-file prototype.

## AI assistance
The code was drafted and reorganised with an AI assistant (Claude). See the AI Usage Declaration in the group report for how the output was checked.

## Group
HDIT 21143 Emerging Technologies: M.S. Aqeela, M.N. Hafsa, J.F. Zulaikha, A.F. Asra, N.F. Nimna.
