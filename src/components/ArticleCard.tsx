import Link from "next/link";
import Image from "next/image";
import type { Artikel } from "@/types";
import { formatTanggal } from "@/lib/format";

export function ArticleCard({ a }: { a: Artikel }) {
  return (
    <article className="flex flex-col">
      <Link
        href={`/artikel/${a.slug}/`}
        className="block group"
        aria-label={a.judul}
      >
        <div className="relative aspect-[4/3] bg-rule overflow-hidden">
          <Image
            src={a.cover}
            alt={a.judul}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
        <div className="kicker mt-3">{a.kicker}</div>
        <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold leading-tight text-ink group-hover:text-accent">
          {a.judul}
        </h3>
        <p className="mt-2 text-[15px] leading-snug text-ink/80 line-clamp-3">
          {a.dek}
        </p>
        <div className="byline mt-2">
          Oleh {a.penulis.join(", ")} &middot;{" "}
          <time dateTime={a.tanggal}>{formatTanggal(a.tanggal)}</time>
        </div>
      </Link>
    </article>
  );
}
