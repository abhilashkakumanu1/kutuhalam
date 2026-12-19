// Release the documents (curriculum, student notes, teacher edition) as an immutable version.
//
//   npm run release -- 1.1.0 "Added student notes for F1–F7"
//
// What it does:
//   1. Checks: semver, newer than the last release, on main, no uncommitted changes to tracked files.
//   2. Builds the PDFs from the COMMITTED tree only (a temporary git worktree of HEAD),
//      so anything uncommitted or in review never ships. Each PDF is stamped with the version.
//   3. Uploads them to R2 under v<version>/ with immutable caching. Refuses to overwrite.
//   4. Adds the release to src/releases.json and CHANGELOG.md, commits, and tags docs-v<version>.
// Then push (git push --follow-tags) and Cloudflare Pages moves /docs/latest to the new version.
//
// Needs: wrangler logged in to the Cloudflare account that owns the bucket.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const BUCKET = "kutuhalam-docs";
const root = path.resolve(import.meta.dirname, "..");
const relPath = path.join(root, "src", "releases.json");
const sh = (cmd, args, opts = {}) => execFileSync(cmd, args, { cwd: root, encoding: "utf8", ...opts }).trim();
const die = (msg) => {
  console.error(`✗ ${msg}`);
  process.exit(1);
};

const [version, ...summaryParts] = process.argv.slice(2);
const summary = summaryParts.join(" ").trim();
if (!/^\d+\.\d+\.\d+$/.test(version || "")) die('Usage: npm run release -- <major.minor.patch> "<what changed>"');
if (!summary) die("Give a one-line summary of what changed (it goes into CHANGELOG.md).");

const reg = JSON.parse(readFileSync(relPath, "utf8"));
const cmp = (a, b) => {
  const x = a.split(".").map(Number), y = b.split(".").map(Number);
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
};
if (reg.releases.some((r) => r.version === version)) die(`v${version} already exists. Versions are immutable; pick a new one.`);
const last = [...reg.releases].sort((a, b) => cmp(b.version, a.version))[0];
if (last && cmp(version, last.version) <= 0) die(`v${version} must be newer than v${last.version}.`);

const branch = sh("git", ["rev-parse", "--abbrev-ref", "HEAD"]);
if (branch !== "main") die(`Release from main (you are on ${branch}).`);
if (sh("git", ["status", "--porcelain", "--untracked-files=no"])) die("Commit or stash changes to tracked files first.");
const commit = sh("git", ["rev-parse", "--short", "HEAD"]);

// 2. Build from a clean worktree of HEAD.
const work = mkdtempSync(path.join(os.tmpdir(), "kutuhalam-release-"));
const out = path.join(work, "out");
const tree = path.join(work, "tree");
try {
  sh("git", ["worktree", "add", "--detach", tree, "HEAD"]);
  symlinkSync(path.join(root, "node_modules"), path.join(tree, "node_modules"));
  const env = { ...process.env, DOCS_VERSION: version, DOCS_COMMIT: commit, DOCS_OUT: out };
  for (const s of ["build-curriculum.mjs", "build-notes.mjs"]) {
    execFileSync("node", [path.join("scripts", s)], { cwd: tree, env, stdio: "inherit" });
  }

  const files = {};
  for (const [key, doc] of Object.entries(reg.documents)) {
    if (existsSync(path.join(out, doc.file))) files[key] = doc.file;
  }
  if (!files.curriculum) die("Curriculum PDF was not built.");
  console.log(`Built: ${Object.values(files).join(", ")} (from ${commit})`);

  // 3. Upload. Refuse to overwrite: versions are immutable.
  for (const file of Object.values(files)) {
    const key = `v${version}/${file}`;
    const exists = (() => {
      try {
        execFileSync("npx", ["wrangler", "r2", "object", "get", `${BUCKET}/${key}`, "--remote", "--pipe"], {
          cwd: root,
          stdio: ["ignore", "ignore", "ignore"],
        });
        return true;
      } catch {
        return false;
      }
    })();
    if (exists) die(`${key} is already in R2. Not overwriting.`);
    const download = `kutuhalam-${file.replace(/\.pdf$/, "")}-v${version}.pdf`;
    execFileSync(
      "npx",
      [
        "wrangler", "r2", "object", "put", `${BUCKET}/${key}`,
        "--file", path.join(out, file),
        "--remote",
        "--content-type", "application/pdf",
        "--cache-control", "public, max-age=31536000, immutable",
        "--content-disposition", `inline; filename="${download}"`,
      ],
      { cwd: root, stdio: ["ignore", "inherit", "inherit"] },
    );
    console.log(`Uploaded ${key}`);
  }

  // 4. Record the release.
  const date = new Date().toISOString().slice(0, 10);
  reg.releases.unshift({ version, date, commit, summary, files });
  writeFileSync(relPath, JSON.stringify(reg, null, 2) + "\n");

  const clPath = path.join(root, "CHANGELOG.md");
  const head = "# Changelog\n\nReleases of the Kutuhalam documents (curriculum, student notes, teacher edition).\nEach version is permanent: `https://kutuhalam.abhilashkakumanu.com/docs/vX.Y.Z/<file>`.\n";
  const cl = existsSync(clPath) ? readFileSync(clPath, "utf8") : head;
  const entry = `\n## v${version} · ${date}\n\n${summary}\n\nIncludes: ${Object.keys(files).map((k) => reg.documents[k].title).join(", ")}. Built from \`${commit}\`.\n`;
  const at = cl.indexOf("\n## ");
  writeFileSync(clPath, at === -1 ? cl + entry : cl.slice(0, at) + entry + cl.slice(at));

  sh("git", ["add", "src/releases.json", "CHANGELOG.md"]);
  sh("git", ["commit", "-m", `docs: release v${version}\n\n${summary}`]);
  sh("git", ["tag", "-a", `docs-v${version}`, "-m", `Documents v${version}: ${summary}`]);
  console.log(`\n✓ Released v${version}. Now: git push --follow-tags`);
} finally {
  try {
    sh("git", ["worktree", "remove", "--force", tree]);
  } catch {}
  rmSync(work, { recursive: true, force: true });
}
