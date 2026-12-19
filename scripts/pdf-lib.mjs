// Shared bits for the PDF builds (curriculum + notes).
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

export const root = path.resolve(import.meta.dirname, "..");

// Release builds set these (see scripts/release-docs.mjs). Local builds are "dev".
export const docVersion = process.env.DOCS_VERSION || "dev";
export const docCommit = process.env.DOCS_COMMIT || "";
export const docDate = new Date().toISOString().slice(0, 10);
/** e.g. "v1.2.0 · 2026-12-19 · a1b2c3d" or "dev build · 2026-12-19" */
export const versionLabel =
  (docVersion === "dev" ? "dev build" : `v${docVersion}`) + ` · ${docDate}` + (docCommit ? ` · ${docCommit}` : "");
/** Where built PDFs go. Not committed; releases upload them to R2. */
export const outDir = process.env.DOCS_OUT || path.join(root, "dist-docs");
mkdirSync(outDir, { recursive: true });
const font = (p) => pathToFileURL(path.join(root, "node_modules", p)).href;

/** Base print CSS. `footer` is the running page footer text. */
export const baseCss = (footer) => `
@font-face { font-family: "Bricolage"; src: url("${font("@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2")}") format("woff2"); font-weight: 200 800; }
@font-face { font-family: "Nunito"; src: url("${font("@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2")}") format("woff2"); font-weight: 200 1000; }
@font-face { font-family: "Nunito"; font-style: italic; src: url("${font("@fontsource-variable/nunito/files/nunito-latin-wght-italic.woff2")}") format("woff2"); font-weight: 200 1000; }
@font-face { font-family: "Noto Sans Telugu"; src: url("${font("@fontsource/noto-sans-telugu/files/noto-sans-telugu-telugu-700-normal.woff2")}") format("woff2"); font-weight: 700; }
:root { --ink:#1f1a2e; --paper:#fff6e6; --turmeric:#f6b40e; --chilli:#e2552d; --leaf:#2f8f4e; --muted:#5b5468; }
@page { size: A4; margin: 18mm 16mm 20mm; @bottom-center { content: "${footer} · ${versionLabel} · p. " counter(page); font: 8pt Nunito, sans-serif; color: #5b5468; } }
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
`;

/** Print an HTML file to PDF with headless Chrome. */
export function printPdf(htmlPath, outPdf) {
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
}
