export interface Produk {
  id: string;
  nama: string;
  kategori: "Laptop" | "Smartphone" | "Aksesoris";
  harga: string;
  deskripsi: string;
  spesifikasi: string[];
}

export const daftarProduk: Produk[] = [
  {
    id: "1",
    nama: "ASUS TUF Gaming A15",
    kategori: "Laptop",
    harga: "Rp 14.500.000",
    deskripsi: "Laptop gaming tangguh dengan sistem pendingin optimal untuk coding dan rendering.",
    spesifikasi: ["AMD Ryzen 7", "RAM 16GB DDR5", "SSD 512GB NVMe", "RTX 4050"],
  },
  {
    id: "2",
    nama: "MacBook Air M2",
    kategori: "Laptop",
    harga: "Rp 16.999.000",
    deskripsi: "Ultrabook ringan dengan daya tahan baterai seharian untuk produktivitas mobile.",
    spesifikasi: ["Apple M2 Chip", "RAM 8GB Unified", "SSD 256GB", "Layar 13.6 inci Liquid Retina"],
  },
  {
    id: "3",
    nama: "Samsung Galaxy S24",
    kategori: "Smartphone",
    harga: "Rp 13.200.000",
    deskripsi: "Smartphone flagship ringkas dengan layar Dynamic AMOLED 2X dan fitur AI terintegrasi.",
    spesifikasi: ["Exynos 2400", "RAM 8GB", "Storage 256GB", "Kamera Utama 50MP"],
  },
  {
    id: "4",
    nama: "Keychron K2 Mechanical Keyboard",
    kategori: "Aksesoris",
    harga: "Rp 1.350.000",
    deskripsi: "Keyboard mekanikal wireless layout 75% yang nyaman untuk mengetik kode berjam-jam.",
    spesifikasi: ["Brown Switch", "Bluetooth 5.1 & USB-C", "RGB Backlight", "Kompatibel Windows & Mac"],
  },
];