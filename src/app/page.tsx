import Link from "next/link";
import { FeaturedHero } from "@/components/FeaturedHero";
import { ArticleCard } from "@/components/ArticleCard";
import { artikel, artikelFeatured } from "@/data/artikel";
import { profilKelompok } from "@/data/kelompok";

const lainnya = artikel.filter((a) => !a.featured);

export default function HomePage() {
  return (
    <div className="container py-8 sm:py-12">
      <FeaturedHero items={artikelFeatured} />

      <section aria-labelledby="lainnya" className="mt-12">
        <header className="flex items-end justify-between border-b-2 border-ink pb-2 mb-6">
          <h2 id="lainnya" className="font-serif text-2xl font-black">
            Artikel Lainnya
          </h2>
          <Link
            href="/artikel/"
            className="text-[12px] uppercase tracking-wider font-semibold hover:text-accent"
          >
            Semua artikel &rarr;
          </Link>
        </header>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {lainnya.map((a) => (
            <ArticleCard key={a.slug} a={a} />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="tentang-kelompok"
        className="mt-14 border-t-2 border-ink pt-8"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="kicker">Tentang Program</div>
            <h2 id="tentang-kelompok" className="mt-1 font-serif text-3xl font-black">
              {profilKelompok.nama}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed">
              {profilKelompok.tema}. Pelaksanaan selama {profilKelompok.periode}
              {" "}di {profilKelompok.desa}, Kec. {profilKelompok.kecamatan},{" "}
              {profilKelompok.kabupaten}.
            </p>
            <Link
              href="/profil/"
              className="mt-4 inline-block text-sm font-semibold uppercase tracking-wider hover:text-accent"
            >
              Profil lengkap &rarr;
            </Link>
          </div>
          <aside>
            <div className="kicker mb-2">Program Unggulan</div>
            <ol className="space-y-1 list-decimal pl-5 text-[15px]">
              {profilKelompok.programUnggulan.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
