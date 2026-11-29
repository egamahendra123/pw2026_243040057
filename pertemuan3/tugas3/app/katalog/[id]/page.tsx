import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarProduk } from "../../data/produk";

export const instant = false;

interface DetailProdukPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return daftarProduk.map((produk) => ({
    id: produk.id,
  }));
}

export default async function DetailProdukPage({
  params,
}: DetailProdukPageProps) {
  const { id } = await params;
  const produk = daftarProduk.find((item) => item.id === id);

  if (!produk) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/katalog"
        className="inline-block text-sm font-semibold text-zinc-600 hover:text-indigo-600"
      >
        &larr; Kembali ke Katalog
      </Link>

      <article className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {produk.kategori}
        </span>
        <h1 className="mt-3 text-2xl font-bold text-zinc-900 sm:text-3xl">
          {produk.nama}
        </h1>
        <p className="mt-2 text-lg font-bold text-indigo-700">{produk.harga}</p>
        <p className="mt-4 text-sm leading-relaxed text-zinc-600">
          {produk.deskripsi}
        </p>

        <div className="mt-6 border-t border-zinc-100 pt-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-zinc-500">
            Spesifikasi Utama
          </h2>
          <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-zinc-700">
            {produk.spesifikasi.map((spek) => (
              <li key={spek}>{spek}</li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}