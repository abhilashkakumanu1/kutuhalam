// Builds the class notes from curriculum/notes/*.md into two PDFs:
//   dist-docs/student-notes.pdf    student notes only (teacher blocks removed)
//   dist-docs/teacher-edition.pdf  student notes + teacher notes + the session plan
// Usage: npm run notes   (set CHROME_PATH if Chrome is elsewhere)
//
// Notes files are named <SESSION>-<slug>.md, e.g. F4-interest.md. Teacher-only parts
// are wrapped in <div class="teacher"> … </div> (blank lines inside, so Markdown still renders).
// The teacher edition pulls the matching "## <SESSION> · …" section from curriculum/0X-*.md.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { marked } from "marked";
import { baseCss, outDir, printPdf, root, versionLabel } from "./pdf-lib.mjs";

const curDir = path.join(root, "curriculum");
const notesDir = path.join(curDir, "notes");
const tmpDir = path.join(root, "node_modules", ".cache", "notes");
mkdirSync(tmpDir, { recursive: true });

// Session order follows the curriculum chapters: F, M, S, Ma, Geo, G.
const trackOrder = ["F", "M", "S", "Ma", "Geo", "G"];
const parseCode = (f) => {
  const m = f.match(/^([A-Za-z]+)(\d+)-/);
  return m ? { track: m[1], n: Number(m[2]), code: `${m[1]}${m[2]}` } : null;
};
const notes = (existsSync(notesDir) ? readdirSync(notesDir) : [])
  .filter((f) => f.endsWith(".md") && parseCode(f))
  .sort((a, b) => {
    const x = parseCode(a), y = parseCode(b);
    return trackOrder.indexOf(x.track) - trackOrder.indexOf(y.track) || x.n - y.n;
  });

// All "## CODE · Title" sections from the curriculum chapters, keyed by CODE.
const plans = {};
for (const f of readdirSync(curDir).filter((f) => /^\d\d-.*\.md$/.test(f))) {
  const parts = readFileSync(path.join(curDir, f), "utf8").split(/^(?=## )/m);
  for (const p of parts) {
    const m = p.match(/^## ([A-Za-z]+\d+) · /);
    if (m) plans[m[1]] = p.replace(/^## .*\n/, "").replace(/\n---\s*$/, "");
  }
}

const diagramsUrl = pathToFileURL(path.join(notesDir, "diagrams")).href;
const render = (md) =>
  marked
    .parse(md)
    .replace(/src="diagrams\//g, `src="${diagramsUrl}/`)
    .replace(/<table>(\s*<thead>\s*<tr>\s*<th[^>]*>Time<\/th>)/g, '<table class="timed">$1');

function build(edition, file) {
  const teacher = edition === "teacher";
  const sections = notes.map((f) => {
    const { code } = parseCode(f);
    let md = readFileSync(path.join(notesDir, f), "utf8");
    if (!teacher) md = md.replace(/<div class="teacher">[\s\S]*?<\/div>/g, "");
    let html = render(md);
    if (teacher && plans[code]) {
      html += `<div class="teacher plan"><h2>Session plan</h2>${render(plans[code])}</div>`;
    }
    return `<section class="chapter">${html}</section>`;
  });

  const title = teacher ? "Teacher edition" : "Student notes";
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Kutuhalam · ${title}</title>
<style>
${baseCss(`Kutuhalam · ${title}`)}
img { display: block; max-width: 100%; margin: 8pt auto; break-inside: avoid; }
.chapter:first-of-type { break-before: auto; }
.teacher { margin-top: 18pt; padding: 4pt 12pt 10pt; border: 2px dashed var(--chilli); border-radius: 8px; }
.teacher > h2:first-child { background: #fde3d9; border-left-color: var(--chilli); }
.teacher > h2:first-child::after { content: " · teacher only"; font-size: 9pt; font-weight: 600; color: var(--chilli); }
.head { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid var(--ink); padding-bottom: 4pt; margin-bottom: 10pt; font-size: 9pt; color: var(--muted); }
.head b { font-family: Bricolage; font-size: 12pt; color: var(--ink); }
</style></head>
<body>
<div class="head"><span><b>Kutuhalam</b> · ${title}</span><span>kutuhalam.abhilashkakumanu.com · ${versionLabel} · CC BY-SA 4.0</span></div>
${sections.join("\n")}
</body></html>`;

  const htmlPath = path.join(tmpDir, `notes-${edition}.html`);
  writeFileSync(htmlPath, html);
  const out = path.join(outDir, file);
  printPdf(htmlPath, out);
  console.log("Wrote", path.relative(root, out));
}

if (!notes.length) {
  console.log("No notes in curriculum/notes yet; skipping student and teacher editions.");
} else {
  build("student", "student-notes.pdf");
  build("teacher", "teacher-edition.pdf");
}
