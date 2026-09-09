"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { JejakDiDesaLogo } from "@/components/JejakDiDesaLogo";

const nav = [
  { href: "/", label: "Beranda" },
  { href: "/artikel", label: "Jejak Kami" },
  { href: "/galeri", label: "Galeri" },
  { href: "/anggota", label: "DPL & Anggota" },
  { href: "/profil", label: "Profil" },
];

const today = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function Masthead() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="border-b-2 border-ink bg-paper sticky top-0 z-30">
      <div className="container">
        <div className="flex items-center justify-between border-b border-rule py-2 text-[11px] uppercase tracking-wider text-muted">
          <time dateTime={new Date().toISOString().slice(0, 10)}>{today}</time>
        </div>
        <div className="py-3 text-center">
          <Link
            href="/"
            className="group inline-flex flex-col items-center hover:opacity-90 transition-opacity"
            aria-label="Jejak Di Desa"
          >
            <JejakDiDesaLogo className="h-16 sm:h-20 w-auto" />
          </Link>
          <div className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-muted font-sans">
            KKN 25 Cinangneng &middot; Universitas Ibn Khaldun Bogor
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
              className="sm:hidden p-1 -ml-1 text-ink focus:outline-none transition-transform duration-300 active:scale-95"
              aria-label={isOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isOpen}
            >
              <div className={`transition-transform duration-300 ${isOpen ? "rotate-90" : "rotate-0"}`}>
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </div>
            </button>
            <ul className="hidden sm:flex gap-6 text-[12px] uppercase tracking-wider font-semibold">
              {nav.map((n) => {
                const active = isActive(n.href);
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className={`relative py-1 transition-colors ${
                        active
                          ? "text-accent font-bold border-b-2 border-accent"
                          : "text-ink hover:text-accent"
                      }`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Mobile menu dropdown */}
          <div
            className={`grid sm:hidden transition-all duration-300 ease-in-out ${
              isOpen
                ? "grid-rows-[1fr] opacity-100 mt-2 pt-2 border-t border-rule"
                : "grid-rows-[0fr] opacity-0 mt-0 pt-0 border-t-0"
            }`}
          >
            <div className="overflow-hidden">
              <ul className="space-y-2 text-[13px] uppercase tracking-wider font-semibold text-center pb-1">
                {nav.map((n, i) => {
                  const active = isActive(n.href);
                  return (
                    <li
                      key={n.href}
                      className={`transition-all duration-300 delay-[${i * 50}ms] ${
                        isOpen
                          ? "translate-y-0 opacity-100"
                          : "-translate-y-2 opacity-0"
                      }`}
                    >
                      <Link
                        href={n.href}
                        onClick={() => setIsOpen(false)}
                        className={`block py-1.5 transition-colors ${
                          active
                            ? "text-accent font-bold underline underline-offset-4 decoration-2 decoration-accent"
                            : "hover:text-accent active:text-accent"
                        }`}
                      >
                        {n.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
