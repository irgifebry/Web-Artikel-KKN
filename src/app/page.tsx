import Link from "next/link";
import { FeaturedHero } from "@/components/FeaturedHero";
import { artikelFeatured } from "@/data/artikel";
import { profilKelompok } from "@/data/kelompok";

export default function HomePage() {
  return (
    <div className="container py-8 sm:py-12">
      <FeaturedHero items={artikelFeatured} />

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
            <ol className="space-y-2 list-decimal pl-5 text-[15px]">
              {profilKelompok.programUnggulan.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/artikel/${p.slug}`}
                    className="hover:text-accent font-medium underline underline-offset-2 decoration-rule hover:decoration-accent"
                  >
                    {p.nama}
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
