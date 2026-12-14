import { createNote, deleteNote, getNotes, updateNote } from "./actions";

export default async function HomePage() {
  const notes = await getNotes();

  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">
        Catatan Praktikum (Next.js + Prisma + Supabase)
      </h1>

      {/* FORMULIR CREATE (TAMBAH CATATAN BARU) */}
      <form action={createNote} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Catatan Baru</h2>
        <div className="flex gap-2">
          <input
            name="title"
            placeholder="Judul catatan..."
            required
            className="flex-1 border p-2 rounded text-sm"
          />
          <select
            name="category"
            defaultValue="Kuliah"
            className="border p-2 rounded text-sm bg-white text-black"
          >
            <option value="Kuliah">Kuliah</option>
            <option value="Tugas">Tugas</option>
            <option value="Pribadi">Pribadi</option>
            <option value="Umum">Umum</option>
          </select>
        </div>
        <textarea
          name="content"
          placeholder="Tulis isi catatan di sini..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Simpan Catatan
        </button>
      </form>

      {/* DAFTAR READ, UPDATE, & DELETE */}
      <section className="space-y-3">
        <h2 className="font-semibold text-sm">
          Daftar Catatan Tersimpan ({notes.length})
        </h2>
        {notes.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada catatan di database.</p>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="border p-4 rounded space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium px-2 py-0.5 rounded bg-gray-200 text-gray-800">
                  {note.category}
                </span>
                <span className="text-xs text-gray-400">
                  {new Date(note.createdAt).toLocaleDateString("id-ID")}
                </span>
              </div>

              {/* FORMULIR UPDATE (UBAH CATATAN) */}
              <form action={updateNote} className="space-y-2">
                <input type="hidden" name="id" value={note.id} />
                <div className="flex gap-2">
                  <input
                    name="title"
                    defaultValue={note.title}
                    className="flex-1 font-semibold border-b pb-1 text-sm"
                  />
                  <select
                    name="category"
                    defaultValue={note.category}
                    className="border px-2 py-1 rounded text-xs bg-white text-black"
                  >
                    <option value="Kuliah">Kuliah</option>
                    <option value="Tugas">Tugas</option>
                    <option value="Pribadi">Pribadi</option>
                    <option value="Umum">Umum</option>
                  </select>
                </div>
                <textarea
                  name="content"
                  defaultValue={note.content}
                  className="w-full text-sm border p-2 rounded"
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
                >
                  Simpan Perubahan
                </button>
              </form>

              {/* FORMULIR DELETE (HAPUS CATATAN) */}
              <form action={deleteNote}>
                <input type="hidden" name="id" value={note.id} />
                <button
                  type="submit"
                  className="text-red-600 text-xs underline"
                >
                  Hapus Catatan
                </button>
              </form>
            </div>
          ))
        )}
      </section>
    </main>
  );
}