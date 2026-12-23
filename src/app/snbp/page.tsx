import type { Metadata } from "next";
import { Footer, Notice, PageHead, RefsBox } from "@/components/ui";

export const metadata: Metadata = {
  title: "SNBP",
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
};

export default function SnbpPage() {
  return (
    <>
      <PageHead
        tone="sky"
        eyebrow="Jalur Nasional Berbasis Prestasi"
        title="SNBP 2027"
        description="Seleksi Nasional Berdasarkan Prestasi menggunakan rapor dan/atau prestasi nonakademik sesuai ketentuan SNPMB dan kebijakan program studi."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-10 md:py-11">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-[18px]">
          <div className="card-brutal bg-white rounded-2xl p-5 sm:p-[22px] text-sm sm:text-base space-y-2.5">
            <h3 className="mt-0 text-navy font-bold text-lg sm:text-xl">Jadwal</h3>
            <p className="m-0">Pengumuman kuota sekolah: <b>29 Desember 2026</b></p>
            <p className="m-0">Masa Sanggah: <b>29 Desember 2026 – 15 Januari 2027</b></p>
            <p className="m-0">Registrasi akun SNPMB sekolah: <b>4 – 22 Januari 2027</b></p>
            <p className="m-0">Pengisian PDSS oleh sekolah: <b>4 Januari–1 Februari 2027</b></p>
            <p className="m-0">Registrasi akun SNPMB siswa: <b>13 Januari–16 Februari 2027</b></p>
            <p className="m-0">Pendaftaran: <b>2–16 Februari 2027</b></p>
            <p className="m-0">Pengumuman: <b>30 Maret 2027</b></p>
          </div>

          <div className="card-brutal bg-white rounded-2xl p-5 sm:p-[22px] text-sm sm:text-base">
            <h3 className="mt-0 mb-2.5 text-navy font-bold text-lg sm:text-xl">Biaya</h3>
            <p className="m-0">Pendaftaran SNBP tidak dipungut biaya.</p>
          </div>
        </div>

        <h2 className="mt-7 mb-3 text-navy font-bold text-xl sm:text-2xl">
          Persyaratan inti
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
          <li>Siswa kelas terakhir SMA/SMK/MA tahun 2027 yang memiliki prestasi unggul.</li>
          <li>Memiliki NISN dan terdaftar di PDSS.</li>
          <li>Nilai rapor yang disyaratkan telah diisikan ke PDSS oleh sekolah.</li>
          <li>Memiliki akun SNPMB siswa dan memenuhi ketentuan program studi tujuan.</li>
          <li>Program studi bidang seni/olahraga dapat mensyaratkan portofolio.</li>
        </ul>

        <h2 className="mt-7 mb-3 text-navy font-bold text-xl sm:text-2xl">
          Ketentuan pilihan
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
          <li>Dapat memilih maksimal dua program studi dari satu atau dua PTN.</li>
          <li>Jika memilih dua program studi, salah satunya harus berada di PTN pada provinsi yang sama dengan sekolah asal.</li>
          <li>
            Komponen penilaian mencakup rapor seluruh mata pelajaran (paling sedikit 50%) dan komponen pendukung/prestasi/portofolio (paling banyak 50%); komposisi ditetapkan PTN. (50% nilai rapor seluruh mata pelajaran + 40% mata pelajaran pendukung + 10% skor prestasi)
          </li>
        </ul>

        <Notice className="mt-6">
          <b>Penting:</b> Peserta yang dinyatakan lulus SNBP 2027 tidak dapat mendaftar UTBK-SNBT maupun jalur mandiri PTN.
        </Notice>

        <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
          <a
            className="inline-block bg-navy text-white border-2 border-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm sm:text-base shadow-[3px_3px_0_#f78c6b] hover:-translate-y-0.5 transition-transform"
            href="https://portal.snpmb.id/"
          >
            Portal SNPMB
          </a>
          <a
            className="inline-block bg-white text-navy border-2 border-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm sm:text-base shadow-[3px_3px_0_#102a43] hover:-translate-y-0.5 transition-transform"
            href="https://selma.ub.ac.id/jalur-masuk-nasional-prestasi/"
          >
            Informasi SNBP di SELMA UB
          </a>
        </div>

        <RefsBox
          title="Sumber"
          items={[
            {
              label: "SELMA UB – SNBP 2027 dan daya tampung",
              href: "https://selma.ub.ac.id/jalur-masuk-nasional-prestasi/",
            },
            {
              label: "SNPMB – Informasi Umum SNBP",
              href: "https://snpmb.id/snbp/informasi-umum",
            },
            {
              label: "SNPMB – Jadwal 2027",
              href: "https://snpmb.id/jadwal-penting",
            },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
