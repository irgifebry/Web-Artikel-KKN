import type { Metadata } from "next";
import Image from "next/image";
import { galeriMingguan } from "@/data/galeri";
import { formatTanggal } from "@/lib/format";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Galeri Dokumentasi Kegiatan",
  description:
    "Dokumentasi foto resmi kegiatan KKN 25 UIKA di Desa Cinangneng dari Logbook Minggu 1 sampai Minggu 4.",
  alternates: {
    canonical: "/galeri/",
  },
  openGraph: {
    title: "Galeri Dokumentasi Kegiatan — KKN 25 Cinangneng",
    description:
      "Dokumentasi foto resmi kegiatan KKN 25 UIKA di Desa Cinangneng dari Logbook Minggu 1 sampai Minggu 4.",
    url: "/galeri/",
    images: [siteConfig.ogImage],
  },
};

export default function GaleriPage() {
  return (
    <div className="container py-10">
      <header className="border-b-2 border-ink pb-4 mb-10">
        <div className="kicker">Dokumentasi Logbook</div>
        <h1 className="mt-1 font-serif text-4xl font-black">Galeri Kegiatan KKN</h1>
        <p className="mt-2 text-sm text-muted">
          Rangkaian foto dokumentasi resmi dari Logbook Kegiatan KKN Kelompok 25 Desa Cinangneng (Minggu 1 – 4).
        </p>
      </header>

      <div className="space-y-14">
        {galeriMingguan.map((m) => (
          <section key={m.minggu} className="space-y-6">
            <div className="border-b-2 border-ink pb-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h2 className="font-serif text-2xl font-black">{m.judul}</h2>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
                {m.rentangTanggal}
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {m.foto.map((f, i) => (
                <figure key={i} className="group border border-rule bg-paper p-2 hover-lift">
                  <div className="relative aspect-[4/3] bg-rule overflow-hidden">
                    <Image
                      src={f.src}
                      alt={f.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <figcaption className="mt-2 p-1 text-[12px]">
                    <span className="font-semibold block leading-tight">{f.caption ?? f.alt}</span>
                    {f.tanggal ? (
                      <time className="text-[11px] text-muted font-mono block mt-1">
                        {formatTanggal(f.tanggal)}
                      </time>
                    ) : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
