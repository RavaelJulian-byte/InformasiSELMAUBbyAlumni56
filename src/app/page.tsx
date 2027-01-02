import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { TiltCard } from "@/components/Effects";
import { CountdownCard, FaqAccordion } from "@/components/HomeInteractive";

const NgawiToUbScene = dynamic(() =>
  import("@/components/NgawiToUbScene").then((m) => m.NgawiToUbScene)
);
const AlumniSection = dynamic(() =>
  import("@/components/AlumniSection").then((m) => m.AlumniSection)
);

export const metadata: Metadata = {
  title: "Beranda",
  description: "Panduan informasi penerimaan mahasiswa baru Universitas Brawijaya.",
};

const TICKER_TEXT =
  "UNIVERSITAS BRAWIJAYA ★ MALANG ★ SNBP ★ UTBK-SNBT ★ MANDIRI UB ★ DAYA TAMPUNG ★ UKT ★ ";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-sky-hero bg-tex-dots text-navy overflow-hidden">
        <div className="max-w-[1120px] mx-auto px-4 pt-6 pb-8 sm:px-6 sm:pt-10 md:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <span className="font-hand text-sm sm:text-base text-navy inline-block mb-2">
              Buat kamu yang lagi ngejar Brawijaya ☆
            </span>
            <div className="relative inline-block">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-gold absolute -top-3 -right-5 animate-twinkle pointer-events-none"
              >
                <path d="M12 1l2.8 7.2L22 11l-7.2 2.8L12 21l-2.8-7.2L2 11l7.2-2.8z" fill="currentColor" stroke="#102a43" strokeWidth="1.5" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-4 h-4 text-coral absolute bottom-1 -left-5 animate-twinkle pointer-events-none"
                style={{ animationDelay: "0.9s" }}
              >
                <path d="M12 1l2.8 7.2L22 11l-7.2 2.8L12 21l-2.8-7.2L2 11l7.2-2.8z" fill="currentColor" stroke="#102a43" strokeWidth="1.5" />
              </svg>
              <h1 className="animate-title-up m-0 text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-black leading-[1.08] tracking-tight text-navy">
                Ingin kuliah di UB? Cek dulu{" "}
                <span className="relative inline-block">
                  alurnya di sini.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 260 14"
                    preserveAspectRatio="none"
                    className="absolute left-0 -bottom-1.5 w-full h-3 text-coral pointer-events-none"
                  >
                    <path
                      d="M2 9 Q 45 2, 90 8 T 180 7 T 258 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </div>
            <p className="mt-5 mb-6 max-w-[560px] text-sm sm:text-base md:text-lg text-navy/90">
              Mulai dari jadwal pendaftaran, pilihan jalur, daya tampung prodi, sampai rincian UKT sudah kami rangkum di sini—jadi kamu nggak perlu bolak-balik buka banyak situs.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <Link
                href="/timeline"
                className="inline-block text-center bg-navy text-white px-5 py-2.5 rounded-full no-underline font-bold text-sm sm:text-base border-2 border-navy shadow-[3px_3px_0_#f78c6b] hover:-translate-y-0.5 transition-transform"
              >
                Lihat timeline seleksi
              </Link>
              <Link
                href="/kuota"
                className="inline-block text-center bg-white text-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm sm:text-base border-2 border-navy shadow-[3px_3px_0_#102a43] hover:-translate-y-0.5 transition-transform"
              >
                Cari jurusan &amp; kuota
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <CountdownCard />
          </div>
        </div>

        <NgawiToUbScene />

        {/* Continuous Marquee Ticker */}
        <div className="bg-navy text-white py-2 overflow-hidden border-y-2 border-navy">
          <div className="animate-marquee text-xs sm:text-sm font-extrabold tracking-wider">
            <span className="px-2">{TICKER_TEXT.repeat(3)}</span>
            <span className="px-2" aria-hidden="true">{TICKER_TEXT.repeat(3)}</span>
          </div>
        </div>
      </section>

      <main className="max-w-[1120px] mx-auto px-4 py-10 sm:px-6 sm:py-12 md:px-10">
        {/* Langkah 1 */}
        <div data-aos="fade-up">
          <section className="mb-14">
            <h2 className="mt-0 mb-6 text-navy font-extrabold text-2xl sm:text-3xl">
              ☆ Langkah 1: Tentukan Jurusan Incaranmu
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="card-brutal bg-mint rounded-2xl p-5 md:-rotate-1 hover:rotate-0">
                <span className="font-hand text-sm text-navy block">Pertama</span>
                <h3 className="mt-1 mb-2 text-navy font-extrabold text-lg">
                  Saring Fakultas &amp; Kuota
                </h3>
                <p className="text-sm mb-4">
                  Pilih fakultas dan jenjangnya (S1/D3/D4), lalu urutkan dari kursi terbanyak biar tahu peluangmu.
                </p>
                <Link href="/kuota" className="text-sm font-extrabold underline">
                  Buka daya tampung
                </Link>
              </div>

              <div className="card-brutal bg-pink-soft rounded-2xl p-5 md:rotate-1 hover:rotate-0">
                <span className="font-hand text-sm text-navy block">Kedua</span>
                <h3 className="mt-1 mb-2 text-navy font-extrabold text-lg">
                  Cek Perkiraan UKT
                </h3>
                <p className="text-sm mb-4">
                  Bandingkan nominal UKT Kelompok 1 sampai 8 tiap prodi sebelum kamu mengunci pilihan.
                </p>
                <Link href="/ukt" className="text-sm font-extrabold underline">
                  Buka daftar UKT
                </Link>
              </div>

              <div className="card-brutal bg-lavender rounded-2xl p-5 md:-rotate-1 hover:rotate-0">
                <span className="font-hand text-sm text-navy block">Jangan lupa</span>
                <h3 className="mt-1 mb-2 text-navy font-extrabold text-lg">
                  Cek Syarat Khusus Prodi
                </h3>
                <p className="text-sm mb-4">
                  Beberapa jurusan minta surat bebas buta warna atau portofolio seni/olahraga—cek dulu sebelum daftar.
                </p>
                <a
                  href="https://selma.ub.ac.id/program-studi-sarjana-universitas-brawijaya/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-extrabold underline"
                >
                  Cek syarat di SELMA
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Langkah 2 */}
        <div data-aos="fade-up">
          <section className="mb-14">
            <h2 className="mt-0 mb-6 text-navy font-extrabold text-2xl sm:text-3xl">
              Langkah 2: Pilih Jalur Masukmu
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  eyebrow: "Jalur Prestasi",
                  title: "SNBP",
                  desc: "Mengandalkan nilai rapor dan prestasi untuk siswa eligible yang datanya sudah masuk PDSS.",
                  cta: "Lihat info SNBP",
                  href: "/snbp",
                  bg: "bg-coral",
                },
                {
                  eyebrow: "Jalur Tes",
                  title: "SNBT",
                  desc: "Seleksi nasional lewat ujian UTBK. Fokus latihan soal dan jaga kondisi fisikmu.",
                  cta: "Lihat info SNBT",
                  href: "/snbt",
                  bg: "bg-sky-hero",
                },
                {
                  eyebrow: "Jalur Kampus",
                  title: "Mandiri UB",
                  desc: "Punya banyak skema: prestasi, rapor, nilai UTBK, disabilitas, IUP, sampai vokasi/PSDKU.",
                  cta: "Lihat jalur mandiri",
                  href: "/mandiri",
                  bg: "bg-gold",
                },
              ].map((door) => (
                <TiltCard key={door.href}>
                  <article
                    className={`card-brutal ${door.bg} rounded-t-[180px] rounded-b-2xl px-6 pt-12 pb-7 text-center flex flex-col justify-between items-center h-full`}
                  >
                    <div>
                      <span className="font-hand text-sm text-navy block">{door.eyebrow}</span>
                      <h3 className="mt-1 mb-2 text-navy font-black text-2xl">{door.title}</h3>
                      <p className="text-sm text-navy/90 mb-5 max-w-[260px] mx-auto">{door.desc}</p>
                    </div>
                    <Link
                      href={door.href}
                      className="inline-block bg-white text-navy border-2 border-navy px-5 py-2 rounded-full no-underline font-bold text-xs sm:text-sm shadow-[2px_2px_0_#102a43] hover:bg-cream"
                    >
                      {door.cta}
                    </Link>
                  </article>
                </TiltCard>
              ))}
            </div>
          </section>
        </div>

        {/* Langkah 3 */}
        <div data-aos="fade-up">
          <section className="mb-10">
            <h2 className="mt-0 mb-6 text-navy font-extrabold text-2xl sm:text-3xl">
              Langkah 3: Catat Tanggal Pentingnya
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="card-brutal bg-white rounded-2xl p-5 text-sm space-y-3">
                <span className="inline-block bg-coral text-navy border border-navy rounded-full px-3 py-0.5 text-xs font-extrabold">
                  SNBP 2027
                </span>
                <p className="m-0"><b>4 Jan – 1 Feb 2027</b><br />Pengisian PDSS oleh sekolah</p>
                <p className="m-0"><b>2 – 16 Februari 2027</b><br />Pendaftaran SNBP</p>
                <p className="m-0"><b>30 Maret 2027</b><br />Pengumuman SNBP</p>
              </div>

              <div className="card-brutal bg-white rounded-2xl p-5 text-sm space-y-3">
                <span className="inline-block bg-sky-hero text-navy border border-navy rounded-full px-3 py-0.5 text-xs font-extrabold">
                  UTBK-SNBT 2027
                </span>
                <p className="m-0"><b>29 Maret – 5 April 2027</b><br />Pendaftaran UTBK-SNBT</p>
                <p className="m-0"><b>20 – 29 April 2027</b><br />Pelaksanaan UTBK</p>
                <p className="m-0"><b>1 Juni 2027</b><br />Pengumuman SNBT</p>
              </div>

              <div className="bg-white border-2 border-dashed border-navy rounded-2xl p-5 text-sm space-y-3 shadow-[4px_4px_0_#ffd447,0_10px_20px_-6px_rgba(16,42,67,0.12)] hover:-translate-y-1 transition-transform">
                <span className="inline-block bg-gold text-navy border border-navy rounded-full px-3 py-0.5 text-xs font-extrabold">
                  SMUB (perkiraan dari 2026)
                </span>
                <p className="m-0"><b>Februari – Mei</b><br />IUP Intake I &amp; II</p>
                <p className="m-0"><b>Mei – Juni</b><br />SMUB Rapor, Prestasi &amp; Disabilitas</p>
                <p className="m-0"><b>Juni – Juli</b><br />SMUB Nilai UTBK &amp; Vokasi/PSDKU</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-muted mt-4">
              Rangkuman ini menggabungkan jadwal resmi UB dan SNPMB 2026–2027. Tetap pantau{" "}
              <a href="https://selma.ub.ac.id/" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                SELMA UB
              </a>{" "}
              dan{" "}
              <a href="https://snpmb.id/jadwal-penting" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                jadwal SNPMB
              </a>.
            </p>
          </section>
        </div>
      </main>

      {/* Alumni SMASA di UB */}
      <AlumniSection />

      {/* FAQ Section */}
      <section className="bg-lavender bg-tex-diagonal border-y-2 border-navy py-12 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1120px] mx-auto">
          <div className="text-center mb-7">
            <span className="font-hand text-sm sm:text-base text-navy block">
              Tanya Jawab Singkat
            </span>
            <h2 className="mt-1 mb-0 text-navy font-extrabold text-2xl sm:text-3xl">
              Masih ada yang bikin bingung?
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative bg-tex-checkered-animate overflow-hidden py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-10">
        {/* Animated floating elements OUTSIDE the coral box */}
        <svg
          aria-hidden="true"
          viewBox="0 0 84 42"
          className="w-16 sm:w-20 absolute top-4 left-6 sm:left-16 animate-float pointer-events-none"
        >
          <path
            d="M18 34h46c7 0 12-5 12-11 0-5.5-4-10-9.5-10.8C64.5 6 58.5 2 51.5 2c-6.5 0-12 3.8-14.3 9.3C35 10 32.2 9.5 29.5 9.5c-7.5 0-13.5 6-13.5 13.5 0 .7.1 1.4.2 2C11.5 25.8 8 29.5 8 34h10z"
            fill="white"
            stroke="#102a43"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 72 48"
          className="w-12 sm:w-14 absolute top-4 right-6 sm:right-16 animate-float pointer-events-none"
          style={{ animationDelay: "0.7s" }}
        >
          <polygon
            points="4,24 68,6 44,44 33,28"
            fill="white"
            stroke="#102a43"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="33" y1="28" x2="68" y2="6" stroke="#102a43" strokeWidth="2.5" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          className="w-7 h-7 absolute bottom-4 left-10 sm:left-24 text-gold animate-float pointer-events-none"
          style={{ animationDelay: "1.2s" }}
        >
          <polygon
            points="16,2 20,11 30,12 22,19 24,29 16,24 8,29 10,19 2,12 12,11"
            fill="currentColor"
            stroke="#102a43"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 56 40"
          className="w-11 sm:w-12 absolute bottom-4 right-10 sm:right-24 animate-walk pointer-events-none"
        >
          <polygon points="28,4 54,16 28,28 2,16" fill="#102a43" />
          <path d="M14 22 v10 c0 4 28 4 28 0 v-10" fill="#102a43" />
          <line x1="48" y1="18" x2="48" y2="33" stroke="#ffd447" strokeWidth="2.5" />
        </svg>

        <div className="max-w-[1120px] mx-auto relative z-10">
          <div className="card-brutal bg-coral bg-tex-dots rounded-3xl p-7 sm:p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-[580px]">
              <span className="font-hand text-sm sm:text-base text-navy inline-block mb-1">
                Langkah awal menuju Malang ☆
              </span>
              <h2 className="m-0 text-navy font-black text-2xl sm:text-3xl md:text-4xl leading-tight">
                Sudah siap? Mulai dari tanggal pertama, yuk.
              </h2>
              <p className="mt-2.5 mb-0 text-xs sm:text-sm md:text-base text-navy/90">
                Simpan halaman ini di browser supaya gampang dibuka lagi kapan saja saat pendaftaran mulai jalan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/timeline"
                className="btn-3d inline-block bg-navy text-white border-2 border-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm shadow-[3px_3px_0_#ffd447]"
              >
                Buka timeline
              </Link>
              <Link
                href="/kuota"
                className="btn-3d inline-block bg-white text-navy border-2 border-navy px-5 py-2.5 rounded-full no-underline font-bold text-sm shadow-[3px_3px_0_#102a43]"
              >
                Cek kuota
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
