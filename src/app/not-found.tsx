import Link from "next/link";
import { Footer } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <main className="max-w-[1120px] mx-auto px-4 py-16 sm:px-6 sm:py-20 text-center">
        <p className="text-ub-blue font-extrabold tracking-[0.12em] text-xs sm:text-sm m-0">404</p>
        <h1 className="mt-2 mb-3 text-navy font-bold text-2xl sm:text-3xl md:text-4xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mx-auto max-w-[520px] text-sm sm:text-base">
          Alamat halaman yang Anda buka tidak tersedia. Silakan kembali ke beranda atau lihat daftar program studi dan daya tampung.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          <Link
            href="/"
            className="inline-block bg-ub-blue text-white px-4 py-2.5 rounded-[9px] no-underline font-bold text-sm sm:text-base hover:opacity-95"
          >
            Ke Beranda
          </Link>
          <Link
            href="/kuota"
            className="inline-block bg-white text-ub-blue border border-[#cbdde6] px-4 py-2.5 rounded-[9px] no-underline font-bold text-sm sm:text-base hover:bg-[#f0f7f9]"
          >
            Lihat Daya Tampung
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
