import Link from "next/link";
import { profilKelompok } from "@/data/kelompok";

export function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-ink bg-paper">
      <div className="container py-10">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="font-serif text-2xl font-black">
              KKN 25 Cinangneng
            </div>
            <p className="mt-2 text-sm text-muted">
              {profilKelompok.universitas}
              <br />
              {profilKelompok.desa}, Kec. {profilKelompok.kecamatan},{" "}
              {profilKelompok.kabupaten}
            </p>
          </div>
          <div>
            <div className="kicker mb-3">Kontak</div>
            <p className="text-sm">
              {profilKelompok.kontak.email}
              <br />
              {profilKelompok.kontak.alamat}
            </p>
          </div>
          <div>
            <div className="kicker mb-3">Navigasi</div>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href="/artikel" className="hover:text-accent">
                  Daftar Artikel
                </Link>
              </li>
              <li>
                <Link href="/profil" className="hover:text-accent">
                  Profil Kelompok
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-accent">
                  Galeri
                </Link>
              </li>
              <li>
                <Link href="/anggota" className="hover:text-accent">
                  Anggota
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-rule pt-4 text-[11px] uppercase tracking-wider text-muted">
          <div>
            © {new Date().getFullYear()} KKN 25 UIKA — {profilKelompok.periode}
          </div>
          <div>Laporan Pengabdian Masyarakat</div>
        </div>
      </div>
    </footer>
  );
}
