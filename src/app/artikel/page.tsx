import { ArticleCard } from "@/components/ArticleCard";
import { artikel, artikelFeatured } from "@/data/artikel";

export const metadata = {
  title: "Artikel",
  description: "Daftar lengkap artikel ilmiah KKN 25 UIKA di Desa Cinangneng.",
};

export default function DaftarArtikelPage() {
  const sorted = [...artikelFeatured, ...artikel.filter((a) => !a.featured)];
  return (
    <div className="container py-10">
      <header className="border-b-2 border-ink pb-4 mb-8">
        <div className="kicker">Arsip</div>
        <h1 className="mt-1 font-serif text-4xl font-black">Artikel Ilmiah</h1>
        <p className="mt-2 text-muted text-[15px]">
          Lima laporan hasil program KKN 25 di Desa Cinangneng.
        </p>
      </header>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((a) => (
          <ArticleCard key={a.slug} a={a} />
        ))}
      </div>
    </div>
  );
}
