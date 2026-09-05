import { ArticleCard } from "@/components/ArticleCard";
import { artikel } from "@/data/artikel";

export const metadata = {
  title: "Artikel",
  description: "Daftar artikel ilmiah KKN 25 UIKA di Desa Cinangneng.",
};

export default function DaftarArtikelPage() {
  return (
    <div className="container py-10">
      <header className="border-b-2 border-ink pb-4 mb-8">
        <div className="kicker">Arsip</div>
        <h1 className="mt-1 font-serif text-4xl font-black">Artikel Ilmiah</h1>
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