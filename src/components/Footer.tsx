import { profilKelompok } from "@/data/kelompok";
import { JejakDiDesaLogo } from "@/components/JejakDiDesaLogo";

export function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-ink bg-paper">
      <div className="container py-10">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-8 text-center sm:text-left">
          <div>
            <div className="flex items-center justify-center sm:justify-start">
              <JejakDiDesaLogo className="h-10 sm:h-12 w-auto" />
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
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-rule pt-4 text-[11px] text-muted text-center sm:text-left">
          <div className="uppercase tracking-wider">
            © 2026 JejakDiDesa &middot; KKN 25 Cinangneng UIKA
          </div>
          <div>
            <span>Dibuat oleh </span>
            <a
              href="https://github.com/irgifebry"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink hover:text-accent underline underline-offset-2 decoration-rule hover:decoration-accent transition-colors"
            >
              Irgi Febryansyah
            </a>
            <span className="text-muted/60"> (Teknik Informatika)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
