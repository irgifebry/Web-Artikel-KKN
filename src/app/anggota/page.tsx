import { anggota, dosenPembimbing } from "@/data/anggota";
import { AnggotaGrid } from "@/components/AnggotaGrid";

export const metadata = {
  title: "DPL & Anggota",
  description: "Daftar DPL dan anggota Kelompok 25 KKN UIKA 2026 berdasarkan divisi.",
};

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

      <AnggotaGrid anggota={anggota} />
    </div>
  );
}
