import { profilKelompok } from "@/data/kelompok";
import { anggota, dosenPembimbing } from "@/data/anggota";

export const metadata = {
  title: "Profil Kelompok",
  description: "Profil Kelompok 25 KKN UIKA 2026 di Desa Cinangneng.",
};

export default function ProfilPage() {
  return (
    <div className="container py-10 max-w-3xl">
      <div className="kicker">Profil</div>
      <h1 className="mt-1 font-serif text-4xl font-black">
        {profilKelompok.nama}
      </h1>
      <p className="mt-3 text-lg text-ink/80">{profilKelompok.tema}.</p>

      <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-[15px]">
        <div>
          <dt className="kicker">Lokasi</dt>
          <dd className="mt-1">
            {profilKelompok.desa}, Kec. {profilKelompok.kecamatan},{" "}
            {profilKelompok.kabupaten}, {profilKelompok.provinsi}
          </dd>
        </div>
        <div>
          <dt className="kicker">Periode</dt>
          <dd className="mt-1">{profilKelompok.periode}</dd>
        </div>
        <div>
          <dt className="kicker">Universitas</dt>
          <dd className="mt-1">{profilKelompok.universitas}</dd>
        </div>
        <div>
          <dt className="kicker">Dosen Pembimbing</dt>
          <dd className="mt-1">
            {dosenPembimbing.nama}
            <br />
            <span className="text-muted text-[13px]">
              {dosenPembimbing.prodi} &middot; NIP {dosenPembimbing.nip}
            </span>
          </dd>
        </div>
      </dl>

      <h2 className="mt-10 font-serif text-2xl font-black border-b-2 border-ink pb-2">
        Program Unggulan
      </h2>
      <ol className="mt-4 space-y-2 list-decimal pl-5 text-[16px]">
        {profilKelompok.programUnggulan.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ol>

      <h2 className="mt-10 font-serif text-2xl font-black border-b-2 border-ink pb-2">
        Daftar Anggota ({anggota.length})
      </h2>
      <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
        {anggota.map((m, idx) => (
          <li
            key={m.nama}
            className="flex items-baseline justify-between border-b border-rule py-1.5 text-[15px]"
          >
            <div>
              <span className="text-[12px] text-muted w-6 inline-block">{idx + 1}.</span>
              <span className="font-semibold">{m.nama}</span>
            </div>
            {m.nim ? <span className="text-[12px] text-muted font-mono">{m.nim}</span> : null}
          </li>
        ))}
      </ul>

      <h2 className="mt-10 font-serif text-2xl font-black border-b-2 border-ink pb-2">
        Kontak
      </h2>
      <p className="mt-4 text-[15px]">
        {profilKelompok.kontak.email}
        <br />
        {profilKelompok.kontak.alamat}
      </p>
    </div>
  );
}
