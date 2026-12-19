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

// Session order follows the curriculum chapters, then rituals (R) and projects (P).
const tracks = {
  F: { name: "Finance", tool: "Compounding and trade-offs" },
  M: { name: "Mechatronics", tool: "Systems and feedback loops" },
  S: { name: "Science lab", tool: "Hypothesis → test → observe" },
  Ma: { name: "Math intuition", tool: "See it, then prove it" },
  Geo: { name: "Geography", tool: "Maps and connections" },
  G: { name: "Grow", tool: "Patience and small daily steps" },
  R: { name: "Rituals: speaking, reading, discussing", tool: "Listen, then speak" },
  P: { name: "Projects and demo day", tool: "Show what you learned" },
};
const trackOrder = Object.keys(tracks);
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

const titleOf = (md) => (md.match(/^# (.+)$/m) || [, "Untitled"])[1];
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function build(edition, file) {
  const teacher = edition === "teacher";
  const title = teacher ? "Teacher edition" : "Student notes";
  const toc = [];
  const body = [];
  let current = null;
  for (const f of notes) {
    const { code, track } = parseCode(f);
    let md = readFileSync(path.join(notesDir, f), "utf8");
    if (track !== current) {
      current = track;
      const t = tracks[track] || { name: track, tool: "" };
      const id = `track-${slug(track)}`;
      toc.push(`<li class="l1"><a href="#${id}">${t.name}</a></li>`);
      body.push(`<section class="divider" id="${id}"><p class="kicker">Track</p><h1>${t.name}</h1><p class="tool">Thinking tool: <strong>${t.tool}</strong></p></section>`);
    }
    const id = `s-${slug(code)}`;
    toc.push(`<li class="l2"><a href="#${id}">${titleOf(md)}</a></li>`);
    if (!teacher) md = md.replace(/<div class="teacher">[\s\S]*?<\/div>/g, "");
    let html = render(md).replace(/<h1>/, `<h1 id="${id}">`);
    if (teacher && plans[code]) {
      html += `<div class="teacher plan"><h2>Session plan</h2>${render(plans[code])}</div>`;
    }
    body.push(`<section class="chapter">${html}</section>`);
  }

  const howTo = teacher
    ? `<p>This edition has three layers for every session:</p>
       <ol><li><strong>Student notes</strong>: what students read, before or after class. They also work as your script.</li>
       <li><strong>Teacher notes</strong> (dashed red box): answers, background, misconceptions, sensitivities and sources.</li>
       <li><strong>Session plan</strong> (dashed red box): the minute-by-minute plan from the curriculum.</li></ol>
       <p>Numbers in the notes were computed and checked; facts that can change (rates, limits, rules) are marked "check before class" in the teacher notes.</p>`
    : `<p>Every session's notes start with a <strong>Before class</strong> question and end with a five-line <strong>Recap</strong>, so you can read them before class, after class, or both.</p>
       <p>Each set of notes has key words, a "Try this at home" activity and "Check yourself" questions. No homework is collected: these are for you.</p>`;

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Kutuhalam · ${title}</title>
<style>
${baseCss(`Kutuhalam · ${title}`)}
img { display: block; max-width: 100%; margin: 8pt auto; break-inside: avoid; }
.teacher { margin-top: 18pt; padding: 4pt 12pt 10pt; border: 2px dashed var(--chilli); border-radius: 8px; }
.teacher > h2:first-child { background: #fde3d9; border-left-color: var(--chilli); }
.teacher > h2:first-child::after { content: " · teacher only"; font-size: 9pt; font-weight: 600; color: var(--chilli); }
.cover { height: 255mm; display: flex; flex-direction: column; justify-content: center; background: var(--paper); border: 3px solid var(--ink); border-radius: 18px; padding: 24mm 18mm; box-shadow: 8px 8px 0 var(--ink); }
.cover h1 { font-size: 50pt; border: 0; margin: 0; padding: 0; }
.cover .te { font-family: "Noto Sans Telugu", Nunito; font-weight: 700; color: var(--chilli); font-size: 24pt; margin-top: 6pt; }
.cover .ed { font-family: Bricolage; font-weight: 800; font-size: 26pt; margin-top: 18pt; background: linear-gradient(transparent 60%, var(--turmeric) 60%, var(--turmeric) 92%, transparent 92%); display: inline; }
.cover .how { margin-top: 22pt; font-size: 11pt; }
.cover .lic { margin-top: auto; font-size: 9pt; color: var(--muted); }
.toc { break-before: page; }
.toc ol { list-style: none; padding: 0; columns: 2; column-gap: 12mm; }
.toc li { break-inside: avoid; }
.toc li.l1 { font-family: Bricolage; font-weight: 800; margin-top: 8pt; }
.toc li.l2 { padding-left: 10pt; font-size: 9pt; }
.toc a { text-decoration: none; }
.divider { break-before: page; height: 240mm; display: flex; flex-direction: column; justify-content: center; }
.divider h1 { font-size: 40pt; border: 0; }
.divider .kicker { font-family: Bricolage; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: var(--chilli); }
.divider .tool { font-size: 14pt; }
</style></head>
<body>
<div class="cover">
  <h1>Kutuhalam</h1>
  <div class="te">కుతూహలం · “curiosity”</div>
  <div style="margin-top:14pt"><span class="ed">${title}</span></div>
  <div class="how">${howTo}</div>
  <div class="lic">kutuhalam.abhilashkakumanu.com · ${versionLabel}<br>
  Licensed under Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0). Share and adapt freely, with credit, under the same license.</div>
</div>
<nav class="toc"><h1>Contents</h1><ol>${toc.join("\n")}</ol></nav>
${body.join("\n")}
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
