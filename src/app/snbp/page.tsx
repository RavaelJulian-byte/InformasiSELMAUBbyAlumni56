import type { Metadata } from "next";
import { Notice, PageHead, RefsBox } from "@/components/ui";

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
        description="Seleksi masuk lewat jalur rapor dan prestasi tanpa tes tulis, mengikuti aturan SNPMB dan ketentuan masing-masing program studi."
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
            <p className="m-0">Gratis, tidak dipungut biaya pendaftaran sama sekali.</p>
          </div>
        </div>

        <h2 className="mt-7 mb-3 text-navy font-bold text-xl sm:text-2xl">
          Syarat utama
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
          <li>Siswa kelas 12 SMA/SMK/MA tahun 2027 yang punya prestasi unggul.</li>
          <li>Punya NISN aktif dan datanya sudah terdaftar di PDSS.</li>
          <li>Nilai rapor yang diminta sudah diinput sekolah ke PDSS.</li>
          <li>Punya akun SNPMB siswa dan memenuhi syarat prodi pilihanmu.</li>
          <li>Khusus prodi seni atau olahraga, siapkan portofolio sesuai ketentuan.</li>
        </ul>

        <h2 className="mt-7 mb-3 text-navy font-bold text-xl sm:text-2xl">
          Aturan memilih jurusan
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
          <li>Maksimal boleh memilih dua program studi di satu atau dua PTN.</li>
          <li>Kalau memilih dua prodi, salah satunya wajib berada di PTN yang satu provinsi dengan sekolah asalmu.</li>
          <li>
            Bobot penilaian terdiri dari minimal 50% rata-rata nilai rapor seluruh mata pelajaran, ditambah maksimal 50% komponen pendukung (40% mapel pendukung dan 10% prestasi/portofolio).
          </li>
        </ul>

        <Notice className="mt-6">
          <b>Catatan penting:</b> Kalau sudah dinyatakan lulus SNBP 2027, kamu tidak bisa lagi mendaftar UTBK-SNBT maupun jalur mandiri PTN mana pun.
        </Notice>

        <div className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
          <a
            className="inline-block bg-navy text-white border-2 border-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm sm:text-base shadow-[3px_3px_0_#f78c6b] hover:-translate-y-0.5 transition-transform"
            href="https://portal.snpmb.id/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Portal SNPMB
          </a>
          <a
            className="inline-block bg-white text-navy border-2 border-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm sm:text-base shadow-[3px_3px_0_#102a43] hover:-translate-y-0.5 transition-transform"
            href="https://selma.ub.ac.id/jalur-masuk-nasional-prestasi/"
            target="_blank"
            rel="noopener noreferrer"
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
    </>
  );
}
