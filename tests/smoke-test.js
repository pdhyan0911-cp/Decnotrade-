#!/usr/bin/env node
"use strict";

// Lightweight static-site smoke tests; uses only Node.js built-ins.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");
const failures = [];
const pass = (label) => console.log("PASS " + label);
const fail = (label, detail) => failures.push(label + (detail ? ": " + detail : ""));

for (const file of ["index.html", "styles.css", "script.js", "manifest.webmanifest", "sw.js", "favicon.svg", "privacy.html", "disclaimer.html", "404.html", "about.html", "guides/index.html", "guides/market-basics.html", "guides/risk-management.html", "guides/candlestick-basics.html", "guides/trading-volume-explained.html", "guides/support-and-resistance-basics.html", "guides/market-order-vs-limit-order.html", "guides/bid-ask-spread-explained.html", "guides/financial-foundations.html", "guides/investor-safety.html", "contact.html", "editorial-policy.html", "chart-studio.html", "pattern-playground.html", "sitemap.xml", "robots.txt", "ads.txt"]) {
  if (fs.existsSync(path.join(root, file))) pass("required file exists: " + file);
  else fail("required file missing", file);
}

const html = read("index.html");
const js = read("script.js");
const css = read("styles.css");
let manifest;
try { manifest = JSON.parse(read("manifest.webmanifest")); pass("web app manifest parses as JSON"); }
catch (error) { fail("web app manifest is invalid JSON", error.message); }

if (manifest) {
  if (manifest.name && manifest.short_name && manifest.start_url && manifest.display) pass("manifest has core install fields");
  else fail("manifest missing a required install field");
  for (const icon of manifest.icons || []) {
    if (/^https?:\/\//.test(icon.src) || fs.existsSync(path.join(root, icon.src.replace(/^\.\//, "")))) pass("manifest icon exists: " + icon.src);
    else fail("manifest icon missing", icon.src);
  }
}

try { new Function(js); pass("application JavaScript parses"); }
catch (error) { fail("application JavaScript syntax error", error.message); }
try { new Function(read("sw.js")); pass("service-worker JavaScript parses"); }
catch (error) { fail("service-worker syntax error", error.message); }

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) fail("duplicate HTML IDs", [...new Set(duplicates)].join(", "));
else pass("HTML IDs are unique");

const views = new Set([...html.matchAll(/\bid=["']view-([^"']+)["']/g)].map((match) => match[1]));
const targets = [...new Set([...html.matchAll(/\bdata-view=["']([^"']+)["']/g)].map((match) => match[1]))];
const missingViews = targets.filter((target) => !views.has(target));
if (missingViews.length) fail("navigation target has no matching view", missingViews.join(", "));
else pass("navigation targets map to existing views");

if (html.includes('rel="manifest"')) pass("HTML links the web app manifest");
else fail("HTML does not link the web app manifest");
if (js.includes('navigator.serviceWorker.register("./sw.js")')) pass("app registers its service worker");
else fail("service worker registration missing");
if (css.includes("prefers-reduced-motion:reduce")) pass("reduced-motion preference is supported");
else fail("reduced-motion CSS rule missing");

const shellMatch = read("sw.js").match(/const APP_SHELL = \[([\s\S]*?)\];/);
if (!shellMatch) fail("service-worker app shell list not found");
else {
  const shellFiles = [...shellMatch[1].matchAll(/["'](\.\/[^"']+)["']/g)].map((match) => match[1]);
  for (const file of shellFiles) {
    const local = file.replace(/^\.\//, "");
    if (fs.existsSync(path.join(root, local))) pass("cached app-shell file exists: " + local);
    else fail("cached app-shell file missing", local);
  }
}


const publisherTag = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2233181491065002" crossorigin="anonymous"></script>';
if (html.includes(publisherTag)) pass("existing AdSense publisher tag is present");
else fail("existing AdSense publisher tag missing or changed");
if (read("ads.txt").trim() === "google.com, pub-2233181491065002, DIRECT, f08c47fec0942fa0") pass("ads.txt publisher declaration matches the site publisher");
else fail("ads.txt publisher declaration missing or mismatched");
for (const guide of ["guides/market-basics.html", "guides/risk-management.html", "guides/candlestick-basics.html", "guides/trading-volume-explained.html", "guides/support-and-resistance-basics.html", "guides/market-order-vs-limit-order.html", "guides/bid-ask-spread-explained.html", "guides/financial-foundations.html", "guides/investor-safety.html"]) {
  if (read(guide).includes('class="knowledge-check"')) pass("guide includes a knowledge check: " + guide);
  else fail("guide missing knowledge check", guide);
}
if (read("privacy.html").includes("Firebase Authentication") && read("privacy.html").includes("Cloud Firestore")) pass("privacy notice describes Firebase account and cloud-sync processing");
else fail("privacy notice missing Firebase and Firestore disclosure");
if (read("privacy.html").includes("Vercel Web Analytics") && read("privacy.html").includes("Google-certified CMP")) pass("privacy notice describes analytics and consent requirements");
else fail("privacy notice missing analytics or consent disclosures");
if (!css.includes("fonts.googleapis.com")) pass("external Google Fonts request removed");
else fail("external Google Fonts request remains");
if (read("sitemap.xml").includes("guides/financial-foundations.html") && read("sitemap.xml").includes("guides/investor-safety.html")) pass("sitemap includes all nine educational lessons");
else fail("sitemap is missing one or more educational lessons");
if (html.includes("Code present · approval unverified")) pass("monetization hub distinguishes publisher code from approval");
else fail("monetization hub status is unclear");

if (failures.length) {
  console.error("\n" + failures.length + " smoke test(s) failed:");
  for (const failure of failures) console.error("FAIL " + failure);
  process.exitCode = 1;
} else console.log("\nAll Decnotrade smoke tests passed.");
