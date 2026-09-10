# KKN 25 Desa Cinangneng — UIKA

Situs berita laporan Kuliah Kerja Nyata Kelompok 25 Universitas Ibn Khaldun
Bogor di Desa Cinangneng, Kabupaten Bogor, 2026.

Lima artikel ilmiah, profil kelompok, galeri, dan direktori anggota.
Look editorial mengikuti idiom New York Times (serif heading, sans body,
accent merah, header solid hitam).

## Stack

- Next.js 14 (App Router) + TypeScript strict
- Tailwind CSS 3
- Static export (`output: "export"`)
- Lucide icons
- Google Fonts: Source Serif 4 + Source Sans 3

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & deploy

```bash
npm run build    # produces ./out
```

Deploy `./out/` ke:

- **GitHub Pages**: push ke branch `gh-pages`, atau gunakan `actions-gh-pages`.
- **Netlify**: drag folder `out` ke dashboard Netlify (Instant Deploy).

Catatan `next.config.mjs`: `trailingSlash: true` agar path Next.js cocok
dengan host statis.

## Struktur

```
src/
├── app/          # Next.js routes
├── components/   # Masthead, Footer, ArticleCard, FeaturedHero, Komentar
├── data/         # artikel.ts, anggota.ts, galeri.ts, kelompok.ts
├── lib/          # format.ts
└── types/        # shared types
public/
├── img/          # artikel + galeri placeholders (SVG)
├── favicon.svg
├── robots.txt
└── sitemap.xml
```

## Lisensi & kredit

Konten artikel © KKN 25 UIKA 2026. Placeholder gambar adalah SVG original.