import type { Metadata } from "next";
import "./globals.css";
import { AosInit } from "@/components/Effects";
import { Header } from "@/components/Header";
import { ReadingProgress } from "@/components/ReadingProgress";

export const metadata: Metadata = {
  title: {
    default: "Beranda | Panduan Masuk UB",
    template: "%s | Panduan Masuk UB",
  },
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
  openGraph: {
    title: "Panduan Masuk UB — Informasi SNBP, SNBT, Mandiri, Kuota & UKT",
    description:
      "Ringkasan jadwal seleksi, daya tampung, UKT, dan direktori alumni untuk calon mahasiswa Universitas Brawijaya.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col bg-paper text-ink antialiased">
        <ReadingProgress />
        <AosInit />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:text-navy focus:px-3 focus:py-2 focus:rounded-md"
        >
          Lewati ke konten utama
        </a>
        <Header />
        <div id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </div>
      </body>
    </html>
  );
}
