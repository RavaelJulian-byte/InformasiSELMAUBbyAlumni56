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
        eyebrow="Data daya tampung"
        title="Kuota Program Studi UB"
        description="Cari program studi dan bandingkan angka yang dipublikasikan SELMA. Tahun data tiap jalur dibedakan agar tidak tercampur."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-8 md:py-11">
        <Notice>
          <b>Catatan penting tentang tahun data:</b> angka SNBP/SNBT pada tabel ini berasal dari tabel SELMA yang menampilkan daya tampung 2026 per jalur. Angka SMUB adalah kuota SMUB pada tabel jalur Prestasi/Rapor SELMA 2027. Kolom SMUB Nilai UTBK dan SMPD tidak diisi karena angka kuota jalur tersebut tidak terverifikasi pada tabel yang sama.
        </Notice>

        <Suspense fallback={<p className="text-muted my-4">Memuat data daya tampung...</p>}>
          <QuotaTable />
        </Suspense>

        <RefsBox title="Sumber data" items={[...UB_SOURCES]} />
      </main>

      <Footer />
    </>
  );
}
