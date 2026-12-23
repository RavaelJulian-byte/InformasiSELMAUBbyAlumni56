import type { Metadata } from "next";
import { Suspense } from "react";
import { QuotaTable } from "@/components/QuotaTable";
import { Footer, Notice, PageHead, RefsBox } from "@/components/ui";
import { UB_SOURCES } from "@/config/ub-sources";

export const metadata: Metadata = {
  title: "Daya Tampung",
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
};

export default function KuotaPage() {
  return (
    <>
      <PageHead
        tone="gold"
        eyebrow="Hitung Peluangmu"
        title="Daya Tampung Program Studi"
        description="Cari program studi incaranmu, lalu bandingkan kuota setiap jalur seleksi."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-10 md:py-11">
        <Suspense fallback={<p className="text-muted my-4">Memuat data daya tampung...</p>}>
          <QuotaTable />
        </Suspense>

        <Notice className="mt-6">
          Angka SNBP/SNBT menggunakan data daya tampung 2026, sedangkan angka SMUB menggunakan kuota jalur Prestasi/Rapor 2027. Kuota SMUB Nilai UTBK dan SMPD belum terverifikasi. Untuk syarat kesehatan/buta warna tiap program studi, periksa daftar resmi{" "}
          <a
            href="https://selma.ub.ac.id/program-studi-sarjana-universitas-brawijaya/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-bold"
          >
            Program Sarjana
          </a>{" "}
          atau{" "}
          <a
            href="https://selma.ub.ac.id/daftar-program-studi-diploma-dan-persyaratan/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-bold"
          >
            Program Diploma/Vokasi
          </a>{" "}
          di SELMA UB.
        </Notice>

        <RefsBox title="Sumber data" items={[...UB_SOURCES]} />
      </main>

      <Footer />
    </>
  );
}
