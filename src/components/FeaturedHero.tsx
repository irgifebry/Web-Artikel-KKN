import Link from "next/link";
import Image from "next/image";
import type { Artikel } from "@/types";
import { formatTanggal } from "@/lib/format";

export function FeaturedHero({ items }: { items: Artikel[] }) {
  return (
    <section
      aria-label="Program Unggulan"
      className="border-b border-rule pb-10"
    >
      <div className="kicker mb-4">Program Unggulan</div>
      <div className="grid gap-8 md:grid-cols-2">
        {items.map((a) => (
          <article key={a.slug} className="group">
            <Link href={`/artikel/${a.slug}/`} className="block">
              <div className="relative aspect-[16/10] bg-rule overflow-hidden">
                <Image
                  src={a.cover}
                  alt={a.judul}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="kicker mt-4">{a.kicker}</div>
              <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-black leading-tight text-ink group-hover:text-accent">
                {a.judul}
              </h2>
              <p className="mt-3 text-[16px] sm:text-lg leading-snug text-ink/80">
                {a.dek}
              </p>
              <div className="byline mt-3">
                Oleh {a.penulis.join(", ")} &middot;{" "}
                <time dateTime={a.tanggal}>{formatTanggal(a.tanggal)}</time>
                {a.lokasi ? <> &middot; {a.lokasi}</> : null}
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
