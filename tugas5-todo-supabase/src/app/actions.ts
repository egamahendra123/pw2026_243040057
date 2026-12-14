"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// 1. READ + SEARCH (menggunakan contains pada prisma.todo.findMany)
export async function getTodos(query?: string) {
  const keyword = query?.trim() || "";

  return await prisma.todo.findMany({
    where: keyword
      ? {
          OR: [
            { title: { contains: keyword, mode: "insensitive" } },
            { course: { contains: keyword, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: [{ isCompleted: "asc" }, { createdAt: "desc" }],
  });
}

// 2. CREATE: Menambahkan tugas kuliah baru
export async function createTodo(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();

  if (!title || !course) return;

  await prisma.todo.create({
    data: {
      title,
      course,
      isCompleted: false,
    },
  });
  revalidatePath("/");
}

// 3. UPDATE (Edit Teks Tugas & Mata Kuliah)
export async function updateTodo(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const course = String(formData.get("course") || "").trim();

  if (!id || !title || !course) return;

  await prisma.todo.update({
    where: { id },
    data: { title, course },
  });
  revalidatePath("/");
}

// 4. UPDATE (Toggle Status Boolean Selesai / Belum)
export async function toggleTodoStatus(formData: FormData) {
  const id = Number(formData.get("id"));
  const currentStatus = formData.get("isCompleted") === "true";

  if (!id) return;

  await prisma.todo.update({
    where: { id },
    data: { isCompleted: !currentStatus },
  });
  revalidatePath("/");
}

// 5. DELETE: Menghapus tugas
export async function deleteTodo(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.todo.delete({
    where: { id },
  });
  revalidatePath("/");
}