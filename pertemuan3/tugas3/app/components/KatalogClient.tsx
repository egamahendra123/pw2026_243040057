"use client";

import { useState } from "react";
import Link from "next/link";
import { Produk } from "../data/produk";

const kategoriList = ["Semua", "Laptop", "Smartphone", "Aksesoris"];

export default function KatalogClient({ daftarProduk }: { daftarProduk: Produk[] }) {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");

  const produkTersaring =
    kategoriAktif === "Semua"
      ? daftarProduk
      : daftarProduk.filter((item) => item.kategori === kategoriAktif);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {kategoriList.map((kat) => (
          <button
            key={kat}
            type="button"
            onClick={() => setKategoriAktif(kat)}
            className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium transition ${
              kategoriAktif === kat
                ? "bg-indigo-600 text-white shadow-xs"
                : "border border-zinc-200 bg-white text-zinc-700 hover:border-indigo-300 hover:bg-indigo-50"
            }`}
          >
            {kat}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {produkTersaring.map((produk) => (
          <Link
            key={produk.id}
            href={`/katalog/${produk.id}`}
            className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-indigo-400 hover:shadow-md"
          >
            <div>
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {produk.kategori}
              </span>
              <h2 className="mt-3 text-lg font-bold text-zinc-900">
                {produk.nama}
              </h2>
              <p className="mt-1 text-sm text-zinc-600">{produk.deskripsi}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
              <span className="text-sm font-bold text-zinc-900">
                {produk.harga}
              </span>
              <span className="text-xs font-semibold text-indigo-600">
                Lihat Detail &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}