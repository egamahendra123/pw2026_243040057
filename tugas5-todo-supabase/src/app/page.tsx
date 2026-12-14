import {
  createTodo,
  deleteTodo,
  getTodos,
  toggleTodoStatus,
  updateTodo,
} from "./actions";

type HomeProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function HomePage({ searchParams }: HomeProps) {
  const resolvedParams = await searchParams;
  const keyword = resolvedParams.q || "";
  const todos = await getTodos(keyword);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <header className="border-b pb-4">
          <h1 className="text-2xl font-bold">
            Daftar Tugas Mahasiswa (To-Do List)
          </h1>
          <p className="text-sm text-gray-500">
            Ega Mahendra (243040057) — Next.js + Prisma ORM + Supabase
          </p>
        </header>

        {/* FORM CREATE: TAMBAH TUGAS BARU */}
        <form
          action={createTodo}
          className="bg-white p-5 rounded-lg border shadow-sm space-y-3"
        >
          <h2 className="font-semibold text-sm text-gray-700">
            Tambah Tugas Kuliah Baru
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              name="title"
              placeholder="Nama tugas (misal: Modul 5 Prisma)..."
              required
              className="border p-2.5 rounded text-sm"
            />
            <input
              name="course"
              placeholder="Mata kuliah (misal: Praktikum Web)..."
              required
              className="border p-2.5 rounded text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium"
          >
            + Tambah Tugas
          </button>
        </form>

        {/* FORM PENCARIAN (MENGGUNAKAN CONTAINS DI PRISMA) */}
        <form method="GET" className="flex gap-2">
          <input
            type="text"
            name="q"
            defaultValue={keyword}
            placeholder="Cari tugas atau mata kuliah..."
            className="flex-1 bg-white border p-2.5 rounded-lg text-sm shadow-sm"
          />
          <button
            type="submit"
            className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            Cari
          </button>
          {keyword && (
            <a
              href="/"
              className="bg-gray-200 text-gray-700 px-3 py-2.5 rounded-lg text-sm"
            >
              Reset
            </a>
          )}
        </form>

        {/* DAFTAR TUGAS (READ, UPDATE, & DELETE) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-sm text-gray-700">
              {keyword
                ? `Hasil Pencarian "${keyword}" (${todos.length})`
                : `Daftar Tugas (${todos.length})`}
            </h2>
          </div>

          {todos.length === 0 ? (
            <div className="bg-white border rounded-lg p-6 text-center text-sm text-gray-500">
              Tidak ada tugas yang ditemukan.
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className={`bg-white border rounded-lg p-4 shadow-sm space-y-3 ${
                  todo.isCompleted ? "opacity-75 bg-gray-100" : ""
                }`}
              >
                {/* Header Status Boolean & DateTime */}
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-medium ${
                      todo.isCompleted
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {todo.isCompleted ? "Selesai" : "Belum Selesai"}
                  </span>
                  <span className="text-gray-400">
                    Dibuat:{" "}
                    {new Date(todo.createdAt).toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>

                {/* Form Update Judul & Mata Kuliah */}
                <form action={updateTodo} className="space-y-2">
                  <input type="hidden" name="id" value={todo.id} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      name="title"
                      defaultValue={todo.title}
                      required
                      className={`border p-2 rounded text-sm font-medium ${
                        todo.isCompleted ? "line-through text-gray-500" : ""
                      }`}
                    />
                    <input
                      name="course"
                      defaultValue={todo.course}
                      required
                      className="border p-2 rounded text-sm text-gray-600"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-3 py-1.5 rounded text-xs font-medium"
                    >
                      Simpan Perubahan
                    </button>
                  </div>
                </form>

                {/* Tombol Toggle Status Boolean & Delete */}
                <div className="flex items-center justify-between border-t pt-2">
                  <form action={toggleTodoStatus}>
                    <input type="hidden" name="id" value={todo.id} />
                    <input
                      type="hidden"
                      name="isCompleted"
                      value={String(todo.isCompleted)}
                    />
                    <button
                      type="submit"
                      className={`px-3 py-1 rounded text-xs font-medium border ${
                        todo.isCompleted
                          ? "border-amber-500 text-amber-700 hover:bg-amber-50"
                          : "border-green-600 text-green-700 hover:bg-green-50"
                      }`}
                    >
                      {todo.isCompleted
                        ? "Tandai Belum Selesai"
                        : "Tandai Selesai"}
                    </button>
                  </form>

                  <form action={deleteTodo}>
                    <input type="hidden" name="id" value={todo.id} />
                    <button
                      type="submit"
                      className="text-red-600 hover:underline text-xs font-medium"
                    >
                      Hapus Tugas
                    </button>
                  </form>
                </div>
              </div>
            ))
          )}
        </section>
      </div>
    </main>
  );
}