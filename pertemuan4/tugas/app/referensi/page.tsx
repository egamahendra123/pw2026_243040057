import Link from "next/link";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  brand?: string;
  thumbnail: string;
}

async function getReferensiBarang(): Promise<{ products: Product[] }> {
  const res = await fetch("https://dummyjson.com/products/category/laptops", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data dari API publik DummyJSON.");
  }

  return res.json();
}

export default async function ReferensiPage() {
  const data = await getReferensiBarang();
  const products = data.products || [];

  return (
    <main className="min-h-screen bg-slate-100 py-8">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Referensi Pengadaan Peralatan UKM
            </h1>
            <p className="text-sm text-slate-500">
              Data diambil via Server Component dari DummyJSON Public API
            </p>
          </div>
          <Link
            href="/"
            className="px-4 py-2 bg-slate-800 text-white text-sm rounded-lg hover:bg-slate-700 transition"
          >
            &larr; Kembali ke Inventaris
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm flex flex-col justify-between"
            >
              <div>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-40 object-contain mb-3 bg-slate-50 rounded-lg"
                />
                <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-700 rounded">
                  {item.brand || "Elektronik"}
                </span>
                <h2 className="font-bold text-slate-800 mt-2">{item.title}</h2>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t flex justify-between items-center">
                <span className="font-bold text-emerald-600">${item.price}</span>
                <span className="text-xs text-slate-500">Rating: {item.rating}/5</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}