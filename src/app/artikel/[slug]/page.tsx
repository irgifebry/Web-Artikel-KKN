import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { artikel, artikelBySlug } from "@/data/artikel";
import { formatTanggal } from "@/lib/format";
import { Komentar } from "@/components/Komentar";

export function generateStaticParams() {
  return artikel.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const a = artikelBySlug(params.slug);
  if (!a) return { title: "Artikel tidak ditemukan" };
  return {
    title: a.judul,
    description: a.dek,
    openGraph: {
      title: a.judul,
      description: a.dek,
      images: [a.cover],
    },
  };
}

export default function DetailArtikel({
  params,
}: {
  params: { slug: string };
}) {
  const a = artikelBySlug(params.slug);
  if (!a) notFound();

  const paragraphs = a.isi.split("\n").filter(Boolean);
  const first = paragraphs[0] ?? "";
  const rest = paragraphs.slice(1).join("\n\n");

  return (
    <article className="container py-10 max-w-3xl">
      <nav aria-label="Breadcrumb" className="text-[12px] text-muted mb-4">
        <Link href="/" className="hover:text-accent">
          Beranda
        </Link>{" "}
        &rarr;{" "}
        <Link href="/artikel/" className="hover:text-accent">
          Artikel
        </Link>{" "}
        &rarr; <span>{a.judul}</span>
      </nav>

      <div className="kicker">{a.kicker}</div>
      <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-black leading-tight">
        {a.judul}
      </h1>
      <p className="mt-3 text-lg sm:text-xl text-ink/80 leading-snug">
        {a.dek}
      </p>
      <div className="byline mt-4 border-y border-rule py-2">
        Oleh <span className="font-semibold text-ink">{a.penulis.join(", ")}</span>{" "}
        &middot; <time dateTime={a.tanggal}>{formatTanggal(a.tanggal)}</time>
        {a.lokasi ? <> &middot; {a.lokasi}</> : null}
      </div>

      <figure className="mt-8">
        <div className="relative aspect-[16/10] bg-rule overflow-hidden">
          <Image
            src={a.cover}
            alt={a.judul}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-2 text-[12px] text-muted">
          Dokumentasi kegiatan. Kredit: KKN 25 UIKA.
        </figcaption>
      </figure>

      <div className="prose-article mt-8 font-serif text-[18px] leading-relaxed">
        <p className="dropcap">{first}</p>
        {rest.split("\n\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {a.tag.length ? (
        <div className="mt-10 flex flex-wrap gap-2 text-[11px] uppercase tracking-wider">
          {a.tag.map((t) => (
            <span
              key={t}
              className="border border-rule px-2 py-1 text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}

      <hr className="my-10 border-rule" />
      <Komentar slug={a.slug} />
    </article>
  );
}
