import Link from "next/link";
import { FeaturedHero } from "@/components/FeaturedHero";
import { artikelFeatured } from "@/data/artikel";
import { profilKelompok } from "@/data/kelompok";

export default function HomePage() {
  return (
    <div className="container py-8 sm:py-12">
      <h1 className="sr-only">
        KKN 25 Desa Cinangneng — Universitas Ibn Khaldun Bogor
      </h1>
      <FeaturedHero items={artikelFeatured} />

      <section
        aria-labelledby="tentang-kelompok"
        className="mt-14 border-t-2 border-ink pt-8"
      >
          <div>
            <div className="kicker">Tentang Program</div>
            <h2 id="tentang-kelompok" className="mt-1 font-serif text-3xl font-black">
              {profilKelompok.nama}
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed">
              {profilKelompok.tema} di {profilKelompok.desa}, Kec. {profilKelompok.kecamatan},{" "}
              {profilKelompok.kabupaten}.
            </p>
            <Link
              href="/profil/"
              className="mt-4 inline-block text-sm font-semibold uppercase tracking-wider hover:text-accent"
            >
              Profil lengkap &rarr;
            </Link>
          </div>
      </section>
    </div>
  );
}
