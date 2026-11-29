import { daftarProduk } from "../data/produk";
import KatalogClient from "../components/KatalogClient";

export default function KatalogPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Katalog Produk</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Filter produk berdasarkan kategori yang tersedia.
        </p>
      </div>

      <KatalogClient daftarProduk={daftarProduk} />
    </div>
  );
}