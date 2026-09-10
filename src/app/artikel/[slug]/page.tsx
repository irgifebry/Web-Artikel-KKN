import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { artikel, artikelBySlug } from "@/data/artikel";
import { formatTanggal } from "@/lib/format";
import { getBaseUrl, siteConfig } from "@/lib/site";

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
  const canonicalPath = `/artikel/${a.slug}/`;
  return {
    title: a.judul,
    description: a.dek,
    keywords: a.tag,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: a.judul,
      description: a.dek,
      type: "article",
      url: canonicalPath,
      publishedTime: a.tanggal,
      authors: a.penulis,
      images: [
        {
          url: a.cover,
          alt: a.judul,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: a.judul,
      description: a.dek,
      images: [a.cover],
    },
  };
}

function renderFormattedText(text: string) {
  // Simple parser for **bold** and *italic*
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-bold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export default function DetailArtikel({
  params,
}: {
  params: { slug: string };
}) {
  const a = artikelBySlug(params.slug);
  if (!a) notFound();

  const paragraphs = a.isi.split("\n\n").filter(Boolean);
  const baseUrl = getBaseUrl();
  const articleUrl = `${baseUrl}/artikel/${a.slug}/`;
  const imageUrl = a.cover.startsWith("http") ? a.cover : `${baseUrl}${a.cover}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        "@id": `${articleUrl}#article`,
        isPartOf: {
          "@type": "WebPage",
          "@id": articleUrl,
        },
        headline: a.judul,
        description: a.dek,
        image: [imageUrl],
        datePublished: a.tanggal,
        dateModified: a.tanggal,
        author: a.penulis.map((p) => ({
          "@type": "Person",
          name: p,
        })),
        publisher: {
          "@type": "EducationalOrganization",
          name: siteConfig.name,
          url: baseUrl,
          logo: {
            "@type": "ImageObject",
            url: `${baseUrl}${siteConfig.ogImage}`,
          },
        },
        mainEntityOfPage: articleUrl,
        keywords: a.tag.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${articleUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: `${baseUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Jejak Kami",
            item: `${baseUrl}/artikel/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: a.judul,
            item: articleUrl,
          },
        ],
      },
    ],
  };

  return (
    <article className="container py-10 max-w-3xl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
        {paragraphs.map((p, i) => {
          // If paragraph is a subheading (short line, no period at end, or specific title)
          // Strip markdown bold/italic markers before checking length
          const plainText = p.replace(/\*\*/g, "").replace(/\*/g, "").trim();
          const isHeading =
            plainText.length < 80 &&
            !p.endsWith(".") &&
            !p.startsWith("BOGOR") &&
            !p.includes('"') &&
            !p.includes("Kami ingin") &&
            !p.includes("Harapannya");

          if (isHeading) {
            return (
              <h2
                key={i}
                className="mt-8 mb-3 font-serif text-2xl font-bold text-ink"
              >
                {renderFormattedText(plainText)}
              </h2>
            );
          }

          return (
            <p key={i} className={i === 0 ? "dropcap" : ""}>
              {renderFormattedText(p)}
            </p>
          );
        })}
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
    </article>
  );
}
