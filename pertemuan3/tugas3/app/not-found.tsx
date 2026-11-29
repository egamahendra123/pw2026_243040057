import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
      <p className="text-4xl font-extrabold text-slate-900">404</p>
      <h1 className="mt-2 text-xl font-bold text-slate-800">
        Halaman atau Produk Tidak Ditemukan
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">
        URL yang kamu buka tidak tersedia atau ID produk yang dicari tidak ada
        dalam katalog kami.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}