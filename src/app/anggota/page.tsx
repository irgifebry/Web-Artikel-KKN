import type { Metadata } from "next";
import { anggota, dosenPembimbing } from "@/data/anggota";
import { AnggotaGrid } from "@/components/AnggotaGrid";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "DPL & Anggota Kelompok",
  description:
    "Daftar Dosen Pembimbing Lapangan (DPL) dan seluruh anggota mahasiswa Kelompok 25 KKN UIKA 2026 berdasarkan divisi.",
  alternates: {
    canonical: "/anggota/",
  },
  openGraph: {
    title: "DPL & Anggota — KKN 25 Cinangneng",
    description:
      "Daftar Dosen Pembimbing Lapangan (DPL) dan seluruh anggota mahasiswa Kelompok 25 KKN UIKA 2026 berdasarkan divisi.",
    url: "/anggota/",
    images: [siteConfig.ogImage],
  },
};

export default function AnggotaPage() {
  return (
    <div className="container py-10">
      <header className="border-b-2 border-ink pb-4 mb-8">
        <div className="kicker">Struktur Kelompok</div>
        <h1 className="mt-1 font-serif text-4xl font-black">DPL & Anggota Kelompok ({anggota.length})</h1>
      </header>

      <AnggotaGrid anggota={anggota} dosenPembimbing={dosenPembimbing} />
    </div>
  );
}
