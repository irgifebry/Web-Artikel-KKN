"use client";

import { useEffect, useState } from "react";
import type { Komentar as KomentarT } from "@/types";
import { formatTanggal } from "@/lib/format";

const STORE = "kkn25:komentar:v1";
const MAX = 500;
const BAD = ["babi", "anjing", "bangsat", "kontol", "memek", "gila"];

function load(slug: string): KomentarT[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORE);
    if (!raw) return [];
    const all = JSON.parse(raw) as KomentarT[];
    return all.filter((k) => k.artikelSlug === slug);
  } catch {
    return [];
  }
}

function save(list: KomentarT[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORE, JSON.stringify(list));
}

function isClean(text: string): boolean {
  const lower = text.toLowerCase();
  return !BAD.some((w) => lower.includes(w));
}

export function Komentar({ slug }: { slug: string }) {
  const [list, setList] = useState<KomentarT[]>([]);
  const [nama, setNama] = useState("");
  const [isi, setIsi] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setList(load(slug));
  }, [slug]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const n = nama.trim();
    const t = isi.trim();
    if (n.length < 2) return setError("Nama minimal 2 karakter.");
    if (t.length < 4) return setError("Komentar minimal 4 karakter.");
    if (t.length > MAX) return setError(`Komentar maksimal ${MAX} karakter.`);
    if (!isClean(t) || !isClean(n))
      return setError("Komentar mengandung kata tidak pantas.");
    const item: KomentarT = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      artikelSlug: slug,
      nama: n,
      isi: t,
      tanggal: new Date().toISOString(),
    };
    const all = (() => {
      try {
        const raw = window.localStorage.getItem(STORE);
        return raw ? (JSON.parse(raw) as KomentarT[]) : [];
      } catch {
        return [];
      }
    })();
    const next = [...all, item];
    save(next);
    setList(load(slug));
    setIsi("");
  }

  return (
    <section aria-labelledby="komentar" className="not-prose">
      <h2 id="komentar" className="font-serif text-2xl font-black">
        Komentar ({list.length})
      </h2>
      <p className="mt-1 text-sm text-muted">
        Komentar disimpan di perangkat ini sebagai catatan diskusi.
      </p>

      <form onSubmit={submit} className="mt-4 space-y-3" noValidate>
        <div>
          <label htmlFor="kn" className="block text-sm font-semibold">
            Nama
          </label>
          <input
            id="kn"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
            minLength={2}
            maxLength={60}
            className="mt-1 w-full border border-ink px-3 py-2 text-sm focus:outline-none focus:border-accent"
          />
        </div>
        <div>
          <label htmlFor="ki" className="block text-sm font-semibold">
            Komentar
          </label>
          <textarea
            id="ki"
            value={isi}
            onChange={(e) => setIsi(e.target.value)}
            required
            minLength={4}
            maxLength={MAX}
            rows={4}
            className="mt-1 w-full border border-ink px-3 py-2 text-sm focus:outline-none focus:border-accent"
          />
          <div className="mt-1 text-[11px] text-muted text-right">
            {isi.length}/{MAX}
          </div>
        </div>
        {error ? (
          <p role="alert" className="text-sm text-accent">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          className="bg-ink text-paper px-4 py-2 text-sm font-semibold uppercase tracking-wider hover:bg-accent transition-colors"
        >
          Kirim
        </button>
      </form>

      {mounted && list.length ? (
        <ul className="mt-8 divide-y divide-rule border-t border-rule">
          {list
            .slice()
            .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
            .map((k) => (
              <li key={k.id} className="py-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold">{k.nama}</span>
                  <time
                    dateTime={k.tanggal}
                    className="text-[11px] text-muted"
                  >
                    {formatTanggal(k.tanggal.slice(0, 10))}
                  </time>
                </div>
                <p className="mt-1 text-[15px] leading-relaxed">{k.isi}</p>
              </li>
            ))}
        </ul>
      ) : mounted ? (
        <p className="mt-6 text-sm text-muted">Belum ada komentar.</p>
      ) : null}
    </section>
  );
}
