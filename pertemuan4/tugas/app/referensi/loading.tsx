export default function LoadingReferensi() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="h-8 w-64 bg-slate-200 animate-pulse rounded mb-6"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((item) => (
          <div key={item} className="border rounded-xl p-4 space-y-3 bg-white shadow-sm">
            <div className="h-40 bg-slate-200 animate-pulse rounded-lg"></div>
            <div className="h-5 w-3/4 bg-slate-200 animate-pulse rounded"></div>
            <div className="h-4 w-1/2 bg-slate-200 animate-pulse rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}