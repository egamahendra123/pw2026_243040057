"use client";

export default function ErrorReferensi({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-xl mx-auto mt-16 p-6 bg-red-50 border border-red-200 rounded-xl text-center">
      <h2 className="text-xl font-bold text-red-700 mb-2">Gagal Memuat Katalog Referensi</h2>
      <p className="text-sm text-red-600 mb-4">{error.message}</p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
      >
        Coba Lagi
      </button>
    </div>
  );
}