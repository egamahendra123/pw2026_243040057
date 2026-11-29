export default function KatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
          Area Katalog Produk
        </p>
        <p className="mt-1 text-sm text-zinc-700">
          Semua produk yang ditampilkan telah dikurasi untuk kebutuhan kuliah
          dan pengembangan perangkat lunak.
        </p>
      </div>
      <div>{children}</div>
    </div>
  );
}