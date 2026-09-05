import Image from "next/image";
import { anggota, dosenPembimbing } from "@/data/anggota";
import { initials } from "@/lib/format";
import type { Anggota } from "@/types";

export const metadata = {
  title: "DPL & Anggota",
  description: "Daftar DPL dan anggota Kelompok 25 KKN UIKA 2026 berdasarkan divisi.",
};

const DIVISI_LIST: { id: NonNullable<Anggota["divisi"]>; nama: string; deskripsi: string }[] = [
  { id: "BPH", nama: "Badan Pengurus Harian (BPH)", deskripsi: "Pengarah dan penanggung jawab utama kegiatan KKN" },
  { id: "PDD", nama: "Publikasi, Dekorasi & Dokumentasi (PDD)", deskripsi: "Pengelola konten digital, fotografi, dan media publikasi" },
  { id: "Humas", nama: "Hubungan Masyarakat (Humas)", deskripsi: "Penghubung komunikasi dengan pihak desa dan warga" },
  { id: "Acara", nama: "Divisi Acara", deskripsi: "Perencana dan pelaksana seluruh agenda kegiatan KKN" },
  { id: "Logistik", nama: "Divisi Logistik & Perlengkapan", deskripsi: "Penanggung jawab operasional, konsumsi, dan sarana" },
];

export default function AnggotaPage() {
  return (
    <div className="container py-10">
      <header className="border-b-2 border-ink pb-4 mb-8">
        <div className="kicker">Struktur Organisasi</div>
        <h1 className="mt-1 font-serif text-4xl font-black">DPL & Anggota Kelompok ({anggota.length})</h1>
      </header>

      <section className="mb-10 border-b-2 border-ink pb-6">
        <div className="kicker">Dosen Pembimbing Lapangan</div>
        <p className="mt-2 font-serif text-2xl font-bold">
          {dosenPembimbing.nama}
        </p>
        <p className="text-[13px] text-muted mt-0.5">
          NIDN {dosenPembimbing.nip}
        </p>
      </section>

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
                      <div className="relative shrink-0 w-14 h-14 rounded-full overflow-hidden border border-rule bg-rule">
                        <Image
                          src={m.foto}
                          alt={m.nama}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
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
    </div>
  );
}
