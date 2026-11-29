import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "TechKatalog - Katalog Gadget & Perangkat",
  description: "Tugas Terstruktur Next.js 16 App Router",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-zinc-50 text-zinc-900 antialiased">
        <Navbar />
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
        <footer className="mt-16 border-t border-zinc-200 py-6 text-center text-xs text-zinc-500">
          TechKatalog &copy; 2026 &mdash; Dibuat dengan Next.js 16
        </footer>
      </body>
    </html>
  );
}