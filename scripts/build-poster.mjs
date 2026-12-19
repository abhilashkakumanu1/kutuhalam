// Builds the printable A4 poster (PDF, vector, scales cleanly to A3) and a PNG for WhatsApp.
// Usage: npm run poster   (set CHROME_PATH if Chrome is elsewhere)
// Output: poster/kutuhalam-poster-a4.pdf, poster/kutuhalam-poster.png
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import QRCode from "qrcode";

const SITE_URL = "https://kutuhalam.abhilashkakumanu.com";
const DISPLAY_URL = "kutuhalam.abhilashkakumanu.com";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "poster");
const tmpDir = path.join(root, "node_modules", ".cache", "poster");
mkdirSync(outDir, { recursive: true });
mkdirSync(tmpDir, { recursive: true });
const font = (p) => pathToFileURL(path.join(root, "node_modules", p)).href;

// Error correction "M" survives smudges/creases; margin 0 because the card adds its own quiet zone.
const qrSvg = await QRCode.toString(SITE_URL, {
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 0,
  color: { dark: "#1f1a2e", light: "#ffffff" },
});

const ink = "#1f1a2e";
const g = (inner) =>
  `<svg viewBox="0 0 64 64" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const icons = {
  coin: g(`<circle cx="32" cy="32" r="22" fill="#f6b40e"/><circle cx="32" cy="32" r="16"/><path d="M25 24h14M25 30h14M27 24c8 0 8 12 0 12h-2l12 10"/>`),
  gear: g(`<path d="M29 6h6l1 7 5 2 6-4 4 4-4 6 2 5 7 1v6l-7 1-2 5 4 6-4 4-6-4-5 2-1 7h-6l-1-7-5-2-6 4-4-4 4-6-2-5-7-1v-6l7-1 2-5-4-6 4-4 6 4 5-2z" fill="#e2552d"/><circle cx="32" cy="32" r="8" fill="#fff6e6"/>`),
  flask: g(`<path d="M25 8h14M27 8v16L13 50a4 4 0 0 0 4 6h30a4 4 0 0 0 4-6L37 24V8" fill="#fff"/><path d="M19 40h26l6 10a4 4 0 0 1-4 6H17a4 4 0 0 1-4-6z" fill="#0e7c86"/><circle cx="28" cy="47" r="2" fill="#fff"/>`),
  pi: g(`<rect x="8" y="8" width="48" height="48" rx="12" fill="#4b3fa8"/><path d="M18 24c2-3 5-4 8-4h22M26 20v28M40 20v22c0 4 2 6 6 5" stroke="#fff" stroke-width="3.5"/>`),
  globe: g(`<circle cx="32" cy="32" r="22" fill="#cfe8f3"/><path d="M22 20c4 0 6 3 5 7-1 3 3 5 6 5s4 4 2 7-1 7-4 9c-6-2-12-8-13-15s0-10 4-13z" fill="#2f8f4e"/><path d="M40 14c4 1 9 5 11 10-4 1-7 0-9-3s-3-5-2-7z" fill="#2f8f4e"/>`),
  sprout: g(`<path d="M16 40h32l-4 18H20z" fill="#e2552d"/><path d="M14 40h36M32 40V22"/><path d="M32 28c-10 0-14-6-14-12 8 0 14 4 14 12z" fill="#2f8f4e"/><path d="M32 24c0-8 6-12 14-12 0 7-5 12-14 12z" fill="#57b26f"/>`),
  book: g(`<path d="M32 16c-6-4-14-5-22-4v38c8-1 16 0 22 4 6-4 14-5 22-4V12c-8-1-16 0-22 4z" fill="#fff"/><path d="M32 16v38"/><path d="M10 12c8-1 16 0 22 4v38c-6-4-14-5-22-4z" fill="#f6b40e"/><path d="M38 24h10M38 31h10M38 38h7"/>`),
  mic: g(`<rect x="22" y="6" width="20" height="32" rx="10" fill="#e2552d"/><path d="M14 30c0 10 8 18 18 18s18-8 18-18M32 48v10M22 58h20M22 18h8M22 26h8"/>`),
  bulb: g(`<path d="M32 6a18 18 0 0 0-10 33c2 2 3 4 3 7h14c0-3 1-5 3-7A18 18 0 0 0 32 6z" fill="#f6b40e"/><path d="M25 52h14M27 58h10M32 46V32l-5-5M32 32l5-5"/>`),
};

const tracks = [
  ["coin", "Finance", "Budget, invest a paper ₹1 lakh, spot online scams", "#fff1c7"],
  ["gear", "Robotics", "Build and race a line-following robot", "#fde0d6"],
  ["flask", "Science lab", "Egg-drop challenge, DNA from a banana", "#d5eef0"],
  ["pi", "Math intuition", "See why πr² works; estimate anything", "#e5e2fb"],
  ["globe", "Geography", "Maps, the Krishna delta, supply chains", "#e6f4fa"],
  ["sprout", "Grow", "Grow your own crop from seed to harvest", "#dcf1e2"],
];

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Kutuhalam poster</title>
<style>
@font-face { font-family: "Bricolage"; src: url("${font("@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2")}") format("woff2"); font-weight: 200 800; }
@font-face { font-family: "Nunito"; src: url("${font("@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2")}") format("woff2"); font-weight: 200 1000; }
@font-face { font-family: "Telugu"; src: url("${font("@fontsource/noto-sans-telugu/files/noto-sans-telugu-telugu-700-normal.woff2")}") format("woff2"); font-weight: 700; }
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 210mm; height: 297mm; }
body { font-family: Nunito, sans-serif; color: ${ink}; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
/* 9mm white margin so home/shop printers never crop the design */
.sheet { position: absolute; inset: 9mm; background: #fff6e6; border: 1.2mm solid ${ink}; border-radius: 7mm; overflow: hidden;
  background-image: radial-gradient(rgba(31,26,46,.12) .45mm, transparent .45mm); background-size: 6mm 6mm; padding: 10mm 12mm 9mm; display: flex; flex-direction: column; }
.sheet > * { flex-shrink: 0; }
.badge { align-self: flex-start; background: #2f8f4e; color: #fff; font-weight: 800; font-size: 11pt; padding: 1.6mm 4mm; border-radius: 99px; border: .7mm solid ${ink}; box-shadow: 1mm 1mm 0 ${ink}; }
h1 { font-family: Bricolage; font-weight: 800; font-size: 62pt; line-height: .95; letter-spacing: -1.5pt; margin-top: 4mm; }
.te { margin-top: 2mm; font-size: 17pt; color: #5b5468; }
.te b { font-family: Telugu; color: #e2552d; font-size: 25pt; margin-right: 3mm; }
.tag { margin-top: 4mm; font-family: Bricolage; font-weight: 800; font-size: 22pt; line-height: 1.15; }
.tag span { background: linear-gradient(transparent 58%, #f6b40e 58%, #f6b40e 92%, transparent 92%); }
.lede { margin-top: 3mm; font-size: 12pt; line-height: 1.38; }
.art { position: absolute; top: 37mm; right: 11mm; width: 46mm; height: 46mm; }
.art .card { position: absolute; inset: 7mm; background: #f6b40e; border: .9mm solid ${ink}; border-radius: 9mm; transform: rotate(5deg); box-shadow: 1.6mm 1.6mm 0 ${ink}; }
.art .i { position: absolute; width: 16mm; filter: drop-shadow(.8mm .8mm 0 ${ink}); }
.tracks { margin-top: 5mm; display: grid; grid-template-columns: 1fr 1fr; gap: 2.8mm 3.5mm; }
.t { display: flex; align-items: center; gap: 3mm; border: .7mm solid ${ink}; border-radius: 4mm; padding: 2mm 3mm; box-shadow: 1mm 1mm 0 ${ink}; }
.t svg { width: 11mm; height: 11mm; flex: none; }
.t h3 { font-family: Bricolage; font-weight: 800; font-size: 12.5pt; line-height: 1.1; }
.t p { font-size: 9.5pt; line-height: 1.25; margin-top: .6mm; }
.plus { margin-top: 3mm; display: flex; align-items: center; gap: 3mm; font-size: 11pt; font-weight: 700; }
.plus svg { width: 9mm; height: 9mm; }
.facts { margin-top: 4mm; display: grid; grid-template-columns: repeat(4, 1fr); border: .7mm solid ${ink}; border-radius: 4mm; background: #fff; overflow: hidden; }
.facts div { padding: 2.6mm 3mm; border-left: .5mm solid ${ink}; }
.facts div:first-child { border-left: 0; }
.facts small { display: block; font-size: 7.5pt; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: #5b5468; }
.facts strong { font-family: Bricolage; font-size: 13pt; line-height: 1.15; display: block; margin-top: .5mm; }
.facts em { font-style: normal; font-size: 9pt; color: #5b5468; }
.bottom { margin-top: auto; padding-top: 3mm; display: flex; gap: 6mm; align-items: stretch; }
.promise { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 2mm; }
.promise .big { font-family: Bricolage; font-weight: 800; font-size: 17pt; line-height: 1.15; }
.promise .big span { color: #e2552d; }
.promise p { font-size: 10.5pt; line-height: 1.35; }
.promise .fee { font-weight: 800; }
.qr { width: 57mm; background: #fff; border: .9mm solid ${ink}; border-radius: 5mm; box-shadow: 1.8mm 1.8mm 0 ${ink}; padding: 4.5mm 4.5mm 3mm; text-align: center; }
.qr .code { width: 46mm; height: 46mm; margin: 0 auto; }
.qr .code svg { width: 100%; height: 100%; display: block; }
.qr .scan { font-family: Bricolage; font-weight: 800; font-size: 14pt; margin-top: 2.5mm; background: #e2552d; color: #fff; border-radius: 99px; padding: 1mm 0; }
.qr .url { font-size: 7.6pt; font-weight: 700; margin-top: 1.8mm; white-space: nowrap; letter-spacing: -.1pt; }
</style></head><body>
<div class="sheet">
  <div class="art">
    <div class="card"></div>
    <div class="i" style="left:0;top:0;transform:rotate(-8deg)">${icons.coin}</div>
    <div class="i" style="right:0;top:2mm">${icons.gear}</div>
    <div class="i" style="left:2mm;bottom:0;transform:rotate(6deg)">${icons.flask}</div>
    <div class="i" style="right:0;bottom:0">${icons.sprout}</div>
  </div>
  <div class="badge">Class 9 &amp; 10 · Vijayawada · In person</div>
  <h1>Kutuhalam</h1>
  <div class="te"><b>కుతూహలం</b>Telugu for “curiosity”</div>
  <div class="tag"><span>Mental models for a</span><br><span>well-rounded mind.</span></div>
  <p class="lede">A 3-month, hands-on boot camp. Thinking tools from many subjects,<br>used across all of them.</p>
  <div class="tracks">
    ${tracks
      .map(([ic, name, line, bg]) => `<div class="t" style="background:${bg}">${icons[ic]}<div><h3>${name}</h3><p>${line}</p></div></div>`)
      .join("")}
  </div>
  <div class="plus">${icons.book}<span>Plus: reading circle · guest speakers · stage time · demo day with parents</span>${icons.mic}</div>
  <div class="facts">
    <div><small>Length</small><strong>3 months</strong><em>12 weeks · ~42 hrs</em></div>
    <div><small>When</small><strong>Wed + Sat</strong><em>1.5 hrs + 2 hrs</em></div>
    <div><small>Batch</small><strong>25–30</strong><em>teams of 5</em></div>
    <div><small>Materials</small><strong>Self-sourced</strong><em>finding them is part of it</em></div>
  </div>
  <div class="bottom">
    <div class="promise">
      <div class="big">No marks. No exams.<br><span>Made to sit beside school.</span></div>
      <p>Students build, grow, explain and present real projects: a robot, a crop, a mini-business, a science exhibit.</p>
      <p class="fee">Fee: ₹6,000 for the full program (first batch), or two instalments of ₹3,000. Materials bought separately, with weekly guidance.</p>
    </div>
    <div class="qr">
      <div class="code">${qrSvg}</div>
      <div class="scan">Scan to register</div>
      <div class="url">${DISPLAY_URL}</div>
    </div>
  </div>
</div>
</body></html>`;

const htmlPath = path.join(tmpDir, "poster.html");
writeFileSync(htmlPath, html);

const chrome = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((c) => c && existsSync(c));
if (!chrome) {
  console.error("Chrome not found. Set CHROME_PATH. HTML written to", htmlPath);
  process.exit(1);
}
const url = pathToFileURL(htmlPath).href;
const common = ["--headless=new", "--disable-gpu", "--allow-file-access-from-files", "--virtual-time-budget=5000", "--hide-scrollbars"];
const pdf = path.join(outDir, "kutuhalam-poster-a4.pdf");
const png = path.join(outDir, "kutuhalam-poster.png");
execFileSync(chrome, [...common, "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, url], { stdio: "ignore" });
// A4 at 96 dpi = 794 × 1123 CSS px; scale 2 for a crisp phone image
execFileSync(chrome, [...common, "--window-size=794,1123", "--force-device-scale-factor=2", `--screenshot=${png}`, url], { stdio: "ignore" });
console.log("Wrote", path.relative(root, pdf), "and", path.relative(root, png));
