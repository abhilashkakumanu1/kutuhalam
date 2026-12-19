// Builds dist-docs/curriculum.pdf from curriculum/*.md using headless Chrome.
// Usage: npm run curriculum   (set CHROME_PATH if Chrome is elsewhere)
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { baseCss, outDir, printPdf, root, versionLabel } from "./pdf-lib.mjs";

const srcDir = path.join(root, "curriculum");
const outPdf = path.join(outDir, "curriculum.pdf");
const tmpDir = path.join(root, "node_modules", ".cache", "curriculum");
mkdirSync(tmpDir, { recursive: true });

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


const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Kutuhalam · Open Curriculum</title>
<style>
${baseCss("Kutuhalam · Open Curriculum")}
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
    3 months · 12 weeks · ~42 hours · Class 8–10<br>
    Finance · Mechatronics · Science · Math · Geography · Grow · Reading · Speaking
  </div>
  <div class="lic">
    kutuhalam.abhilashkakumanu.com · ${versionLabel}<br>
    Licensed under Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0).
    Share and adapt freely, with credit, under the same license.
  </div>
</div>
<nav class="toc"><h1>Contents</h1><ol>${tocHtml}</ol></nav>
${chapters.join("\n")}
</body></html>`;

const htmlPath = path.join(tmpDir, "curriculum.html");
writeFileSync(htmlPath, html);

printPdf(htmlPath, outPdf);
console.log("Wrote", path.relative(root, outPdf));
