import type { Metadata } from "next";
import { PageHead, RefsBox } from "@/components/ui";

export const metadata: Metadata = {
  title: "SNBT",
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
};

export default function SnbtPage() {
  return (
    <>
      <PageHead
        tone="sky"
        eyebrow="Jalur Nasional Berbasis Tes"
        title="UTBK-SNBT 2027"
        description="Jalur seleksi nasional berbasis tes komputer (UTBK) yang menguji kemampuan skolastik, literasi, dan penalaran. Nilainya dipakai untuk bersaing masuk ke PTN pilihanmu."
      />

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-10 md:py-11">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-[18px]">
          <div className="card-brutal bg-white rounded-2xl p-5 sm:p-[22px] text-sm sm:text-base space-y-2.5">
            <h3 className="mt-0 text-navy font-bold text-lg sm:text-xl">Jadwal</h3>
            <p className="m-0">Registrasi akun: <b>13 Januari–5 April 2027</b></p>
            <p className="m-0">Pendaftaran: <b>29 Maret–5 April 2027</b></p>
            <p className="m-0">Pembayaran: <b>29 Maret–6 April 2027</b></p>
            <p className="m-0">UTBK: <b>20–29 April 2027</b></p>
            <p className="m-0">Pengumuman: <b>1 Juni 2027</b></p>
          </div>

          <div className="card-brutal bg-white rounded-2xl p-5 sm:p-[22px] text-sm sm:text-base">
            <h3 className="mt-0 mb-2.5 text-navy font-bold text-lg sm:text-xl">
              Fokus persiapan
            </h3>
            <p className="m-0">
              Pastikan akun SNPMB sudah aktif dan permanen, data diri benar, pilihan prodi sesuai ketentuan, dan jangan sampai keliru jadwal di kartu peserta.
            </p>
          </div>
        </div>

        <h2 className="mt-7 mb-3 text-navy font-bold text-xl sm:text-2xl">
          Syarat utama
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base">
          <li>Sudah punya akun SNPMB siswa.</li>
          <li>Memenuhi syarat peserta sesuai aturan SNPMB 2027.</li>
          <li>Memilih program studi sesuai aturan kuota pilihan dan syarat khusus prodi/PTN.</li>
          <li>Hadir mengikuti UTBK sesuai jadwal dan lokasi pada kartu peserta.</li>
        </ul>

        <h2 className="mt-7 mb-3 text-navy font-bold text-xl sm:text-2xl">
          Urutan pendaftarannya
        </h2>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-base">
          <li>Buat dan simpan permanen akun SNPMB.</li>
          <li>Login dan lengkapi biodata.</li>
          <li>Pilih program studi dan lokasi pusat UTBK.</li>
          <li>Bayar biaya pendaftaran UTBK (kecuali peserta KIP Kuliah yang dibebaskan biaya).</li>
          <li>Cetak kartu peserta, lalu ikuti ujian sesuai jadwal.</li>
          <li>Tunggu dan cek hasil pengumuman.</li>
        </ol>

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
            href="https://selma.ub.ac.id/seleksi-masuk-nasional-tes/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Informasi SNBT di SELMA UB
          </a>
        </div>

        <RefsBox
          title="Sumber"
          items={[
            {
              label: "SELMA UB – SNBT 2027 dan daya tampung",
              href: "https://selma.ub.ac.id/seleksi-masuk-nasional-tes/",
            },
            {
              label: "SNPMB – Informasi Umum UTBK-SNBT",
              href: "https://snpmb.id/utbk-snbt/informasi-umum",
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
