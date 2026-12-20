/* Checks that the offline file list (sw.js) matches the real files, and that
   every script that index.html loads is in that list.
   Run with:  node tests/files.test.js */

const fs = require("fs");
const path = require("path");
const { check, finish } = require("./helpers.js");
const root = path.join(__dirname, "..");
const read = function (f) { return fs.readFileSync(path.join(root, f), "utf8"); };

const sw = read("sw.js");
const list = JSON.parse(sw.match(/const FILES = (\[[\s\S]*?\]);/)[1]);

list.filter(function (f) { return f !== "./"; }).forEach(function (f) {
  check("cached file exists: " + f, fs.existsSync(path.join(root, f)));
});

const html = read("index.html");
const refs = [];
let m; const re = /(?:src|href)="([^"#:]+\.(?:js|css|svg|png|webmanifest))"/g;
while ((m = re.exec(html))) refs.push(m[1]);
refs.forEach(function (f) { check("index.html file is cached: " + f, list.indexOf(f) !== -1); });

const manifest = JSON.parse(read("manifest.webmanifest"));
manifest.icons.forEach(function (i) {
  check("manifest icon exists and is cached: " + i.src, fs.existsSync(path.join(root, i.src)) && list.indexOf(i.src) !== -1);
});

check("no external web fonts or scripts (needed for offline use)", !/https?:\/\//.test(html.replace(/<meta[^>]*>/g, "")));
check("cache version is set", /CACHE_VERSION = "pca-v\d+"/.test(sw));

finish();
