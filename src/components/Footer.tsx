import { profilKelompok } from "@/data/kelompok";

export function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-ink bg-paper">
      <div className="container py-10">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8 text-center sm:text-left">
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
          <div className="sm:text-right">
            <div className="kicker mb-3">Media Sosial</div>
            <ul className="space-y-1 text-sm">
              <li>
                <a
                  href="https://www.instagram.com/jejakdidesa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  Instagram (@jejakdidesa)
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@kkn25desacinangneng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  TikTok (@kkn25desacinangneng)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-center sm:items-center justify-between gap-2 border-t border-rule pt-4 text-[11px] uppercase tracking-wider text-muted text-center sm:text-left">
          <div>
            ©2026 JejakDiDesa — {profilKelompok.periode}
          </div>
        </div>
      </div>
    </footer>
  );
}
