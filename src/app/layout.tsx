import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { AosInit } from "@/components/Effects";
import { Header } from "@/components/Header";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Footer } from "@/components/ui";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

function assetVersion(file: string): string {
  try {
    const buf = readFileSync(join(process.cwd(), "public", file));
    return createHash("sha256").update(buf).digest("hex").slice(0, 8);
  } catch {
    return "1";
  }
}

const sempurnaCssV = assetVersion("sempurna.css");
const sempurnaJsV = assetVersion("sempurna.js");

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
        <Footer />
        <link rel="stylesheet" href={`${basePath}/sempurna.css?v=${sempurnaCssV}`} precedence="high" />
        <Script src={`${basePath}/sempurna.js?v=${sempurnaJsV}`} strategy="afterInteractive" />
      </body>
    </html>
  );
}
