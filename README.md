# Kutuhalam (కుతూహలం)

One-page static site for the Kutuhalam boot camp. Live at https://kutuhalam.abhilashkakumanu.com

Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui. Fully static: `npm run build` → `dist/`.

## Edit content
- All text (tracks, weeks, projects, FAQ, fee) lives in `src/content.ts`.
- Contact details (WhatsApp number, email, phone) are **not in the repo**. They're build-time env vars: `VITE_WHATSAPP_NUMBER`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`. Set them in Cloudflare Pages → Settings → Variables and Secrets (Production + Preview), and locally in `.env.local` (copy `.env.example`). They're still visible on the built site, by design.
- Link-preview tags (title, description, Open Graph) are static in `index.html` because WhatsApp doesn't run JS. Update them there if the copy changes.
- OG image source: `assets-src/og.svg`. Re-render (needs `librsvg`):
  ```bash
  rsvg-convert -w 1200 -h 630 assets-src/og.svg -o /tmp/og.png
  sips -s format jpeg -s formatOptions 85 /tmp/og.png --out public/og-image.jpg
  ```

## Open curriculum
- Source: Markdown in `curriculum/` (CC BY-SA 4.0), readable directly on GitHub.
  - `curriculum/00–10-*.md`: the curriculum (session plans).
  - `curriculum/notes/<SESSION>-<slug>.md`: class notes per session (e.g. `F4-interest.md`). Teacher-only parts go inside `<div class="teacher"> … </div>`. Charts live in `curriculum/notes/diagrams/`.
- Three PDFs, built with headless Chrome (set `CHROME_PATH` if needed):
  - **Curriculum** (`curriculum.pdf`)
  - **Student notes** (`student-notes.pdf`): notes without the teacher blocks
  - **Teacher edition** (`teacher-edition.pdf`): notes + teacher blocks + each session's plan
- Preview locally: `npm run docs` → `dist-docs/` (not committed, stamped "dev build").

### Versions (like Docker image tags)

| Link | Points to |
|---|---|
| `/docs/v1.2.0/<file>` | that exact release, permanent |
| `/docs/v1.2/<file>` | newest 1.2.x |
| `/docs/v1/<file>` | newest 1.x.x |
| `/docs/latest/<file>` | newest release (the website links here) |
| `/curriculum.pdf`, `/student-notes.pdf`, `/teacher-edition.pdf` | short links to latest |

Files live in the R2 bucket `kutuhalam-docs` (served at `docs.kutuhalam.abhilashkakumanu.com/v<version>/<file>`), uploaded once and never overwritten. The tags are redirects generated at build time from `src/releases.json` (`scripts/gen-redirects.mjs` → `public/_redirects`), so moving `latest` costs nothing.

Version numbers: **major** for a new program edition or restructure, **minor** for added content (new notes, new sessions), **patch** for fixes (typos, corrected numbers).

To release:

```bash
git commit ...                                       # commit the content first
npm run release -- 1.1.0 "Student notes for F1–F7"   # builds from committed HEAD, uploads to R2,
                                                     # updates src/releases.json + CHANGELOG.md, tags docs-v1.1.0
git push --follow-tags                               # Pages rebuilds; /docs/latest now → v1.1.0
```

Anything uncommitted (e.g. notes still in review) is never included: the release builds from a clean checkout of `HEAD`.
- When the repo is public, set `REPO_URL` in `src/content.ts` to show GitHub links on the site.

## Poster
`npm run poster` renders `poster/kutuhalam-poster-a4.pdf` (print at A4 or A3, it's vector) and `poster/kutuhalam-poster.png` (for WhatsApp). The QR code points to the live site. Edit text in `scripts/build-poster.mjs`.

To print: [A4 PDF](https://github.com/abhilashkakumanu1/kutuhalam/raw/main/poster/kutuhalam-poster-a4.pdf) · [PNG for WhatsApp](https://github.com/abhilashkakumanu1/kutuhalam/raw/main/poster/kutuhalam-poster.png). The poster is deliberately not served by the website.

## Run / build
```bash
npm install
npm run dev       # open the URL Vite prints (5173, or the next free port)
npm run build     # type-check + build to dist/
npm run preview   # serve dist/ locally
```

## Deploy (Cloudflare Pages, Git-connected)
Already set up. Cloudflare Pages project `kutuhalam` is connected to this GitHub repo:
- Build command `npm run build`, output `dist`, Node version from `.node-version`.
- **Every push to `main` deploys to production** (https://kutuhalam.abhilashkakumanu.com, also `kutuhalam.pages.dev`).
- Other branches and pull requests get their own preview URLs.
- Custom domain `kutuhalam.abhilashkakumanu.com` = CNAME `kutuhalam` → `kutuhalam.pages.dev` in Cloudflare DNS.

## Analytics
Cloudflare Web Analytics (free, cookieless, no banner): Pages project → Metrics → Web Analytics → Enable. Cloudflare injects the beacon; no code change. (Manual snippet alternative is commented in `index.html`.)

## Checking link previews
After deploy, paste the URL into https://developers.facebook.com/tools/debug/ (WhatsApp uses the same OG tags) to refresh the cached preview.
