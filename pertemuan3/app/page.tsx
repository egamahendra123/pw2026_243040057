import Link from "next/link";
import { bukuList } from "./data/Buku";

export default function Home() {
  return (
    <div className="space-y-10 rounded-3xl bg-slate-50 p-6 text-slate-900 shadow-sm sm:p-8">
      <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-8 text-white shadow-md sm:p-10">
        <span className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-medium text-indigo-200 ring-1 ring-white/15">
          Perpustakaan Mini Teknik Informatika
        </span>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Selamat Datang di BacaKampus
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Cari koleksi buku pemrograman, web development, UI/UX, dan sistem
          komputer. Cek ketersediaan rak langsung sebelum berkunjung ke
          perpustakaan.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/buku"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-indigo-50"
          >
            Lihat Katalog Buku
          </Link>
          <Link
            href="/about"
            className="rounded-xl border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            Info Layanan
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
              Buku Rekomendasi
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Pilihan bacaan menarik yang tersedia di ruang baca
            </p>
          </div>

          <Link
            href="/buku"
            className="rounded-lg px-3 py-1.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Semua Koleksi &rarr;
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {bukuList.map((buku) => (
            <Link
              key={String(buku.id)}
              href={`/buku/${buku.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl transition group-hover:scale-105 group-hover:bg-indigo-100">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl transition group-hover:scale-105 group-hover:bg-indigo-100">
                    📘
                  </div>
                </div>

                <h3 className="mt-4 text-base font-bold text-slate-900 transition group-hover:text-indigo-700">
                  {buku.judul}
                </h3>

                <p className="mt-1 text-xs font-medium text-slate-500">
                  {buku.penulis}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                  {buku.genre}
                </span>
                <span className="text-xs font-semibold text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600">
                  Detail &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}