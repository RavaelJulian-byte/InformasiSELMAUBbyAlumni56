import type { Metadata } from "next";
import { Suspense } from "react";
import { UktTable } from "@/components/UktTable";
import { Footer, Notice, PageHead, RefsBox } from "@/components/ui";
import { uktMetaData } from "@/data/ukt";

export const metadata: Metadata = {
  title: "UKT",
  description:
    "Pencarian UKT program studi Universitas Brawijaya berdasarkan data resmi SELMA UB.",
};

export default function UktPage() {
  return (
    <>
      <PageHead
        tone="pink"
        eyebrow="Informasi Biaya Pendidikan"
        title="Uang Kuliah Tunggal (UKT)"
        description="Cari program studi dan lihat rentang maupun nominal UKT untuk setiap kelompok pembayaran berdasarkan data yang dipublikasikan SELMA UB."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-10 md:py-11">
        <Notice>
          Dataset ini mengacu pada Peraturan Rektor UB Nomor 118 Tahun 2025 (tarif mahasiswa baru 2026). Kelompok UKT ditetapkan UB setelah verifikasi, dan berbeda dari IPI.
        </Notice>

        <Suspense fallback={<p className="text-muted my-4">Memuat dataset UKT...</p>}>
          <UktTable />
        </Suspense>

        <div className="mt-6 bg-white border-2 border-navy rounded-2xl p-4 sm:p-5 shadow-[3px_3px_0_#102a43] text-xs sm:text-sm">
          <b className="text-navy block mb-1">Perbedaan UKT dan IPI</b>
          <p className="m-0 text-navy/90">
            <b>UKT (Uang Kuliah Tunggal)</b> dibayarkan setiap semester oleh seluruh mahasiswa (kelompok 1–8 sesuai verifikasi UB).{" "}
            <b>IPI (Iuran Pengembangan Institusi)</b> dibayarkan pada jalur Seleksi Mandiri UB sesuai ketentuan resmi pada{" "}
            <a
              href="https://selma.ub.ac.id/ipi/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold"
            >
              halaman IPI SELMA UB
            </a>
            .
          </p>
        </div>

        <RefsBox
          title="Sumber resmi dan pembaruan"
          items={[
            {
              label: "SELMA UB – Uang Kuliah Tunggal (UKT)",
              href: "https://selma.ub.ac.id/ukt/",
              external: true,
            },
            {
              label: "SELMA UB – Iuran Pengembangan Institusi (IPI), informasi terpisah",
              href: "https://selma.ub.ac.id/ipi/",
              external: true,
            },
          ]}
        >
          <p id="uktSourceDate" className="text-muted mt-3 mb-0">
            {`Data ${uktMetaData.year || ""} · Diperbarui ${uktMetaData.updatedAt || "-"}`}
          </p>
        </RefsBox>
      </main>

      <Footer note="Website informasi independen. Bukan situs resmi Universitas Brawijaya. Selalu periksa pengumuman terbaru dari SELMA UB." />
    </>
  );
}
