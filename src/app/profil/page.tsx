import type { Metadata } from "next";
import Link from "next/link";
import { profilKelompok } from "@/data/kelompok";
import { dosenPembimbing } from "@/data/anggota";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Profil Kelompok & Desa Cinangneng",
  description:
    "Profil lengkap Kelompok 25 KKN UIKA 2026, tema program pengabdian, dan informasi Desa Cinangneng, Tenjolaya, Bogor.",
  alternates: {
    canonical: "/profil/",
  },
  openGraph: {
    title: "Profil Kelompok — KKN 25 Cinangneng",
    description:
      "Profil lengkap Kelompok 25 KKN UIKA 2026, tema program pengabdian, dan informasi Desa Cinangneng, Tenjolaya, Bogor.",
    url: "/profil/",
    images: [siteConfig.ogImage],
  },
};

export default function ProfilPage() {
  return (
    <div className="container py-10 max-w-4xl">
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
            <span className="text-muted text-[13px]">NIDN: {dosenPembimbing.nip}</span>
          </dd>
        </div>
      </dl>

      <h2 className="mt-10 font-serif text-2xl font-black border-b-2 border-ink pb-2">
        Program Unggulan
      </h2>
      <ol className="mt-4 space-y-3 list-decimal pl-5 text-[16px]">
        {profilKelompok.programUnggulan.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/artikel/${p.slug}`}
              className="hover:text-accent font-semibold underline underline-offset-4 decoration-rule hover:decoration-accent transition-colors"
            >
              {p.nama}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
