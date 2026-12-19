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
- Source: Markdown in `curriculum/` (CC BY-SA 4.0). Readable directly on GitHub.
- PDF: `npm run curriculum` renders `public/kutuhalam-curriculum.pdf` with headless Chrome (set `CHROME_PATH` if needed). Run it locally after editing and commit the PDF; Cloudflare's build doesn't need Chrome.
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
