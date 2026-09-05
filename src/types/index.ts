export type Artikel = {
  slug: string;
  judul: string;
  kicker: string;
  dek: string;
  isi: string;
  penulis: string[];
  tanggal: string;
  cover: string;
  featured: boolean;
  tag: string[];
  lokasi?: string;
};

export type Komentar = {
  id: string;
  artikelSlug: string;
  nama: string;
  isi: string;
  tanggal: string;
};

export type Anggota = {
  nama: string;
  nim: string;
  fakultas: string;
  kodeProdi: string;
  prodi: string;
  peran?: string;
  foto?: string;
  divisi?: "BPH" | "PDD" | "Humas" | "Acara" | "Logistik";
};

export type GaleriFoto = {
  src: string;
  alt: string;
  caption?: string;
  tanggal?: string;
};
