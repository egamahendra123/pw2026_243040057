"use client";

import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import { BarangInventaris } from "../_lib/dataInventaris";

export default function InventarisClient() {
  const [items, setItems] = useState<BarangInventaris[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [pesan, setPesan] = useState<{ tipe: "sukses" | "error"; teks: string } | null>(null);

  // State Form Tambah Barang
  const [nama, setNama] = useState<string>("");
  const [kategori, setKategori] = useState<string>("");
  const [stok, setStok] = useState<number>(1);
  const [kondisi, setKondisi] = useState<"Baik" | "Perlu Servis" | "Rusak">("Baik");

  // State Mode Edit (PATCH lengkap)
  const [editId, setEditId] = useState<number | null>(null);
  const [editNama, setEditNama] = useState<string>("");
  const [editKategori, setEditKategori] = useState<string>("");
  const [editStok, setEditStok] = useState<number>(0);
  const [editKondisi, setEditKondisi] = useState<"Baik" | "Perlu Servis" | "Rusak">("Baik");

  const fetchInventaris = async () => {
    setLoading(true);
    const res = await fetch("/api/inventaris");
    const json = await res.json();
    if (json.success) setItems(json.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchInventaris();
  }, []);

  // POST: Tambah barang baru
  const handleTambah = async (e: FormEvent) => {
    e.preventDefault();
    setPesan(null);

    const res = await fetch("/api/inventaris", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nama,
        kategori,
        stok: Number(stok),
        kondisi,
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesan({ tipe: "error", teks: json.message });
      return;
    }

    setPesan({ tipe: "sukses", teks: json.message });
    setNama("");
    setKategori("");
    setStok(1);
    setKondisi("Baik");
    fetchInventaris();
  };

  // PATCH: Update stok cepat (+ / -)
  const handleUpdateStok = async (id: number, stokBaru: number) => {
    if (stokBaru < 0) return;

    const res = await fetch(`/api/inventaris/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stok: stokBaru }),
    });

    const json = await res.json();
    if (res.ok) {
      setPesan({ tipe: "sukses", teks: json.message });
      fetchInventaris();
    } else {
      setPesan({ tipe: "error", teks: json.message });
    }
  };

  // Mulai mode edit baris
  const mulaiEdit = (item: BarangInventaris) => {
    setEditId(item.id);
    setEditNama(item.nama);
    setEditKategori(item.kategori);
    setEditStok(item.stok);
    setEditKondisi(item.kondisi);
  };

  // PATCH: Simpan hasil edit semua kolom
  const handleSimpanEdit = async (id: number) => {
    setPesan(null);

    const res = await fetch(`/api/inventaris/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nama: editNama,
        kategori: editKategori,
        stok: Number(editStok),
        kondisi: editKondisi,
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesan({ tipe: "error", teks: json.message });
      return;
    }

    setPesan({ tipe: "sukses", teks: json.message });
    setEditId(null);
    fetchInventaris();
  };

  // DELETE: Hapus barang
  const handleHapus = async (id: number) => {
    const res = await fetch(`/api/inventaris/${id}`, {
      method: "DELETE",
    });

    const json = await res.json();
    if (res.ok) {
      setPesan({ tipe: "sukses", teks: json.message });
      fetchInventaris();
    } else {
      setPesan({ tipe: "error", teks: json.message });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Sistem Inventaris UKM</h1>
          <p className="text-sm text-slate-500">Manajemen aset & logistik kegiatan mahasiswa</p>
        </div>
        <Link
          href="/referensi"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition"
        >
          Lihat Referensi Pengadaan (API Publik) &rarr;
        </Link>
      </div>

      {/* Notifikasi */}
      {pesan && (
        <div
          className={`p-3 mb-6 rounded-lg text-sm font-medium ${
            pesan.tipe === "error"
              ? "bg-red-100 text-red-700 border border-red-200"
              : "bg-emerald-100 text-emerald-700 border border-emerald-200"
          }`}
        >
          {pesan.teks}
        </div>
      )}

      {/* Form Tambah Inventaris (POST) */}
      <form
        onSubmit={handleTambah}
        className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm mb-8 grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Nama Barang</label>
          <input
            type="text"
            placeholder="Contoh: HT Baofeng"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Kategori</label>
          <input
            type="text"
            placeholder="Komunikasi"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Stok</label>
          <input
            type="number"
            min="0"
            value={stok}
            onChange={(e) => setStok(Number(e.target.value))}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Kondisi</label>
          <select
            value={kondisi}
            onChange={(e) => setKondisi(e.target.value as "Baik" | "Perlu Servis" | "Rusak")}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-800"
          >
            <option value="Baik">Baik</option>
            <option value="Perlu Servis">Perlu Servis</option>
            <option value="Rusak">Rusak</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-slate-800 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-slate-700 transition cursor-pointer"
        >
          + Tambah Barang
        </button>
      </form>

      {/* Tabel Data Inventaris (GET, PATCH, DELETE) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
        {loading ? (
          <p className="p-6 text-center text-slate-500 text-sm">Memuat data inventaris...</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-600">
                <th className="p-4">ID</th>
                <th className="p-4">Nama Barang</th>
                <th className="p-4">Kategori</th>
                <th className="p-4">Stok</th>
                <th className="p-4">Kondisi</th>
                <th className="p-4 text-right">Aksi (PATCH / DELETE)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="p-4 font-mono text-xs">{item.id}</td>

                  {/* Kolom Nama */}
                  <td className="p-4 font-semibold">
                    {editId === item.id ? (
                      <input
                        type="text"
                        value={editNama}
                        onChange={(e) => setEditNama(e.target.value)}
                        className="border border-slate-300 rounded px-2 py-1 text-sm w-full"
                      />
                    ) : (
                      item.nama
                    )}
                  </td>

                  {/* Kolom Kategori */}
                  <td className="p-4">
                    {editId === item.id ? (
                      <input
                        type="text"
                        value={editKategori}
                        onChange={(e) => setEditKategori(e.target.value)}
                        className="border border-slate-300 rounded px-2 py-1 text-sm w-full"
                      />
                    ) : (
                      item.kategori
                    )}
                  </td>

                  {/* Kolom Stok */}
                  <td className="p-4">
                    {editId === item.id ? (
                      <input
                        type="number"
                        min="0"
                        value={editStok}
                        onChange={(e) => setEditStok(Number(e.target.value))}
                        className="border border-slate-300 rounded px-2 py-1 text-sm w-20"
                      />
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateStok(item.id, item.stok - 1)}
                          className="w-6 h-6 rounded bg-slate-200 hover:bg-slate-300 font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center font-semibold">{item.stok}</span>
                        <button
                          onClick={() => handleUpdateStok(item.id, item.stok + 1)}
                          className="w-6 h-6 rounded bg-slate-200 hover:bg-slate-300 font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </td>

                  {/* Kolom Kondisi */}
                  <td className="p-4">
                    {editId === item.id ? (
                      <select
                        value={editKondisi}
                        onChange={(e) =>
                          setEditKondisi(e.target.value as "Baik" | "Perlu Servis" | "Rusak")
                        }
                        className="border border-slate-300 rounded px-2 py-1 text-sm"
                      >
                        <option value="Baik">Baik</option>
                        <option value="Perlu Servis">Perlu Servis</option>
                        <option value="Rusak">Rusak</option>
                      </select>
                    ) : (
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          item.kondisi === "Baik"
                            ? "bg-emerald-100 text-emerald-700"
                            : item.kondisi === "Perlu Servis"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.kondisi}
                      </span>
                    )}
                  </td>

                  {/* Kolom Aksi */}
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      {editId === item.id ? (
                        <>
                          <button
                            onClick={() => handleSimpanEdit(item.id)}
                            className="px-3 py-1 bg-emerald-600 text-white hover:bg-emerald-700 rounded text-xs font-medium cursor-pointer"
                          >
                            Simpan
                          </button>
                          <button
                            onClick={() => setEditId(null)}
                            className="px-3 py-1 bg-slate-200 text-slate-700 hover:bg-slate-300 rounded text-xs font-medium cursor-pointer"
                          >
                            Batal
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => mulaiEdit(item)}
                            className="px-3 py-1 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded text-xs font-medium cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleHapus(item.id)}
                            className="px-3 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded text-xs font-medium cursor-pointer"
                          >
                            Hapus
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-400">
                    Belum ada data inventaris.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}