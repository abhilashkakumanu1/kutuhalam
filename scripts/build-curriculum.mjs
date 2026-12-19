// Builds public/kutuhalam-curriculum.pdf from curriculum/*.md using headless Chrome.
// Usage: npm run curriculum   (set CHROME_PATH if Chrome is elsewhere)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { marked } from "marked";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "curriculum");
const outPdf = path.join(root, "public", "kutuhalam-curriculum.pdf");
const tmpDir = path.join(root, "node_modules", ".cache", "curriculum");
mkdirSync(tmpDir, { recursive: true });

const font = (p) => pathToFileURL(path.join(root, "node_modules", p)).href;

const files = readdirSync(srcDir)
  .filter((f) => /^\d\d-.*\.md$/.test(f))
  .sort();

const slug = (s) =>
  s
    .replace(/<[^>]+>/g, "")
    .toLowerCase()
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const toc = [];
const used = new Set();
const chapters = files.map((f, i) => {
  let html = marked.parse(readFileSync(path.join(srcDir, f), "utf8"));
  html = html.replace(/<h([12])>(.*?)<\/h\1>/g, (_, level, inner) => {
    let id = slug(inner) || `h-${toc.length}`;
    while (used.has(id)) id += "-x";
    used.add(id);
    toc.push({ level: Number(level), text: inner.replace(/<[^>]+>/g, ""), id });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  html = html.replace(/<table>(\s*<thead>\s*<tr>\s*<th[^>]*>Time<\/th>)/g, '<table class="timed">$1');
  return `<section class="chapter${i === 0 ? " first" : ""}">${html}</section>`;
});

const tocHtml = toc
  .filter((t) => t.level === 1 || (t.level === 2 && /^(F|M|S|Ma|Geo|G)\d|^\d+\./.test(t.text)))
  .map((t) => `<li class="l${t.level}"><a href="#${t.id}">${t.text}</a></li>`)
  .join("\n");

const today = new Date().toISOString().slice(0, 10);

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Kutuhalam · Open Curriculum</title>
<style>
@font-face { font-family: "Bricolage"; src: url("${font("@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2")}") format("woff2"); font-weight: 200 800; }
@font-face { font-family: "Nunito"; src: url("${font("@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2")}") format("woff2"); font-weight: 200 1000; }
@font-face { font-family: "Nunito"; font-style: italic; src: url("${font("@fontsource-variable/nunito/files/nunito-latin-wght-italic.woff2")}") format("woff2"); font-weight: 200 1000; }
@font-face { font-family: "Noto Sans Telugu"; src: url("${font("@fontsource/noto-sans-telugu/files/noto-sans-telugu-telugu-700-normal.woff2")}") format("woff2"); font-weight: 700; }
:root { --ink:#1f1a2e; --paper:#fff6e6; --turmeric:#f6b40e; --chilli:#e2552d; --leaf:#2f8f4e; --muted:#5b5468; }
@page { size: A4; margin: 18mm 16mm 20mm; @bottom-center { content: "Kutuhalam · Open Curriculum · " counter(page); font: 8pt Nunito, sans-serif; color: #5b5468; } }
@page :first { @bottom-center { content: none; } }
* { box-sizing: border-box; }
body { font-family: Nunito, "Noto Sans Telugu", sans-serif; color: var(--ink); font-size: 10.2pt; line-height: 1.5; margin: 0; }
h1, h2, h3, h4 { font-family: Bricolage, Nunito, sans-serif; line-height: 1.15; letter-spacing: -0.01em; break-after: avoid; }
h1 { font-size: 24pt; margin: 0 0 6pt; padding-bottom: 6pt; border-bottom: 3px solid var(--ink); }
h2 { font-size: 15pt; margin: 20pt 0 6pt; padding: 5pt 8pt; background: var(--paper); border-left: 6px solid var(--turmeric); border-radius: 4px; }
h3 { font-size: 12pt; margin: 14pt 0 4pt; }
.chapter { break-before: page; }
p { margin: 5pt 0; }
a { color: var(--ink); }
strong { font-weight: 800; }
table { width: 100%; border-collapse: collapse; margin: 8pt 0; font-size: 9.2pt; break-inside: auto; }
tr { break-inside: avoid; }
th, td { border: 1px solid #cfc6b6; padding: 4pt 6pt; vertical-align: top; text-align: left; }
table.timed td:first-child { white-space: nowrap; width: 1%; }
th { background: #f7ead2; font-family: Bricolage, sans-serif; font-weight: 700; }
code { font-family: ui-monospace, Menlo, monospace; font-size: 8.6pt; background: #f4efe6; padding: 0 2pt; border-radius: 3px; }
pre { background: #1f1a2e; color: #fff6e6; padding: 8pt 10pt; border-radius: 6px; font-size: 8pt; line-height: 1.4; white-space: pre-wrap; }
pre code { background: none; color: inherit; padding: 0; }
blockquote { margin: 8pt 0; padding: 6pt 10pt; background: #dcf1e2; border-left: 5px solid var(--leaf); border-radius: 4px; }
ul, ol { padding-left: 16pt; margin: 4pt 0; }
li { margin: 2pt 0; }
hr { border: 0; border-top: 2px dashed #cfc6b6; margin: 14pt 0; }
input[type=checkbox] { margin-right: 4pt; }
.cover { height: 255mm; display: flex; flex-direction: column; justify-content: center; background: var(--paper); border: 3px solid var(--ink); border-radius: 18px; padding: 24mm 18mm; box-shadow: 8px 8px 0 var(--ink); }
.cover h1 { font-size: 54pt; border: 0; margin: 0; padding: 0; }
.cover .te { font-family: "Noto Sans Telugu", Nunito; font-weight: 700; color: var(--chilli); font-size: 26pt; margin-top: 6pt; }
.cover .tag { font-family: Bricolage; font-weight: 800; font-size: 20pt; margin-top: 16pt; background: linear-gradient(transparent 60%, var(--turmeric) 60%, var(--turmeric) 92%, transparent 92%); display: inline; }
.cover .meta { margin-top: 26pt; font-size: 12pt; color: var(--muted); }
.cover .lic { margin-top: auto; font-size: 9pt; color: var(--muted); }
.toc { break-before: page; }
.toc ol { list-style: none; padding: 0; columns: 2; column-gap: 14mm; }
.toc li { break-inside: avoid; }
.toc li.l1 { font-family: Bricolage; font-weight: 800; margin-top: 8pt; }
.toc li.l2 { padding-left: 10pt; font-size: 9.2pt; }
.toc a { text-decoration: none; }
</style></head>
<body>
<div class="cover">
  <h1>Kutuhalam</h1>
  <div class="te">కుతూహలం · “curiosity”</div>
  <div style="margin-top:16pt"><span class="tag">Mental models for a well-rounded mind.</span></div>
  <div class="meta">
    <strong>Open curriculum</strong>: the full teaching document<br>
    3 months · 12 weeks · ~42 hours · Class 9 &amp; 10 (adaptable for Class 8)<br>
    Finance · Mechatronics · Science · Math · Geography · Grow · Reading · Speaking
  </div>
  <div class="lic">
    kutuhalam.abhilashkakumanu.com · Version ${today}<br>
    Licensed under Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0).
    Share and adapt freely, with credit, under the same license.
  </div>
</div>
<nav class="toc"><h1>Contents</h1><ol>${tocHtml}</ol></nav>
${chapters.join("\n")}
</body></html>`;

const htmlPath = path.join(tmpDir, "curriculum.html");
writeFileSync(htmlPath, html);

const candidates = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);
const chrome = candidates.find((c) => existsSync(c));
if (!chrome) {
  console.error("Chrome not found. Set CHROME_PATH. HTML written to", htmlPath);
  process.exit(1);
}

execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--allow-file-access-from-files",
    "--virtual-time-budget=5000",
    `--print-to-pdf=${outPdf}`,
    pathToFileURL(htmlPath).href,
  ],
  { stdio: "inherit" },
);
console.log("Wrote", path.relative(root, outPdf));
