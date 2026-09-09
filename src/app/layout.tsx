import type { Metadata } from "next";
import { Lora, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Masthead } from "@/components/Masthead";
import { Footer } from "@/components/Footer";

const serif = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "KKN 25 Desa Cinangneng — Universitas Ibn Khaldun",
    template: "%s — KKN 25 Cinangneng",
  },
  description:
    "Laporan dan kegiatan hasil Kuliah Kerja Nyata Kelompok 25 Universitas Ibn Khaldun di Desa Cinangneng, Kabupaten Bogor, 2025.",
  authors: [{ name: "Irgi Febryansyah", url: "https://github.com/irgifebry" }],
  creator: "Irgi Febryansyah",
  publisher: "KKN 25 UIKA Bogor",
  metadataBase: new URL("https://kkn25-cinangneng.example.com"),
  openGraph: {
    title: "KKN 25 Desa Cinangneng — Universitas Ibn Khaldun",
    description:
      "Kegiatan pilihan hasil pengabdian masyarakat KKN 25 UIKA di Desa Cinangneng.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Masthead />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
