"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { initials } from "@/lib/format";
import type { Anggota } from "@/types";
import { X } from "lucide-react";

type DPL = {
  nama: string;
  nip: string;
  prodi: string;
  foto?: string;
};

type ModalPerson = {
  nama: string;
  foto: string;
  peran?: string;
  divisi?: string;
  idLabel: string; // "NPM" atau "NIDN"
  idValue: string;
  prodi?: string;
  kodeProdi?: string;
  fakultas?: string;
};

const DIVISI_LIST: { id: NonNullable<Anggota["divisi"]>; nama: string; deskripsi: string }[] = [
  { id: "BPH", nama: "Badan Pengurus Harian (BPH)", deskripsi: "Pengarah dan penanggung jawab utama kegiatan KKN" },
  { id: "PDD", nama: "Publikasi, Dekorasi & Dokumentasi (PDD)", deskripsi: "Pengelola konten digital, fotografi, dan media publikasi" },
  { id: "Humas", nama: "Hubungan Masyarakat (Humas)", deskripsi: "Penghubung komunikasi dengan pihak desa dan warga" },
  { id: "Acara", nama: "Divisi Acara", deskripsi: "Perencana dan pelaksana seluruh agenda kegiatan KKN" },
  { id: "Logistik", nama: "Divisi Logistik & Perlengkapan", deskripsi: "Penanggung jawab operasional, konsumsi, dan sarana" },
];

export function AnggotaGrid({
  anggota,
  dosenPembimbing,
}: {
  anggota: Anggota[];
  dosenPembimbing?: DPL;
}) {
  const [selectedPerson, setSelectedPerson] = useState<ModalPerson | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPerson(null);
    };
    if (selectedPerson) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPerson]);

  return (
    <>
      {dosenPembimbing && (
        <section className="mb-10 border-b-2 border-ink pb-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {dosenPembimbing.foto ? (
            <button
              type="button"
              onClick={() =>
                setSelectedPerson({
                  nama: dosenPembimbing.nama,
                  foto: dosenPembimbing.foto!,
                  peran: "Dosen Pembimbing Lapangan",
                  idLabel: "NIDN",
                  idValue: dosenPembimbing.nip,
                  prodi: dosenPembimbing.prodi,
                })
              }
              className="relative shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-ink bg-rule shadow-sm focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer group transition-transform duration-200 active:scale-90 hover:scale-105"
              title="Klik untuk memperbesar foto DPL & lihat detail"
            >
              <Image
                src={dosenPembimbing.foto}
                alt={dosenPembimbing.nama}
                fill
                sizes="(max-width: 640px) 112px, 128px"
                loading="lazy"
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </button>
          ) : (
            <div
              aria-hidden="true"
              className="shrink-0 grid place-items-center w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-ink text-paper font-serif text-2xl font-bold"
            >
              {initials(dosenPembimbing.nama)}
            </div>
          )}
          <div className="text-center sm:text-left">
            <div className="kicker">Dosen Pembimbing Lapangan</div>
            <p className="mt-2 font-serif text-2xl font-bold">
              {dosenPembimbing.nama}
            </p>
            <p className="text-[13px] text-muted mt-0.5">
              NIDN: {dosenPembimbing.nip}
            </p>
          </div>
        </section>
      )}

      <div className="space-y-12">
        {DIVISI_LIST.map((div) => {
          const anggotaDivisi = anggota.filter((m) => m.divisi === div.id);
          if (anggotaDivisi.length === 0) return null;

          return (
            <section key={div.id}>
              <div className="border-b border-ink pb-2 mb-4">
                <h2 className="font-serif text-2xl font-black">{div.nama}</h2>
                <p className="text-xs text-muted">{div.deskripsi}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {anggotaDivisi.map((m) => (
                  <article
                    key={m.nim}
                    className="border border-rule p-4 flex items-center gap-4 bg-paper hover-lift"
                  >
                    {m.foto ? (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedPerson({
                            nama: m.nama,
                            foto: m.foto!,
                            peran: m.peran,
                            divisi: m.divisi,
                            idLabel: "NPM",
                            idValue: m.nim,
                            prodi: m.prodi,
                            kodeProdi: m.kodeProdi,
                            fakultas: m.fakultas,
                          })
                        }
                        className="relative shrink-0 w-14 h-14 rounded-full overflow-hidden border border-rule bg-rule focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer group transition-transform duration-200 active:scale-90 hover:scale-105"
                        title="Klik untuk memperbesar foto & lihat detail"
                      >
                        <Image
                          src={m.foto}
                          alt={m.nama}
                          fill
                          sizes="56px"
                          loading="lazy"
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </button>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="shrink-0 grid place-items-center w-14 h-14 rounded-full bg-ink text-paper font-serif text-lg font-bold"
                      >
                        {initials(m.nama)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-base font-bold leading-snug truncate">{m.nama}</h3>
                      {m.peran && (
                        <span className="inline-block mt-0.5 px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-bold bg-accent text-paper rounded-sm">
                          {m.peran}
                        </span>
                      )}
                      <p className="text-[11px] text-muted font-mono mt-0.5">
                        NPM: {m.nim}
                      </p>
                      <p className="text-[12px] text-muted mt-1 leading-tight">
                        <span className="font-semibold text-ink">[{m.kodeProdi}]</span> {m.prodi}
                        <span className="block text-[11px] text-muted/80 truncate">{m.fakultas}</span>
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Modal Lightbox Preview dengan Data Lengkap */}
      {selectedPerson && selectedPerson.foto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setSelectedPerson(null)}
        >
          <div
            className="relative bg-paper border-2 border-ink p-6 max-w-sm w-full rounded-lg shadow-2xl animate-popIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPerson(null)}
              className="absolute top-3 right-3 p-1.5 text-ink hover:text-accent focus:outline-none transition-colors"
              aria-label="Tutup modal"
            >
              <X size={22} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden border-4 border-ink shadow-md mb-4 bg-rule">
                <Image
                  src={selectedPerson.foto}
                  alt={selectedPerson.nama}
                  fill
                  sizes="(max-width: 640px) 192px, 240px"
                  className="object-cover"
                  priority
                />
              </div>

              <h3 className="font-serif text-2xl font-black text-ink">{selectedPerson.nama}</h3>

              <div className="flex flex-wrap justify-center gap-1.5 mt-2">
                {selectedPerson.peran && (
                  <span className="px-2 py-0.5 text-[11px] uppercase tracking-wider font-bold bg-accent text-paper rounded-sm">
                    {selectedPerson.peran}
                  </span>
                )}
                {selectedPerson.divisi && (
                  <span className="px-2 py-0.5 text-[11px] uppercase tracking-wider font-bold border border-ink text-ink rounded-sm">
                    Divisi {selectedPerson.divisi}
                  </span>
                )}
              </div>

              <div className="mt-4 w-full border-t border-rule pt-3 text-left space-y-1.5 text-xs">
                <div className="flex justify-between py-0.5 border-b border-rule/60">
                  <span className="text-muted">{selectedPerson.idLabel}:</span>
                  <span className="font-mono font-bold text-ink">{selectedPerson.idValue}</span>
                </div>
                {selectedPerson.prodi && (
                  <div className="flex justify-between py-0.5 border-b border-rule/60">
                    <span className="text-muted">Program Studi:</span>
                    <span className="font-semibold text-ink text-right">
                      {selectedPerson.kodeProdi ? `[${selectedPerson.kodeProdi}] ` : ""}
                      {selectedPerson.prodi}
                    </span>
                  </div>
                )}
                {selectedPerson.fakultas && (
                  <div className="flex justify-between py-0.5">
                    <span className="text-muted">Fakultas:</span>
                    <span className="font-medium text-ink text-right">{selectedPerson.fakultas}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
