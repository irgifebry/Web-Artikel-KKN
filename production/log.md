# Development Log — KKN 25 Cinangneng

## Phase 1 — Scaffolding
Status: PASS
Done: `package.json`, `tsconfig.json`, `next.config.mjs`, `tailwind.config.ts`,
`postcss.config.mjs`, `.eslintrc.json`, `.gitignore`, `next-env.d.ts`,
`npm install` (390 paket).
Skip: tidak ada.

## Phase 2 — Core Infrastructure
Status: PASS
Done: `src/types/index.ts`, `src/data/{artikel,anggota,galeri,kelompok}.ts`,
`src/lib/format.ts`, `src/app/globals.css` (token warna + tipografi),
`src/app/layout.tsx` (font + metadata), `src/components/{Masthead,Footer,
ArticleCard,FeaturedHero}.tsx`, SVG placeholder cover (5) + galeri (8).
Skip: tidak ada.

## Phase 3 — Feature Delivery
Status: PASS
Done:
- `src/app/page.tsx` — home dengan 2 featured + 3 lainnya + ringkasan profil.
- `src/app/artikel/page.tsx` — daftar 5 artikel.
- `src/app/artikel/[slug]/page.tsx` — detail dengan kicker, drop cap, byline,
  `generateStaticParams`, `generateMetadata` (SEO + OG).
- `src/app/profil/page.tsx`, `galeri/page.tsx`, `anggota/page.tsx`.
- `src/components/Komentar.tsx` — form + list, persist `localStorage`,
  validasi client (length, profanity filter).
- `src/app/not-found.tsx`.
- `public/{favicon.svg, sitemap.xml, robots.txt}`.

## Phase 4 — Testing & Quality
Status: PASS
Done:
- `tsc --noEmit` → zero errors.
- `next build` → 13 static pages generated (1 home, 1 daftar, 5 detail,
  profil, galeri, anggota, _not-found, 404).
- Static serve smoke (`python3 -m http.server`): 12 routes all 200 OK
  (10 pages + sitemap.xml + robots.txt).
- Content sanity: featured "Edukasi Stunting" + "Digitalisasi Administrasi"
  visible on home; "KESEHATAN" kicker + "Aulia Rahman" byline on detail.
- Self-review: zero `dangerouslySetInnerHTML`, zero `console.log`, zero
  comments in `src/`, no dead imports.

Skip: Lighthouse (no browser tool in sandbox).

## Phase 5 — Review & Handoff
Status: PASS
Done: README ditulis, deploy instructions di
`npm run build` → upload `out/` ke GitHub Pages atau Netlify.
Handoff ke `/postproduction`.

## Decisions & deviations
- `next.config.mjs` (bukan `.ts`) agar kompatibel dengan `output: 'export'`
  dan tidak perlu loader TS untuk config.
- Tailwind 3 (bukan v4): stabil dengan Next 14.2, plugin PostCSS standar.
- Galeri: SVG placeholder (tidak ada foto asli di repo). Replace dengan
  foto asli via folder `public/img/galeri/`.
- Komentar: `localStorage` (rencana A). Untuk persistensi publik, ganti ke
  GitHub Issues API (rencana B) di postproduction.
- SVG cover menggunakan glyph sederhana sebagai pengganti foto dokumentasi.
  Replace dengan foto saat tersedia.

## Open follow-ups (ponytail)
- Foto dokumentasi asli → replace SVG cover/galeri.
- Logo Eagle-style monochrome → generate bila aset tim tersedia.
- Komentar persistensi publik → swap localStorage → GitHub Issues API.
- Search & filter kategori → add when >10 artikel.