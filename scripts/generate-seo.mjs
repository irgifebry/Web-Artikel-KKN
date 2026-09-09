import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://web-artikel-kkn.vercel.app");

const artikelContent = fs.readFileSync(
  path.join(root, "src/data/artikel.ts"),
  "utf8"
);

const slugMatches = [
  ...artikelContent.matchAll(/slug:\s*["']([^"']+)["']/g),
].map((m) => m[1]);
const dateMatches = [
  ...artikelContent.matchAll(/tanggal:\s*["']([^"']+)["']/g),
].map((m) => m[1]);

const articles = slugMatches.map((slug, idx) => ({
  slug,
  date: dateMatches[idx] || new Date().toISOString().split("T")[0],
}));

const staticPages = [
  { path: "", changefreq: "weekly", priority: "1.0" },
  { path: "/artikel", changefreq: "weekly", priority: "0.8" },
  { path: "/profil", changefreq: "monthly", priority: "0.8" },
  { path: "/galeri", changefreq: "monthly", priority: "0.8" },
  { path: "/anggota", changefreq: "monthly", priority: "0.8" },
];

const now = new Date().toISOString();

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages
  .map(
    (p) => `  <url>
    <loc>${baseUrl}${p.path}/</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join("\n")}
${articles
  .map(
    (a) => `  <url>
    <loc>${baseUrl}/artikel/${a.slug}/</loc>
    <lastmod>${new Date(a.date).toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;

fs.writeFileSync(path.join(root, "public/sitemap.xml"), sitemapXml);
fs.writeFileSync(path.join(root, "public/robots.txt"), robotsTxt);
console.log("Generated public/sitemap.xml and public/robots.txt");
