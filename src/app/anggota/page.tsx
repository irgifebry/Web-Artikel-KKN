import { anggota, dosenPembimbing } from "@/data/anggota";
import { initials } from "@/lib/format";

export const metadata = {
  title: "Anggota",
  description: "Daftar anggota Kelompok 25 KKN UIKA 2026.",
};

export default function AnggotaPage() {
  return (
    <div className="container py-10">
      <header className="border-b-2 border-ink pb-4 mb-8">
        <div className="kicker">Tim</div>
        <h1 className="mt-1 font-serif text-4xl font-black">Anggota ({anggota.length})</h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {anggota.map((m) => (
          <article
            key={m.nim}
            className="border border-rule p-4 flex items-center gap-4"
          >
            <div
              aria-hidden="true"
              className="shrink-0 grid place-items-center w-12 h-12 rounded-full bg-ink text-paper font-serif text-lg font-bold"
            >
              {initials(m.nama)}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-base font-bold leading-snug truncate">{m.nama}</h2>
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

      <section className="mt-12 border-t-2 border-ink pt-6">
        <div className="kicker">Dosen Pembimbing</div>
        <p className="mt-2 font-serif text-2xl font-bold">
          {dosenPembimbing.nama}
        </p>
        <p className="text-[13px] text-muted">
          {dosenPembimbing.prodi} &middot; NIDN {dosenPembimbing.nip}
        </p>
      </section>
    </div>
  );
}
