export function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://web-artikel-kkn.vercel.app";
}

export const siteConfig = {
  name: "KKN 25 Desa Cinangneng — Universitas Ibn Khaldun",
  shortName: "KKN 25 Cinangneng",
  description:
    "Laporan program dan kegiatan pengabdian masyarakat Kuliah Kerja Nyata (KKN) Kelompok 25 Universitas Ibn Khaldun Bogor di Desa Cinangneng, Kecamatan Tenjolaya, Kabupaten Bogor, 2026.",
  url: getBaseUrl(),
  ogImage: "/img/logo-jejakdidesa.jpg",
  creator: "Irgi Febryansyah",
  keywords: [
    "KKN 25 Cinangneng",
    "KKN UIKA 2026",
    "KKN Universitas Ibn Khaldun",
    "Desa Cinangneng",
    "Kecamatan Tenjolaya",
    "Kabupaten Bogor",
    "Jejak Di Desa",
    "Program CERIA",
    "Reflektor Paralon",
    "Digitalisasi UMKM Shopee",
    "TPQ Sirojul Aulad",
  ],
};
