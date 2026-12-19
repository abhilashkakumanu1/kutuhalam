# Kutuhalam (కుతూహలం)

One-page static site for the Kutuhalam boot camp. Live at https://kutuhalam.abhilashkakumanu.com

Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui. Fully static: `npm run build` → `dist/`.

## Edit content
- All text (tracks, weeks, projects, FAQ, fee) lives in `src/content.ts`.
- WhatsApp number for the register form: `WHATSAPP_NUMBER` in `src/content.ts` (digits only, with country code, e.g. `919876543210`).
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

## Run / build
```bash
npm install
npm run dev       # open the URL Vite prints (5173, or the next free port)
npm run build     # type-check + build to dist/
npm run preview   # serve dist/ locally
```

## Deploy (Cloudflare Pages)
1. Push this repo to GitHub.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
3. Framework preset: Vite (or set manually) · Build command: `npm run build` · Output directory: `dist`.
4. Project → Custom domains → add `kutuhalam.abhilashkakumanu.com`. If `abhilashkakumanu.com` is on Cloudflare DNS, the CNAME `kutuhalam` → `<project>.pages.dev` is created for you; otherwise add it at your DNS provider.
5. Every push to `main` redeploys automatically; other branches get preview URLs.

## Analytics
Cloudflare Web Analytics (free, cookieless, no banner): Pages project → Metrics → Web Analytics → Enable. Cloudflare injects the beacon; no code change. (Manual snippet alternative is commented in `index.html`.)

## Checking link previews
After deploy, paste the URL into https://developers.facebook.com/tools/debug/ (WhatsApp uses the same OG tags) to refresh the cached preview.
