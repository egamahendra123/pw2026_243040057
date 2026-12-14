import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daftar Tugas Mahasiswa — Ega Mahendra",
  description: "Tugas Terstruktur Modul 5 Next.js + Prisma + Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
      </head>
      <body className="antialiased bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}