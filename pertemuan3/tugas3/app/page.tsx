import Link from "next/link";
import { daftarProduk } from "./data/produk";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-600 p-8 text-white shadow-md sm:p-12">
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-indigo-100">
          Katalog Perangkat Digital
        </span>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
          Temukan Perangkat Terbaik untuk Produktivitasmu
        </h1>
        <p className="mt-3 max-w-xl text-sm text-indigo-100 sm:text-base">
          Jelajahi pilihan laptop, smartphone, dan aksesoris pilihan lengkap
          dengan rincian spesifikasi dan estimasi harga.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/katalog"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Lihat Semua Produk
          </Link>
          <Link
            href="/tentang"
            className="rounded-xl border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            Tentang Kami
          </Link>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-zinc-900">
          Produk Unggulan
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {daftarProduk.slice(0, 2).map((produk) => (
            <Link
              key={produk.id}
              href={`/katalog/${produk.id}`}
              className="rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-indigo-400 hover:shadow-md"
            >
              <span className="text-xs font-semibold text-indigo-600">
                {produk.kategori}
              </span>
              <h3 className="mt-1 text-lg font-bold text-zinc-900">
                {produk.nama}
              </h3>
              <p className="mt-1 text-sm text-zinc-600">{produk.deskripsi}</p>
              <p className="mt-4 text-sm font-bold text-indigo-700">
                {produk.harga}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}