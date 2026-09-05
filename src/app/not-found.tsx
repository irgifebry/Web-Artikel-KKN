import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container py-20 text-center max-w-xl">
      <div className="kicker">404</div>
      <h1 className="mt-2 font-serif text-5xl font-black">Halaman Tidak Ditemukan</h1>
      <p className="mt-3 text-muted">
        Tautan yang Anda buka tidak tersedia.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block bg-ink text-paper px-4 py-2 text-sm font-semibold uppercase tracking-wider hover:bg-accent transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
