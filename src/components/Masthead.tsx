import Link from "next/link";
import { Menu, Search } from "lucide-react";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/artikel", label: "Artikel" },
  { href: "/profil", label: "Profil" },
  { href: "/galeri", label: "Galeri" },
  { href: "/anggota", label: "Anggota" },
];

const today = new Date("2025-09-05").toLocaleDateString("id-ID", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function Masthead() {
  return (
    <header className="border-b-2 border-ink bg-paper sticky top-0 z-30">
      <div className="container">
        <div className="flex items-center justify-between border-b border-rule py-2 text-[11px] uppercase tracking-wider text-muted">
          <time dateTime="2025-09-05">{today}</time>
          <div className="hidden sm:block">Edisi Pelaporan KKN 2025</div>
        </div>
        <div className="py-6 text-center">
          <Link
            href="/"
            className="font-serif text-3xl sm:text-5xl font-black tracking-tight text-ink hover:text-ink"
          >
            KKN 25 Cinangneng
          </Link>
          <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-muted">
            Universitas Ibn Khaldun Bogor
          </div>
        </div>
        <nav
          aria-label="Navigasi utama"
          className="flex items-center justify-between border-t border-rule py-2"
        >
          <button
            type="button"
            className="sm:hidden p-1 -ml-1"
            aria-label="Buka menu"
          >
            <Menu size={20} />
          </button>
          <ul className="hidden sm:flex gap-6 text-[12px] uppercase tracking-wider font-semibold">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-accent">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="p-1 -mr-1"
            aria-label="Pencarian (tidak tersedia)"
          >
            <Search size={18} />
          </button>
        </nav>
      </div>
    </header>
  );
}
