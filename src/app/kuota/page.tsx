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
        eyebrow="hitung peluangmu"
        title="Daya tampung program studi"
        description="Cari prodi incaranmu, lalu bandingkan kuota tiap jalur."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-10 md:py-11">
        <Suspense fallback={<p className="text-muted my-4">Memuat data daya tampung...</p>}>
          <QuotaTable />
        </Suspense>

        <Notice className="mt-6">
          Angka SNBP/SNBT adalah daya tampung 2026. Angka SMUB adalah kuota jalur Prestasi/Rapor 2027. Kuota SMUB Nilai UTBK dan SMPD belum terverifikasi.
        </Notice>

        <RefsBox title="Sumber data" items={[...UB_SOURCES]} />
      </main>

      <Footer />
    </>
  );
}
