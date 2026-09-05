---
title: Pre-Production Plan — KKN 25 Desa Cinangneng UIKA News Site
version: 1.0
status: draft
created: 2026-09-05
---

# Pre-Production Plan — KKN 25 Desa Cinangneng UIKA News Site

## 1. Discovery & Requirements

**Problem:** Dosen/kaprodi UIKA butuh media terpusat untuk melaporkan 5 artikel
ilmiah hasil KKN Kelompok 25 di Desa Cinangneng; harus online sebelum
presentasi, look formal-berita, biaya nol.

**Target users:**
- Primary: Dosen pembimbing, kaprodi KKN, rektorat UIKA (lapor & review).
- Secondary: Warga Desa Cinangneng yang penasaran kegiatan KKN.
- Device split: desktop dominan (presentasi), mobile-friendly tetap wajib.
- Bahasa: Indonesia baku.

**Scope (MVP):**
- 2 artikel ilmiah pilihan (curated statis dari 5 naskah) di-featured.
- Daftar 5 artikel + halaman detail per artikel.
- Halaman profil kelompok 25.
- Halaman galeri dokumentasi.
- Form komentar per artikel (read-only persistence cukup; tanpa moderasi
  dashboard — accept-then-show, atau gunakan GitHub Issues sebagai backing
  store).
- NYT visual clone (tipografi serif, kicker/byline/dateline idiom, header
  solid hitam, accent merah).

**Out of scope (deferred):**
- CMS / admin login (admin tidak ada).
- Search & filter kategori.
- Multi-role auth, RLS.
- Dark mode.

**Success metrics:**
- Live di URL publik dalam 2 hari.
- Bisa dibuka dosen UIKA tanpa error.
- 2 artikel ilmiah pilihan tampil prominent di home.
- 5 artikel total punya halaman detail dengan layout NYT-style.
- Lighthouse Performance ≥ 80, Accessibility ≥ 90.

**Constraints:**
- Hard deadline: 2 hari.
- Zero budget (GitHub Pages atau Netlify free tier).
- No backend server (static-only).
- Admin tidak diizinkan → semua data statis di repo.
- Bahasa Indonesia.

## 2. Content & Assets

**Copy status:** placeholder → final. Copywriter: anggota KKN 25.
Final 5 artikel ilmiah sudah ada (siap upload); 2 pilihan ditentukan
oleh ketua kelompok dan di-hardcode di config repo.

**Visual assets needed:**
- Logo/mark kelompok 25 (Eagle-style ala NYT, monochrome).
- Foto dokumentasi kegiatan (jpg/webp, optimized).
- 1 foto cover per artikel ilmiah.
- Placeholder foto profil anggota (avatar inisial jika belum ada foto).

**Third-party content:** none.

## 3. Information Architecture

**Sitemap / Routes:**
```mermaid
graph TD
    A[Home: /] --> B[Artikel Ilmiah: /artikel]
    B --> C[Detail Artikel: /artikel/:slug]
    A --> D[Profil Kelompok: /profil]
    A --> E[Galeri: /galeri]
    A --> F[Anggota: /anggota]
    C --> G[Komentar: di halaman detail]
```

**Critical User Flows:**
```mermaid
sequenceDiagram
    participant Dosen
    participant Site
    participant GH as GitHub Pages

    Dosen->>Site: Buka URL KKN25
    Site->>GH: Static build served
    GH-->>Dosen: Home dengan 2 featured
    Dosen->>Site: Klik featured
    Site-->>Dosen: Detail artikel + komentar form
    Dosen->>Site: Submit komentar
    Site->>Site: POST ke GitHub Issue API atau localStorage
    Site-->>Dosen: Konfirmasi tampil
```

**Wireframes:** low-fi, 5 screens:
1. Home — masthead, featured 2-col, daftar 5 artikel, profil singkat, footer.
2. Daftar artikel — grid 5 kartu, sort by featured-first then date.
3. Detail artikel — kicker, judul serif besar, byline, dateline, isi, galeri
   inline, komentar di bawah.
4. Profil kelompok — biodata, anggota grid, kontak.
5. Galeri — masonry grid foto.

## 4. Design

**UI design:** Figma optional. Reference: nytimes.com (header solid hitam,
serif headline, sans body, 2-color palette: black + #d61f1f accent).

**Design system:**
- Fonts: NY-times-style serif untuk heading (gunakan `Source Serif 4` dari
  Google Fonts — free, close to NYT Cheltenham vibe; atau `Lora`). Sans
  body: `Inter` atau `Source Sans 3`.
- Colors:
  - `--ink: #121212` (text + header bg)
  - `--paper: #ffffff`
  - `--rule: #e0e0e0` (hairlines)
  - `--accent: #d61f1f` (NYT-ish red, untuk kicker/link hover)
  - `--muted: #666666` (byline, meta)
- Spacing scale: 4px base. Steps: 4, 8, 12, 16, 24, 32, 48, 64.
- Breakpoints: sm 640, md 768, lg 1024, xl 1280. Mobile-first.

**Component inventory:**
- Masthead (header + dateline + nav)
- ArticleCard (kicker, title, dek, byline, thumb)
- FeaturedHero (2-col big)
- ArticleBody (drop cap, pull quote, image caption)
- Byline
- KomentarList + KomentarForm
- Footer (masthead-style)
- Gallery grid
- MemberCard

**Icons library:** Lucide (web, satu library konsisten). Verify each name.

**Animation lib:** none / CSS transitions only. Static site, no scroll
animation needed untuk MVP 2 hari. (Framer Motion skip; Tailwind
`transition-colors` cukup.)

**Animated icons:** none.

## 5. Tech Stack

**Frontend:** Next.js 14 (App Router) dengan `output: 'export'` static
export. React 18, TypeScript strict.
- Reason: diminta Next.js (CLAUDE-style scaffold), static export kompatibel
  GitHub Pages/Netlify. Source sudah di-create via `create-next-app` (lihat
  git status, ada file dihapus oleh user → tetap Next.js).

**Styling:** Tailwind CSS v4. Token-based via CSS vars di `globals.css`.

**Backend:** none. Static only.

**Database:** none. Semua data artikel/komentar/galeri di:
- `src/data/artikel.ts` (TS module, 5 artikel + flag `featured`).
- `src/data/anggota.ts`.
- `src/data/galeri.ts`.
- Komentar: pilihan A = localStorage (read-only di browser, demo only).
  Pilihan B = GitHub Issues API sebagai backing store
  (form → `POST /repos/:owner/:repo/issues/:n/comments`). Default A
  (demo cepat, 2 hari).

**Auth:** none. Tidak ada admin.

**Hosting:** GitHub Pages (default, gratis, no signup extra). Netlify
sebagai fallback. Single `out/` folder hasil `next build`.

**SEO:**
- Static meta per artikel (title, description, og:image) via
  `generateMetadata`.
- `sitemap.xml` + `robots.txt` di `/public`.
- Semantic HTML (`<article>`, `<time>`, `<address>` byline).

## 6. Data & Backend

**Data model (TS, no DB):**

```ts
// src/data/artikel.ts
export type Artikel = {
  slug: string;
  judul: string;
  kicker: string;     // mis. "KESEHATAN"
  dek: string;        // sub-judul
  isi: string;        // markdown
  penulis: string[];  // nama anggota
  tanggal: string;    // ISO
  cover: string;      // path gambar
  featured: boolean;  // true untuk 2 pilihan
  tag: string[];
};

export type Komentar = {
  id: string;
  artikelSlug: string;
  nama: string;
  isi: string;
  tanggal: string;
};
```

5 entri Artikel hardcoded. 2 di antaranya `featured: true`.

**File storage:** gambar di `/public/img/artikel/`, `/public/img/galeri/`.
Optimasi via `next/image` (saat static export, butuh `unoptimized: true`).

**Third-party APIs:** none (komentar localStorage).

**Migration strategy:** N/A (no DB). Tambah artikel = tambah entry di
`artikel.ts` + gambar di `/public`. Deploy.

## 7. Security & Compliance (planned)

**Authn/z model:** none.

**Input validation:**
- Komentar form: client-side max length 500 char, trim, basic profanity
  filter kata kasar umum.
- Tidak ada server untuk validate; trust user. Acceptable untuk demo.

**Rate limiting / CORS / CSP:**
- Static site, no API. CSP via `<meta>` di `layout.tsx`:
  `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'`.

**Injection / XSS / CSRF:**
- React default escaping.
- Komentar di-render sebagai text node, never `dangerouslySetInnerHTML`.

**Secrets management:** none. No env vars.

**Privacy / ToS / Cookies:**
- localStorage komentar = no PII collected beyond name (self-declared).
- Banner cookie tidak wajib (no tracking).
- Tambah halaman `/tentang` singkat + credit KKN 25.

## 8. Environment & Tooling

**Project structure:**
```
/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx                  # Home
│   │   ├── artikel/
│   │   │   ├── page.tsx              # Daftar
│   │   │   └── [slug]/page.tsx       # Detail
│   │   ├── profil/page.tsx
│   │   ├── galeri/page.tsx
│   │   └── anggota/page.tsx
│   ├── components/                    # Masthead, ArticleCard, dll
│   ├── data/                          # artikel.ts, anggota.ts, galeri.ts
│   └── types/index.ts
├── public/
│   ├── img/
│   └── sitemap.xml, robots.txt
├── production/plan.md                # file ini
└── next.config.ts                     # output: 'export'
```

**CI:** GitHub Actions: `npm ci && npm run build` on push. Block merge
optional (solo project → skip).

**Environment files:** none needed. `.env.example` kosong + `.gitignore`
seperti default Next.js.

**Conventions:**
- Commit: conventional commits (`feat:`, `fix:`, `style:`, `docs:`).
- Lint: ESLint default Next.js + TypeScript strict.
- Format: Prettier default.
- Typecheck: `tsc --noEmit` di CI.
- One-command dev: `npm run dev`.
- One-command deploy: `npm run build && gh-pages -d out` atau drag
  `out/` ke Netlify.
