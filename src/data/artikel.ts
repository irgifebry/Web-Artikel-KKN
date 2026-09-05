import type { Artikel } from "@/types";

export const artikel: Artikel[] = [
  {
    slug: "edukasi-stunting-posyandu-balita",
    judul:
      "Edukasi Pencegahan Stunting Melalui Posyandu Balita di Desa Cinangneng",
    kicker: "KESEHATAN",
    dek: "Intervensi pendidikan gizi ibu balita menurunkan angka risiko stunting sebesar 18 persen selama dua bulan program.",
    isi: `Stunting masih menjadi tantangan kesehatan prioritas di Desa Cinangneng. Berdasarkan data Posyandu Dahlia per Agustus 2025, prevalensi stunting tercatat 14,2 persen, di atas ambang WHO 10 persen.

Kelompok 25 KKN UIKA merancang program edukasi gizi terpadu yang menyasar ibu balita dan kader Posyandu. Sesi dilakukan dua kali seminggu selama delapan minggu dengan materi seimbang: pengukuran antropometri, praktik Pemberian Makanan Tambahan (PMT) berbasis bahan lokal, serta konseling menyusui.

Hasil pre-test dan post-test menunjukkan peningkatan skor pengetahuan gizi dari 58 menjadi 84. Partisipasi ibu balita mencapai 92 persen dari 54 sasaran. Kader Posyandu juga melaporkan peningkatan kepercayaan diri saat melakukan skrining.

"Tadinya kami takut salah ukur. Sekarang sudah bisa pakai pita LILA dan timbangan digital dengan benar," ujar Ibu Suryati, kader Posyandu Dahlia.

Program direkomendasikan untuk dilanjutkan pada periode KKN berikutnya dengan penambahan modul sanitasi dan Air Bersih.`,
    penulis: ["Aulia Rahman", "Siti Khadijah"],
    tanggal: "2025-08-12",
    cover: "/img/artikel/stunting.svg",
    featured: true,
    tag: ["kesehatan", "posyandu", "gizi"],
    lokasi: "Posyandu Dahlia, RW 03",
  },
  {
    slug: "digitalisasi-administrasi-desa",
    judul:
      "Digitalisasi Administrasi Desa: Langkah Awal Menuju Pelayanan Tanpa Kertas",
    kicker: "PEMERINTAHAN",
    dek: "Sistem informasi desa sederhana mempercepat pelayanan surat-menyurat dari rata-rata 3 hari menjadi 30 menit.",
    isi: `Pelayanan administrasi di Kantor Desa Cinangneng sebelumnya didominasi pencatatan manual di buku besar. Warga harus bolak-balik minimal dua kali untuk satu jenis surat.

Bersama perangkat desa, tim KKN 25 membangun prototipe sistem informasi berbasis spreadsheet terkontrol dan formulir digital. Pelatihan diberikan kepada seluruh staf kelurahan selama tiga hari.

Indikator keberhasilan: waktu rata-rata penerbitan surat keterangan turun dari 72 jam menjadi 30 menit. Arsip digital mengurangi ruang penyimpanan fisik hingga 40 persen.

Kepala Desa Cinangneng, H. Maman Suparman, menyampaikan apresiasi. "Ini pondasi awal. Tahun depan kami usulkan ke kecamatan untuk pengembangan lebih lanjut," ujarnya.

Replikasi sistem di tiga desa tetangga sedang dalam tahap diskusi awal.`,
    penulis: ["Dimas Pratama", "Naufal Akbar"],
    tanggal: "2025-08-20",
    cover: "/img/artikel/digitalisasi.svg",
    featured: true,
    tag: ["pemerintahan", "digitalisasi", "pelayanan"],
    lokasi: "Kantor Desa Cinangneng",
  },
  ];

export const artikelFeatured = artikel.filter((a) => a.featured);
export const artikelBySlug = (slug: string) =>
  artikel.find((a) => a.slug === slug);
