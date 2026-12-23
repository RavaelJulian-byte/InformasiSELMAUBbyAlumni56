import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Notice, RefsBox } from "@/components/ui";

export const metadata: Metadata = {
  title: "Beranda",
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
};

export default function HomePage() {
  return (
    <>
      <section className="bg-[linear-gradient(125deg,#102a43,#176b87)] text-white px-5 py-12 sm:px-8 sm:py-14 md:px-12 md:py-16 lg:px-[7vw] lg:py-[70px]">
        <div className="max-w-[1120px] mx-auto">
          <span className="inline-block bg-[#e2f1f3] text-[#14536a] rounded-full px-2.5 py-1 text-xs sm:text-[0.82rem] font-bold">
            Panduan calon mahasiswa
          </span>
          <h1 className="mt-3 mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-[3.6rem] font-bold leading-[1.12] max-w-[850px]">
            Persiapkan langkahmu menuju Universitas Brawijaya.
          </h1>
          <p className="max-w-[760px] text-[#e5f3f7] text-sm sm:text-base md:text-lg mb-6">
            Ringkasan jalur seleksi, jadwal penting, persyaratan, dan daya tampung untuk membantu siswa SMA/SMK/MA memahami proses penerimaan mahasiswa baru UB.
          </p>
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            <Link
              href="/timeline"
              className="inline-block bg-white text-ub-blue border border-[#cbdde6] px-4 py-2.5 rounded-[9px] no-underline font-bold text-sm sm:text-base hover:bg-[#f0f7f9]"
            >
              Lihat timeline seleksi
            </Link>
            <Link
              href="/kuota"
              className="inline-block bg-transparent text-white border border-white/60 px-4 py-2.5 rounded-[9px] no-underline font-bold text-sm sm:text-base hover:bg-white/10"
            >
              Eksplorasi jurusan &amp; kuota
            </Link>
          </div>
        </div>
      </section>

      <main className="max-w-[1120px] mx-auto px-4 py-7 sm:px-6 sm:py-9 md:px-8 md:py-11">
        <Notice>
          <b>Catatan pembaruan:</b> Informasi di website ini memadukan data resmi UB dan SNPMB Tahun 2026 dan 2027. Selalu cek laman resmi penyelenggara untuk pembaruan terbaru.
        </Notice>

        <h2 className="mt-7 mb-4 text-navy font-bold text-xl sm:text-2xl">
          Masih bingung pilih jurusan? Mulai dari sini
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-[18px]">
          <div className="bg-white border border-[#e1e9ef] rounded-2xl p-5 shadow-[0_8px_25px_#102a430b]">
            <h3 className="mt-0 mb-2 text-navy font-bold text-base sm:text-lg">
              1. Filter per Fakultas &amp; Kuota
            </h3>
            <p className="text-sm sm:text-base mb-3">
              Saring prodi berdasarkan fakultas, jenjang (S1/D3/D4), lalu urutkan dari kuota terbanyak.
            </p>
            <Link href="/kuota" className="text-sm sm:text-base font-bold underline">
              Buka Daya Tampung →
            </Link>
          </div>
          <div className="bg-white border border-[#e1e9ef] rounded-2xl p-5 shadow-[0_8px_25px_#102a430b]">
            <h3 className="mt-0 mb-2 text-navy font-bold text-base sm:text-lg">
              2. Cek Rentang Biaya UKT
            </h3>
            <p className="text-sm sm:text-base mb-3">
              Bandingkan langsung kisaran UKT Kelompok 1–8 antar jurusan sebelum menentukan pilihan.
            </p>
            <Link href="/ukt" className="text-sm sm:text-base font-bold underline">
              Buka Daftar UKT →
            </Link>
          </div>
          <div className="bg-white border border-[#e1e9ef] rounded-2xl p-5 shadow-[0_8px_25px_#102a430b]">
            <h3 className="mt-0 mb-2 text-navy font-bold text-base sm:text-lg">
              3. Cek Syarat Khusus Prodi
            </h3>
            <p className="text-sm sm:text-base mb-3">
              Beberapa prodi mensyaratkan bebas buta warna atau portofolio seni/olahraga. Pastikan sebelum memilih.
            </p>
            <a
              href="https://selma.ub.ac.id/program-studi-sarjana-universitas-brawijaya/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm sm:text-base font-bold underline"
            >
              Cek Syarat Prodi SELMA →
            </a>
          </div>
        </div>

        <h2 className="mt-8 mb-4 text-navy font-bold text-xl sm:text-2xl">
          Kenali jalur seleksi
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[18px]">
          <article className="bg-white border border-[#e1e9ef] rounded-2xl p-5 sm:p-[22px] shadow-[0_8px_25px_#102a430b] flex flex-col justify-between">
            <div>
              <span className="inline-block bg-[#e2f1f3] text-[#14536a] rounded-full px-2.5 py-1 text-xs sm:text-[0.82rem] font-bold">
                Prestasi
              </span>
              <h3 className="mt-2.5 mb-2 text-navy font-bold text-lg sm:text-xl">SNBP</h3>
              <p className="text-sm sm:text-base mb-4">
                Seleksi berdasarkan rapor dan/atau prestasi, dengan ketentuan siswa eligible dan data PDSS.
              </p>
            </div>
            <div>
              <Link
                href="/snbp"
                className="inline-block bg-ub-blue text-white px-4 py-2.5 rounded-[9px] no-underline font-bold text-sm sm:text-base hover:opacity-95"
              >
                Informasi lebih lanjut
              </Link>
            </div>
          </article>

          <article className="bg-white border border-[#e1e9ef] rounded-2xl p-5 sm:p-[22px] shadow-[0_8px_25px_#102a430b] flex flex-col justify-between">
            <div>
              <span className="inline-block bg-[#e2f1f3] text-[#14536a] rounded-full px-2.5 py-1 text-xs sm:text-[0.82rem] font-bold">
                Tes
              </span>
              <h3 className="mt-2.5 mb-2 text-navy font-bold text-lg sm:text-xl">SNBT</h3>
              <p className="text-sm sm:text-base mb-4">
                Seleksi nasional berdasarkan hasil UTBK.
              </p>
            </div>
            <div>
              <Link
                href="/snbt"
                className="inline-block bg-ub-blue text-white px-4 py-2.5 rounded-[9px] no-underline font-bold text-sm sm:text-base hover:opacity-95"
              >
                Informasi lebih lanjut
              </Link>
            </div>
          </article>

          <article className="bg-white border border-[#e1e9ef] rounded-2xl p-5 sm:p-[22px] shadow-[0_8px_25px_#102a430b] flex flex-col justify-between sm:col-span-2 lg:col-span-1">
            <div>
              <span className="inline-block bg-[#e2f1f3] text-[#14536a] rounded-full px-2.5 py-1 text-xs sm:text-[0.82rem] font-bold">
                Seleksi UB
              </span>
              <h3 className="mt-2.5 mb-2 text-navy font-bold text-lg sm:text-xl">Mandiri UB</h3>
              <p className="text-sm sm:text-base mb-4">
                Jalur mandiri dengan skema prestasi, rapor, nilai UTBK, disabilitas, IUP, dan vokasi/PSDKU.
              </p>
            </div>
            <div>
              <Link
                href="/mandiri"
                className="inline-block bg-ub-blue text-white px-4 py-2.5 rounded-[9px] no-underline font-bold text-sm sm:text-base hover:opacity-95"
              >
                Lihat jalur mandiri
              </Link>
            </div>
          </article>
        </div>

        <h2 className="mt-8 mb-4 text-navy font-bold text-xl sm:text-2xl">
          Ringkasan jadwal 2027
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[18px]">
          <div className="bg-white border border-[#e1e9ef] rounded-2xl p-5 sm:p-[22px] shadow-[0_8px_25px_#102a430b] text-sm sm:text-base space-y-2.5">
            <h3 className="mt-0 text-navy font-bold text-lg sm:text-xl">SNBP</h3>
            <p className="m-0"><b>4 Jan–1 Feb 2027</b><br />Pengisian PDSS oleh Sekolah</p>
            <p className="m-0"><b>2–16 Februari 2027</b><br />Pendaftaran SNBP</p>
            <p className="m-0"><b>30 Maret 2027</b><br />Pengumuman SNBP</p>
          </div>

          <div className="bg-white border border-[#e1e9ef] rounded-2xl p-5 sm:p-[22px] shadow-[0_8px_25px_#102a430b] text-sm sm:text-base space-y-2.5">
            <h3 className="mt-0 text-navy font-bold text-lg sm:text-xl">UTBK-SNBT</h3>
            <p className="m-0"><b>29 Maret–5 April 2027</b><br />Pendaftaran UTBK-SNBT</p>
            <p className="m-0"><b>20–29 April 2027</b><br />Pelaksanaan UTBK</p>
            <p className="m-0"><b>1 Juni 2027</b><br />Pengumuman SNBT</p>
          </div>

          <div className="bg-white border border-[#e1e9ef] rounded-2xl p-5 sm:p-[22px] shadow-[0_8px_25px_#102a430b] text-sm sm:text-base space-y-2.5 md:col-span-2 lg:col-span-1">
            <h3 className="mt-0 text-navy font-bold text-lg sm:text-xl">
              SMUB (Perkiraan 2026)
            </h3>
            <p className="m-0"><b>Februari–Mei</b><br />IUP Intake I &amp; II</p>
            <p className="m-0"><b>Mei–Juni</b><br />SMUB Rapor, Prestasi &amp; Disabilitas</p>
            <p className="m-0"><b>Juni–Juli</b><br />SMUB Nilai UTBK &amp; Vokasi/PSDKU</p>
          </div>
        </div>

        <p className="mt-4 text-sm sm:text-base">
          <Link href="/timeline" className="font-bold underline hover:opacity-80">
            Lihat rincian lengkap semua tanggal di Timeline 2027 →
          </Link>
        </p>

        <RefsBox
          title="Sumber utama"
          items={[
            { label: "SELMA UB", href: "https://selma.ub.ac.id/" },
            { label: "Jadwal resmi SNPMB 2027", href: "https://snpmb.id/jadwal-penting" },
          ]}
        />
      </main>

      <Footer />
    </>
  );
}
