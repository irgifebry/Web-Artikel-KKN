import { anggota, dosenPembimbing } from "@/data/anggota";
import { initials } from "@/lib/format";

export const metadata = {
  title: "Anggota",
  description: "Daftar anggota Kelompok 25 KKN UIKA 2025.",
};

export default function AnggotaPage() {
  return (
    <div className="container py-10">
      <header className="border-b-2 border-ink pb-4 mb-8">
        <div className="kicker">Tim</div>
        <h1 className="mt-1 font-serif text-4xl font-black">Anggota</h1>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {anggota.map((m) => (
          <article
            key={m.nim}
            className="border border-rule p-5 text-center"
          >
            <div
              aria-hidden="true"
              className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-ink text-paper font-serif text-2xl"
            >
              {initials(m.nama)}
            </div>
            <h2 className="mt-3 font-serif text-lg font-bold">{m.nama}</h2>
            <p className="text-[12px] text-muted mt-1">{m.nim}</p>
            <p className="mt-2 text-sm">
              <span className="font-semibold">{m.peran}</span>
            </p>
            <p className="text-[13px] text-muted">{m.prodi}</p>
          </article>
        ))}
      </div>

      <section className="mt-12 border-t-2 border-ink pt-6">
        <div className="kicker">Dosen Pembimbing</div>
        <p className="mt-2 font-serif text-2xl font-bold">
          {dosenPembimbing.nama}
        </p>
        <p className="text-[13px] text-muted">
          {dosenPembimbing.prodi} &middot; NIP {dosenPembimbing.nip}
        </p>
      </section>
    </div>
  );
}
