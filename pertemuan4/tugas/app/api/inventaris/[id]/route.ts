import { NextResponse } from "next/server";
import { dataInventaris } from "../../../_lib/dataInventaris";

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET: Ambil detail 1 barang berdasarkan ID (200 OK / 404 Not Found)
export async function GET(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const item = dataInventaris.find((b) => b.id === Number(id));

  if (!item) {
    return NextResponse.json(
      { success: false, message: `Barang dengan ID ${id} tidak ditemukan` },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: item }, { status: 200 });
}

// PATCH: Update data barang (200 OK / 400 Bad Request / 404 Not Found)
export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const index = dataInventaris.findIndex((b) => b.id === Number(id));

    if (index === -1) {
      return NextResponse.json(
        { success: false, message: `Barang dengan ID ${id} tidak ditemukan` },
        { status: 404 }
      );
    }

    const body = await request.json();

    if (body.stok !== undefined && (typeof body.stok !== "number" || body.stok < 0)) {
      return NextResponse.json(
        { success: false, message: "Stok harus berupa angka >= 0" },
        { status: 400 }
      );
    }

    if (body.nama !== undefined && String(body.nama).trim() === "") {
      return NextResponse.json(
        { success: false, message: "Nama barang tidak boleh kosong" },
        { status: 400 }
      );
    }

    dataInventaris[index] = {
      ...dataInventaris[index],
      ...body,
      id: Number(id),
    };

    return NextResponse.json(
      { success: true, message: "Data barang berhasil diperbarui", data: dataInventaris[index] },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Format request tidak valid" },
      { status: 400 }
    );
  }
}

// DELETE: Hapus barang berdasarkan ID (200 OK / 404 Not Found)
export async function DELETE(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const index = dataInventaris.findIndex((b) => b.id === Number(id));

  if (index === -1) {
    return NextResponse.json(
      { success: false, message: `Barang dengan ID ${id} tidak ditemukan` },
      { status: 404 }
    );
  }

  const deletedItem = dataInventaris.splice(index, 1)[0];

  return NextResponse.json(
    { success: true, message: "Barang berhasil dihapus", data: deletedItem },
    { status: 200 }
  );
}