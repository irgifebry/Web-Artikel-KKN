import Image from "next/image";
import { galeri } from "@/data/galeri";
import { formatTanggal } from "@/lib/format";

export const metadata = {
  title: "Galeri",
  description: "Dokumentasi kegiatan KKN 25 UIKA di Desa Cinangneng.",
};

export default function GaleriPage() {
  return (
    <div className="container py-10">
      <header className="border-b-2 border-ink pb-4 mb-8">
        <div className="kicker">Dokumentasi</div>
        <h1 className="mt-1 font-serif text-4xl font-black">Galeri Kegiatan</h1>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {galeri.map((f, i) => (
          <figure key={i}>
            <div className="relative aspect-[4/3] bg-rule overflow-hidden">
              <Image
                src={f.src}
                alt={f.alt}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-[13px]">
              <span className="font-semibold">{f.caption ?? f.alt}</span>
              {f.tanggal ? (
                <span className="text-muted">
                  {" "}
                  &middot; {formatTanggal(f.tanggal)}
                </span>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
