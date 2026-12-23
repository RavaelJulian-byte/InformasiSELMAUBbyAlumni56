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
        eyebrow="Informasi biaya pendidikan"
        title="Uang Kuliah Tunggal (UKT)"
        description="Cari program studi dan lihat rentang maupun nominal UKT untuk setiap kelompok pembayaran berdasarkan data yang dipublikasikan SELMA UB."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-8 md:py-11">
        <Notice>
          <b>Catatan penting:</b> Dataset ini mengacu pada Peraturan Rektor UB Nomor 118 Tahun 2025 (tarif mahasiswa baru 2026). Kelompok UKT ditetapkan UB setelah verifikasi, dan berbeda dari IPI.
        </Notice>

        <Suspense fallback={<p className="text-muted my-4">Memuat dataset UKT...</p>}>
          <UktTable />
        </Suspense>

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
