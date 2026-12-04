export interface BarangInventaris {
  id: number;
  nama: string;
  kategori: string;
  stok: number;
  kondisi: "Baik" | "Perlu Servis" | "Rusak";
}

export const dataInventaris: BarangInventaris[] = [
  { id: 1, nama: "Kamera DSLR Canon EOS 200D", kategori: "Dokumentasi", stok: 2, kondisi: "Baik" },
  { id: 2, nama: "Sound System Portable", kategori: "Perlengkapan Acara", stok: 1, kondisi: "Baik" },
  { id: 3, nama: "Proyektor Epson EB-X500", kategori: "Elektronik", stok: 3, kondisi: "Perlu Servis" },
];