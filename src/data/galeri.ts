import type { GaleriFoto } from "@/types";

export type GaleriMinggu = {
  minggu: number;
  judul: string;
  rentangTanggal: string;
  foto: GaleriFoto[];
};

export const galeriMingguan: GaleriMinggu[] = [
  {
    minggu: 1,
    judul: "Minggu 1: Penerimaan, Mengajar & Pawai Ta'aruf",
    rentangTanggal: "27 Juli – 09 Agustus 2026",
    foto: [
      { src: "/img/galeri/m1_image1.jpeg", alt: "Penerimaan Mahasiswa KKN di Desa Cinangneng", caption: "Penerimaan & Pembukaan KKN 25 Desa Cinangneng", tanggal: "2026-07-27" },
      { src: "/img/galeri/m1_image5.jpeg", alt: "Kegiatan Mengajar Pengajian Sore", caption: "Pendampingan Mengajar Pengajian Sore", tanggal: "2026-07-28" },
      { src: "/img/galeri/m1_image8.jpeg", alt: "Kegiatan Pembelajaran di SMPIT Yashoda", caption: "Mengajar di SMPIT Yashoda", tanggal: "2026-07-29" },
      { src: "/img/galeri/m1_image10.jpeg", alt: "Pawai Ta'aruf Bersama Warga", caption: "Kegiatan Pawai Ta'aruf Sambut Muharram", tanggal: "2026-07-30" },
      { src: "/img/galeri/m1_image12.jpeg", alt: "Kerja Bakti Bersama Masyarakat", caption: "Kerja bakti pembersihan lingkungan posko & desa", tanggal: "2026-08-01" },
      { src: "/img/galeri/m1_image21.jpeg", alt: "Senam Pagi Bersama Ibu-Ibu PKK", caption: "Senam Sehat Minggu Pagi bersama Warga", tanggal: "2026-08-02" },
      { src: "/img/galeri/m1_image27.jpeg", alt: "Sosialisasi Program CERIA di SMPIT Yashoda", caption: "Sosialisasi Adab & Pendidikan SMPIT Yashoda", tanggal: "2026-08-03" },
      { src: "/img/galeri/m1_image38.jpeg", alt: "Pendampingan Posyandu Balita", caption: "Observasi & Pendampingan Posyandu Desa", tanggal: "2026-08-05" },
    ],
  },
  {
    minggu: 2,
    judul: "Minggu 2: Pengabdian Masyarakat & Persiapan Agustusan",
    rentangTanggal: "10 Agustus – 16 Agustus 2026",
    foto: [
      { src: "/img/galeri/m2_image1.jpeg", alt: "Mengajar Pengajian Ashar dan Maghrib", caption: "Pendampingan Pengajian Anak-anak", tanggal: "2026-08-10" },
      { src: "/img/galeri/m2_image5.jpeg", alt: "Rapat Koordinasi dengan Perangkat Desa", caption: "Rapat Koordinasi Program KKN & Desa", tanggal: "2026-08-11" },
      { src: "/img/galeri/m2_image8.jpeg", alt: "Bimbingan Belajar Malam Posko KKN", caption: "Bimbingan Belajar Siswa di Posko KKN", tanggal: "2026-08-12" },
      { src: "/img/galeri/m2_image13.jpeg", alt: "Pembuatan Plang & Penanda Jalan", caption: "Persiapan Sarana & Fasilitas Desa", tanggal: "2026-08-13" },
      { src: "/img/galeri/m2_image19.jpeg", alt: "Rapat Persiapan HUT Kemerdekaan RI", caption: "Rapat Bersama Karang Taruna & RT/RW", tanggal: "2026-08-14" },
      { src: "/img/galeri/m2_image23.jpeg", alt: "Kerja Bakti Pemasangan Bendera & Umbul-umbul", caption: "Pemasangan Dekorasi Kemerdekaan Desa", tanggal: "2026-08-15" },
      { src: "/img/galeri/m2_image29.jpeg", alt: "Persiapan Lomba Kemerdekaan RI", caption: "Finalisasi Konsep & Perlengkapan Lomba", tanggal: "2026-08-16" },
    ],
  },
  {
    minggu: 3,
    judul: "Minggu 3: Semarak 17 Agustus & Program Inovasi",
    rentangTanggal: "17 Agustus – 23 Agustus 2026",
    foto: [
      { src: "/img/galeri/m3_image1.jpeg", alt: "Upacara Bendera 17 Agustus di Kantor Desa", caption: "Upacara Kemerdekaan RI Ke-81 Desa Cinangneng", tanggal: "2026-08-17" },
      { src: "/img/galeri/m3_image5.jpeg", alt: "Pelaksanaan Lomba Kemerdekaan Bersama Warga", caption: "Lomba Kemerdekaan Anak-anak & Ibu-ibu", tanggal: "2026-08-17" },
      { src: "/img/galeri/m3_image10.jpeg", alt: "Pendampingan UMKM Shopee RT Doyok", caption: "Digitalisasi Foto Produk & Toko Shopee UMKM", tanggal: "2026-08-18" },
      { src: "/img/galeri/m3_image12.jpeg", alt: "Pembuatan Reflektor Jalan Paralon", caption: "Perakitan Reflektor Jalan Pipa Paralon", tanggal: "2026-08-19" },
      { src: "/img/galeri/m3_image16.jpeg", alt: "Pemasangan Reflektor Jalan di RW 01", caption: "Pemasangan Reflektor Jalan Minim Penerangan", tanggal: "2026-08-21" },
      { src: "/img/galeri/m3_image19.jpeg", alt: "Panggung Pentas Seni & Pembagian Hadiah", caption: "Malam Puncak Kemerdekaan & Pembagian Hadiah", tanggal: "2026-08-22" },
      { src: "/img/galeri/m3_image24.jpeg", alt: "Evaluasi Mingguan Bersama DPL", caption: "Kunjungan & Evaluasi DPL Ibu Dr. Yeni Raini", tanggal: "2026-08-23" },
    ],
  },
  {
    minggu: 4,
    judul: "Minggu 4: Pembagian Banner UMKM & Penutupan KKN",
    rentangTanggal: "24 Agustus – 31 Agustus 2026",
    foto: [
      { src: "/img/galeri/m4_image1.jpeg", alt: "Penyerahan Banner Promosi UMKM", caption: "Penyerahan Banner Promosi Usaha RT Doyok", tanggal: "2026-08-24" },
      { src: "/img/galeri/m4_image4.jpeg", alt: "Penutupan Program CERIA SMPIT Yashoda", caption: "Penutupan Mengajar & Kenang-kenangan SMPIT Yashoda", tanggal: "2026-08-25" },
      { src: "/img/galeri/m4_image7.jpeg", alt: "Penyerahan Plakat Reflektor Jalan ke RW 01", caption: "Serah Terima Inovasi Reflektor Jalan Perangkat RW", tanggal: "2026-08-25" },
      { src: "/img/galeri/m4_image10.jpeg", alt: "Perpisahan Pengajian Sore", caption: "Penutupan Mengajar Pengajian & Pamitan Santri", tanggal: "2026-08-26" },
      { src: "/img/galeri/m4_image18.jpeg", alt: "Malam Ramah Tamah Bersama Tokoh Masyarakat", caption: "Malam Silaturahmi Perpisahan Warga", tanggal: "2026-08-27" },
      { src: "/img/galeri/m4_image28.jpeg", alt: "Acara Penutupan KKN 25 di Kantor Desa Cinangneng", caption: "Acara Pelepasan & Penutupan Resmi KKN 25", tanggal: "2026-08-31" },
    ],
  },
];

export const galeri = galeriMingguan.flatMap((m) => m.foto);
