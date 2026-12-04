import { NextResponse } from "next/server";
import { dataInventaris, BarangInventaris } from "../../_lib/dataInventaris";

// GET: Ambil semua data inventaris (200 OK)
export async function GET() {
  return NextResponse.json(
    { success: true, data: dataInventaris },
    { status: 200 }
  );
}

// POST: Tambah barang baru dengan validasi (201 Created / 400 Bad Request)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nama, kategori, stok, kondisi } = body;

    // Validasi input (400 Bad Request)
    if (!nama || !kategori || stok === undefined || !kondisi) {
      return NextResponse.json(
        { success: false, message: "Semua field (nama, kategori, stok, kondisi) wajib diisi!" },
        { status: 400 }
      );
    }

    if (typeof stok !== "number" || stok < 0) {
      return NextResponse.json(
        { success: false, message: "Stok harus berupa angka dan tidak boleh negatif!" },
        { status: 400 }
      );
    }

    const kondisiValid = ["Baik", "Perlu Servis", "Rusak"];
    if (!kondisiValid.includes(kondisi)) {
      return NextResponse.json(
        { success: false, message: "Kondisi harus salah satu dari: Baik, Perlu Servis, Rusak" },
        { status: 400 }
      );
    }

    const itemBaru: BarangInventaris = {
      id: dataInventaris.length > 0 ? Math.max(...dataInventaris.map((i) => i.id)) + 1 : 1,
      nama: String(nama).trim(),
      kategori: String(kategori).trim(),
      stok: Number(stok),
      kondisi,
    };

    dataInventaris.push(itemBaru);

    return NextResponse.json(
      { success: true, message: "Barang berhasil ditambahkan", data: itemBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Format JSON tidak valid" },
      { status: 400 }
    );
  }
}