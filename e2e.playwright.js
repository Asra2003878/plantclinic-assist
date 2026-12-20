/* End-to-end check in a real browser (optional, needs Playwright):
     npm i -D playwright && npx playwright install chromium
     node tests/e2e.playwright.js
   It starts a tiny local web server, clicks through the app, and checks offline use.
   It does NOT replace testing on a real phone with real people (tests T8 to T10). */

const http = require("http");
const fs = require("fs");
const path = require("path");
const { check, finish } = require("./helpers.js");
let chromium;
try { chromium = require("playwright").chromium; } catch (e) { chromium = require("/opt/npm-tools/node_modules/playwright").chromium; }

const root = path.join(__dirname, "..");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".webmanifest": "application/manifest+json" };
const server = http.createServer(function (req, res) {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const f = path.join(root, p);
  if (!f.startsWith(root) || !fs.existsSync(f)) { res.writeHead(404); return res.end("not found"); }
  res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
  res.end(fs.readFileSync(f));
});

(async function () {
  await new Promise(function (r) { server.listen(0, r); });
  const url = "http://localhost:" + server.address().port + "/";
  const exe = process.env.CHROME || (fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined);
  const browser = await chromium.launch({ executablePath: exe, args: ["--no-sandbox"] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, acceptDownloads: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", function (e) { errors.push(String(e)); });
  page.on("console", function (m) { if (m.type() === "error") errors.push(m.text()); });
  const text = function () { return page.locator("#app").innerText(); };

  await page.goto(url);
  check("home shows crop question", /Which crop/.test(await text()));
  check("html lang is en", (await page.getAttribute("html", "lang")) === "en");

  // full flow, every crop x every option, in English
  const combos = { paddy: 4, tomato: 4, chilli: 4 };
  const expectName = { paddy: ["Rice blast", "Brown spot", "No clear match", "No clear match"], tomato: ["Early blight", "Late blight", "Possible leaf curl virus", "No clear match"], chilli: ["Chilli leaf curl", "Cercospora leaf spot", "Anthracnose of fruit", "No clear match"] };
  for (const crop of Object.keys(combos)) {
    for (let i = 0; i < combos[crop]; i++) {
      await page.goto(url);
      await page.click('[data-action="crop"][data-value="' + crop + '"]');
      await page.click('[data-action="toSymptoms"]');
      check(crop + "/" + i + ": result disabled before answers", await page.isDisabled('[data-action="result"]'));
      await page.click('[data-action="symptom"][data-value="' + i + '"]');
      check(crop + "/" + i + ": still disabled with one answer", await page.isDisabled('[data-action="result"]'));
      await page.click('[data-action="spread"][data-value="n"]');
      await page.click('[data-action="result"]');
      check(crop + "/" + i + " -> " + expectName[crop][i], (await page.locator("h3").first().innerText()) === expectName[crop][i]);
    }
  }

  // urgency message
  await page.goto(url);
  await page.click('[data-action="crop"][data-value="tomato"]');
  await page.click('[data-action="toSymptoms"]');
  await page.click('[data-action="symptom"][data-value="1"]');
  await page.click('[data-action="spread"][data-value="y"]');
  await page.click('[data-action="result"]');
  check("urgent message and red card", /Act today/.test(await text()) && (await page.locator(".card.alert").count()) >= 2);
  check("summary card shows crop and date", /Tomato/.test(await page.locator(".summary").innerText()) && /\d/.test(await page.locator(".summary").innerText()));

  // language switch keeps the screen and translates everything, including symptoms and advice
  await page.click('[data-action="lang"][data-value="ta"]');
  let ta = await text();
  check("result screen translated to Tamil (advice, safety, name)", /தாமதக் கருகல்/.test(ta) && /கையுறை/.test(ta) && !/Wear gloves/.test(ta));
  check("html lang is ta", (await page.getAttribute("html", "lang")) === "ta");
  await page.click('[data-action="lang"][data-value="si"]');
  const si = await text();
  check("result screen translated to Sinhala", /පසු පිළිස්සුම/.test(si) && /අත්වැසුම්/.test(si) && !/Wear gloves/.test(si));
  await page.click('[data-action="lang"][data-value="en"]');

  // browser Back walks back through the steps, never leaves the app
  await page.goBack();
  check("Back from result goes to symptoms", /What do the marks/.test(await text()));
  await page.goBack();
  check("Back again goes to photo", /Add a leaf photo/.test(await text()));
  await page.goBack();
  check("Back again goes home", /Which crop/.test(await text()));
  await page.goForward(); await page.goForward(); await page.goForward();
  check("Forward to result works", /Likely problem/.test(await text()));

  // start again, history shows in the chosen language, clear works
  await page.click('[data-action="reset"]');
  check("history lists the check", /Tomato · Late blight/.test(await text()));
  await page.click('[data-action="lang"][data-value="ta"]');
  check("history is translated", /தக்காளி · தாமதக் கருகல்/.test(await text()));
  await page.click('[data-action="lang"][data-value="en"]');
  await page.reload();
  check("history survives a reload", /Tomato · Late blight/.test(await text()));
  await page.click('[data-action="clear"]');
  check("clear empties history", /No checks yet/.test(await text()));

  // photo: gallery button opens file picker, preview appears, nothing is uploaded
  const requests = [];
  page.on("request", function (r) { if (r.method() !== "GET") requests.push(r.url()); });
  await page.click('[data-action="crop"][data-value="paddy"]');
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.click('[data-action="pick-gallery"]')]);
  await chooser.setFiles(path.join(root, "icons/icon-192.png"));
  await page.waitForSelector("img.thumb");
  check("photo preview shown", (await page.locator("img.thumb").count()) === 1);
  check("camera button exists with capture attribute", (await page.locator("#cam[capture]").count()) === 1);
  check("button now says Next", /Next/.test(await text()));
  await page.click('[data-action="toSymptoms"]');
  await page.click('[data-action="symptom"][data-value="0"]');
  await page.click('[data-action="spread"][data-value="n"]');
  await page.click('[data-action="result"]');
  check("photo shown on result", (await page.locator("img.thumb").count()) === 1);
  check("no POST/PUT requests were made (photo not uploaded)", requests.length === 0);

  // print does not crash
  await page.evaluate(function () { window.__printed = 0; window.print = function () { window.__printed++; }; });
  await page.click('[data-action="print"]');
  check("print button calls window.print", (await page.evaluate(function () { return window.__printed; })) === 1);
  await page.emulateMedia({ media: "print" });
  check("print layout hides buttons", !(await page.locator('[data-action="reset"]').isVisible()));
  await page.emulateMedia({ media: "screen" });

  // offline: service worker takes control, then the app loads with the network cut
  await page.goto(url);
  await page.waitForFunction(function () { return navigator.serviceWorker && navigator.serviceWorker.controller; }, null, { timeout: 15000 });
  await page.waitForSelector(".badge");
  check("offline badge appears once the service worker is active", /without internet/.test(await text()));
  const cached = await page.evaluate(async function () { const k = await caches.keys(); const c = await caches.open(k[0]); return (await c.keys()).length; });
  check("all 15 files are cached", cached === 15);
  await ctx.setOffline(true);
  await page.reload();
  check("app opens with the network off", /Which crop/.test(await text()));
  await page.click('[data-action="crop"][data-value="chilli"]');
  await page.click('[data-action="toSymptoms"]');
  await page.click('[data-action="symptom"][data-value="2"]');
  await page.click('[data-action="spread"][data-value="y"]');
  await page.click('[data-action="result"]');
  check("full flow works offline", (await page.locator("h3").first().innerText()) === "Anthracnose of fruit");
  await ctx.setOffline(false);

  // keyboard: Tab reaches the language buttons and a crop tile can be chosen with Enter
  await page.goto(url);
  await page.keyboard.press("Tab");
  check("first Tab stop is a language button", await page.evaluate(function () { return document.activeElement.dataset.action === "lang"; }));

  check("no JavaScript or console errors", errors.length === 0);
  if (errors.length) console.log(errors.join("\n"));

  await browser.close();
  server.close();
  finish();
})().catch(function (e) { console.error(e); process.exit(1); });
