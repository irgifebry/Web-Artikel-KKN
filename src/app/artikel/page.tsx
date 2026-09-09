import type { Metadata } from "next";
import { ArticleCard } from "@/components/ArticleCard";
import { artikel } from "@/data/artikel";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jejak Kami — Laporan & Program Kerja",
  description:
    "Daftar lengkap program kerja dan laporan kegiatan pengabdian masyarakat KKN 25 UIKA di Desa Cinangneng.",
  alternates: {
    canonical: "/artikel/",
  },
  openGraph: {
    title: "Jejak Kami — KKN 25 Cinangneng",
    description:
      "Daftar lengkap program kerja dan laporan kegiatan pengabdian masyarakat KKN 25 UIKA di Desa Cinangneng.",
    url: "/artikel/",
    images: [siteConfig.ogImage],
  },
};

export default function DaftarArtikelPage() {
  return (
    <div className="container py-10">
      <header className="border-b-2 border-ink pb-4 mb-8">
        <div className="kicker">Arsip</div>
        <h1 className="mt-1 font-serif text-4xl font-black">Jejak Kami</h1>
        <p className="mt-2 text-muted text-[15px]">
          Laporan hasil program KKN 25 di Desa Cinangneng.
        </p>
      </header>
      <div className="grid gap-10 sm:grid-cols-2">
        {artikel.map((a) => (
          <ArticleCard key={a.slug} a={a} />
        ))}
      </div>
    </div>
  );
}