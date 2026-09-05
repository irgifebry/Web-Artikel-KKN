import { profilKelompok } from "@/data/kelompok";
import { anggota, dosenPembimbing, deptMap } from "@/data/anggota";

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
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b-2 border-ink text-[12px] uppercase tracking-wider text-muted">
              <th className="py-2 pr-2 w-8">No</th>
              <th className="py-2 px-2">Nama</th>
              <th className="py-2 px-2">NPM</th>
              <th className="py-2 pl-2">Fakultas &amp; Program Studi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {anggota.map((m, idx) => (
              <tr key={m.nama} className="hover:bg-paper/50">
                <td className="py-2 pr-2 text-muted text-[12px]">{idx + 1}.</td>
                <td className="py-2 px-2 font-semibold">{m.nama}</td>
                <td className="py-2 px-2 font-mono text-[12px] text-muted">{m.nim || "-"}</td>
                <td className="py-2 pl-2 text-[13px]">
                  {m.prodi ? (
                    <span>
                      <strong className="font-semibold text-ink">{m.prodi}</strong>
                      <span className="text-muted text-[12px] block">{deptMap[m.prodi] || ""}</span>
                    </span>
                  ) : (
                    "-"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
