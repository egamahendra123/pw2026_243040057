export default function TentangPage() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h1 className="text-2xl font-bold text-slate-900">Tentang TechKatalog</h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        TechKatalog adalah aplikasi web katalog perangkat teknologi yang
        dibangun menggunakan Next.js 16 App Router sebagai bagian dari Tugas
        Terstruktur Pemrograman Web.
      </p>
      <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
        <p>
          <strong>Fitur yang diterapkan:</strong> Root Layout, Active Link
          dengan <code>usePathname</code>, Nested Layout pada rute katalog,
          Dynamic Route <code>[id]</code> dengan <code>await params</code>,
          Custom 404 (<code>not-found.tsx</code>), serta Client Component
          interaktif menggunakan <code>useState</code>.
        </p>
      </div>
    </div>
  );
}