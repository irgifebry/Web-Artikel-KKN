"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/artikel", label: "Artikel" },
  { href: "/profil", label: "Profil" },
  { href: "/galeri", label: "Galeri" },
  { href: "/anggota", label: "DPL & Anggota" },
];

const today = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function Masthead() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="border-b-2 border-ink bg-paper sticky top-0 z-30">
      <div className="container">
        <div className="flex items-center justify-between border-b border-rule py-2 text-[11px] uppercase tracking-wider text-muted">
          <time dateTime={new Date().toISOString().slice(0, 10)}>{today}</time>
        </div>
        <div className="py-4 text-center">
          <Link
            href="/"
            className="font-serif text-2xl sm:text-3xl font-black tracking-tight text-ink hover:text-ink"
          >
            KKN 25 Cinangneng
          </Link>
          <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-muted">
            Universitas Ibn Khaldun Bogor
          </div>
        </div>
        <nav
          aria-label="Navigasi utama"
          className="border-t border-rule py-2"
        >
          <div className="flex items-center justify-between sm:justify-center">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="sm:hidden p-1 -ml-1 text-ink focus:outline-none"
              aria-label={isOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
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
          </div>

          {/* Mobile menu dropdown */}
          {isOpen && (
            <ul className="sm:hidden mt-2 pt-2 border-t border-rule space-y-2 text-[13px] uppercase tracking-wider font-semibold text-center animate-slideDown">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-1.5 hover:text-accent"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </div>
    </header>
  );
}
