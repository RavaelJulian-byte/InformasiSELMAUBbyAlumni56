import type { Metadata } from "next";
import Link from "next/link";
import { CountdownCard, FaqAccordion, Reveal } from "@/components/HomeInteractive";
import { Footer } from "@/components/ui";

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
      <section className="bg-sky-hero text-navy overflow-hidden">
        <div className="max-w-[1120px] mx-auto px-4 pt-6 pb-8 sm:px-6 sm:pt-10 md:px-10 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <span className="font-hand text-sm sm:text-base text-navy inline-block mb-2">
              Untuk kamu yang sedang mengincar Brawijaya ☆
            </span>
            <h1 className="m-0 text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-black leading-[1.08] tracking-tight text-navy">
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
            <p className="mt-5 mb-6 max-w-[560px] text-sm sm:text-base md:text-lg text-navy/90">
              Jadwal pendaftaran, pilihan jalur, kuota program studi, hingga UKT sudah dirangkum oleh para alumni agar kamu tidak perlu membuka banyak halaman.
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

        {/* Ngawi -> Rektorat UB Illustrated Scene (full-bleed edge-to-edge grass) */}
        <div className="relative w-full mt-4 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[18.92%] bg-[#7ec850] border-t-[2.5px] sm:border-t-[3px] border-navy"
          />

          {/* Mobile compact scene (< sm) */}
          <div className="relative z-10 sm:hidden px-3">
            <svg
              role="img"
              aria-label="Ilustrasi perjalanan siswa dari Ngawi menuju Gedung Rektorat Universitas Brawijaya"
              viewBox="0 0 560 185"
              className="w-full h-auto block"
            >
              <rect x="0" y="150" width="560" height="35" fill="#7ec850" />
              <line x1="0" y1="150" x2="560" y2="150" stroke="#102a43" strokeWidth="3" />
              <path
                d="M 65 167 Q 250 162, 430 167"
                fill="none"
                stroke="#fdf9ef"
                strokeWidth="3.5"
                strokeDasharray="7 7"
              />
              {/* Ngawi */}
              <rect x="26" y="45" width="70" height="26" rx="8" fill="#ffd447" stroke="#102a43" strokeWidth="2.5" />
              <text x="61" y="63" textAnchor="middle" fontSize="13" fontWeight="800" fill="#102a43">
                Ngawi
              </text>
              <polygon points="16,112 61,80 106,112" fill="#f78c6b" stroke="#102a43" strokeWidth="2.5" strokeLinejoin="round" />
              <rect x="26" y="112" width="70" height="44" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
              <rect x="52" y="128" width="18" height="28" fill="#176b87" stroke="#102a43" strokeWidth="2" />
              {/* Student */}
              <g className="animate-walk">
                <ellipse cx="212" cy="70" rx="22" ry="11" fill="white" stroke="#102a43" strokeWidth="2" />
                <text x="212" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="#102a43">
                  kamu
                </text>
                <rect x="185" y="110" width="12" height="20" rx="4" fill="#f78c6b" stroke="#102a43" strokeWidth="2" />
                <circle cx="204" cy="98" r="9" fill="#ffd447" stroke="#102a43" strokeWidth="2" />
                <rect x="196" y="108" width="16" height="24" rx="4" fill="#176b87" stroke="#102a43" strokeWidth="2" />
                <line x1="200" y1="132" x2="195" y2="152" stroke="#102a43" strokeWidth="3" strokeLinecap="round" />
                <line x1="208" y1="132" x2="215" y2="152" stroke="#102a43" strokeWidth="3" strokeLinecap="round" />
              </g>
              {/* Rektorat UB */}
              <g>
                <line x1="425" y1="14" x2="425" y2="30" stroke="#102a43" strokeWidth="2.5" />
                <line x1="417" y1="20" x2="433" y2="20" stroke="#102a43" strokeWidth="2.5" />
                <polygon points="425,28 378,56 472,56" fill="#102a43" />
                <polygon points="425,46 362,74 488,74" fill="#102a43" />
                <polygon points="425,64 345,92 505,92" fill="#102a43" />
                <rect x="355" y="92" width="140" height="64" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
                <rect x="368" y="98" width="114" height="22" fill="white" stroke="#102a43" strokeWidth="2" />
                <text x="425" y="108" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#102a43">
                  REKTORAT
                </text>
                <text x="425" y="117" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#102a43">
                  UNIVERSITAS BRAWIJAYA
                </text>
                <rect x="401" y="128" width="48" height="28" fill="#102a43" />
                <rect x="410" y="132" width="11" height="24" fill="#b7dffb" />
                <rect x="429" y="132" width="11" height="24" fill="#b7dffb" />
                <line x1="522" y1="88" x2="522" y2="155" stroke="#102a43" strokeWidth="2.5" />
                <g className="animate-flag" style={{ transformOrigin: "522px 96px" }}>
                  <rect x="522" y="88" width="28" height="9" fill="#e63946" stroke="#102a43" strokeWidth="1.5" />
                  <rect x="522" y="97" width="28" height="9" fill="#ffffff" stroke="#102a43" strokeWidth="1.5" />
                </g>
              </g>
            </svg>
          </div>

          {/* Tablet & Desktop full scene (sm+) */}
          <div className="relative z-10 hidden sm:block max-w-[1120px] mx-auto px-6 md:px-10 lg:px-12">
            <svg
              role="img"
              aria-label="Ilustrasi perjalanan siswa dari Ngawi menuju Gedung Rektorat Universitas Brawijaya"
              viewBox="0 0 1100 185"
              className="w-full h-auto block"
            >
              {/* Ground */}
              <rect x="0" y="150" width="1100" height="35" fill="#7ec850" />
              <line x1="0" y1="150" x2="1100" y2="150" stroke="#102a43" strokeWidth="3" />
              {/* Dotted path */}
              <path
                d="M 120 167 Q 450 162, 860 167"
                fill="none"
                stroke="#fdf9ef"
                strokeWidth="4"
                strokeDasharray="8 8"
              />
              {/* Ngawi sign & house */}
              <rect x="92" y="45" width="76" height="28" rx="8" fill="#ffd447" stroke="#102a43" strokeWidth="2.5" />
              <text x="130" y="64" textAnchor="middle" fontSize="14" fontWeight="800" fill="#102a43">
                Ngawi
              </text>
              <polygon points="80,112 130,78 180,112" fill="#f78c6b" stroke="#102a43" strokeWidth="2.5" strokeLinejoin="round" />
              <rect x="92" y="112" width="76" height="44" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
              <rect x="121" y="128" width="18" height="28" fill="#176b87" stroke="#102a43" strokeWidth="2" />
              <rect x="100" y="122" width="14" height="14" fill="#b7dffb" stroke="#102a43" strokeWidth="2" />
              <rect x="146" y="122" width="14" height="14" fill="#b7dffb" stroke="#102a43" strokeWidth="2" />

              {/* Trees */}
              {[42, 195, 420, 745, 780, 965].map((cx, i) => (
                <g key={cx}>
                  <line x1={cx} y1="135" x2={cx} y2="155" stroke="#102a43" strokeWidth="3" />
                  <circle
                    cx={cx}
                    cy={i % 2 === 0 ? 124 : 120}
                    r={i % 2 === 0 ? 16 : 20}
                    fill="#439a55"
                    stroke="#102a43"
                    strokeWidth="2.5"
                  />
                </g>
              ))}

              {/* Walking student ("kamu") */}
              <g className="animate-walk">
                <ellipse cx="282" cy="70" rx="22" ry="11" fill="white" stroke="#102a43" strokeWidth="2" />
                <text x="282" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="#102a43">
                  kamu
                </text>
                <rect x="255" y="110" width="12" height="20" rx="4" fill="#f78c6b" stroke="#102a43" strokeWidth="2" />
                <circle cx="274" cy="98" r="9" fill="#ffd447" stroke="#102a43" strokeWidth="2" />
                <rect x="266" y="108" width="16" height="24" rx="4" fill="#176b87" stroke="#102a43" strokeWidth="2" />
                <line x1="270" y1="132" x2="265" y2="152" stroke="#102a43" strokeWidth="3" strokeLinecap="round" />
                <line x1="278" y1="132" x2="285" y2="152" stroke="#102a43" strokeWidth="3" strokeLinecap="round" />
              </g>

              {/* Rektorat UB */}
              <g>
                <line x1="870" y1="14" x2="870" y2="30" stroke="#102a43" strokeWidth="2.5" />
                <line x1="862" y1="20" x2="878" y2="20" stroke="#102a43" strokeWidth="2.5" />
                <polygon points="870,28 820,56 920,56" fill="#102a43" />
                <polygon points="870,46 802,74 938,74" fill="#102a43" />
                <polygon points="870,64 784,92 956,92" fill="#102a43" />
                <rect x="795" y="92" width="150" height="64" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
                <rect x="812" y="98" width="116" height="22" fill="white" stroke="#102a43" strokeWidth="2" />
                <text x="870" y="108" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#102a43">
                  REKTORAT
                </text>
                <text x="870" y="117" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#102a43">
                  UNIVERSITAS BRAWIJAYA
                </text>
                <rect x="844" y="128" width="52" height="28" fill="#102a43" />
                <rect x="854" y="132" width="12" height="24" fill="#b7dffb" />
                <rect x="874" y="132" width="12" height="24" fill="#b7dffb" />
                <line x1="1015" y1="88" x2="1015" y2="155" stroke="#102a43" strokeWidth="2.5" />
                <g className="animate-flag" style={{ transformOrigin: "1015px 96px" }}>
                  <rect x="1015" y="88" width="32" height="10" fill="#e63946" stroke="#102a43" strokeWidth="1.5" />
                  <rect x="1015" y="98" width="32" height="10" fill="#ffffff" stroke="#102a43" strokeWidth="1.5" />
                </g>
                <text x="945" y="168" fontSize="11" fontWeight="900" fill="#102a43">
                  UB
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Continuous Marquee Ticker */}
        <div className="bg-navy text-white py-2 overflow-hidden border-y-2 border-navy">
          <div className="animate-marquee text-xs sm:text-sm font-extrabold tracking-wider">
            <span className="px-2">{TICKER_TEXT.repeat(3)}</span>
            <span className="px-2" aria-hidden="true">{TICKER_TEXT.repeat(3)}</span>
          </div>
        </div>
      </section>

      <main className="max-w-[1120px] mx-auto px-4 py-10 sm:px-6 sm:py-12 md:px-10">
        {/* Polaroid Section */}
        <Reveal>
          <section className="mb-14">
            <span className="font-hand text-sm sm:text-base text-muted block">
              Jalan Veteran, Malang
            </span>
            <h2 className="mt-1 mb-6 text-navy font-extrabold text-2xl sm:text-3xl">
              Kenalan Dulu dengan Universitas Brawijaya
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Polaroid 1: Gedung Rektorat */}
              <div className="bg-white border-2 border-navy p-3.5 pb-4 shadow-[4px_4px_0_#102a43] -rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all">
                <div className="bg-sky-hero aspect-[4/3] border border-navy/20 overflow-hidden flex items-end justify-center">
                  <svg viewBox="0 0 240 180" className="w-full h-full" aria-hidden="true">
                    <rect x="0" y="148" width="240" height="32" fill="#7ec850" />
                    <line x1="0" y1="148" x2="240" y2="148" stroke="#102a43" strokeWidth="2.5" />
                    <circle cx="34" cy="126" r="18" fill="#439a55" stroke="#102a43" strokeWidth="2" />
                    <circle cx="206" cy="126" r="18" fill="#439a55" stroke="#102a43" strokeWidth="2" />
                    <line x1="120" y1="20" x2="120" y2="34" stroke="#102a43" strokeWidth="2.5" />
                    <polygon points="120,30 80,54 160,54" fill="#102a43" />
                    <polygon points="120,46 68,70 172,70" fill="#102a43" />
                    <polygon points="120,62 56,86 184,86" fill="#102a43" />
                    <rect x="64" y="86" width="112" height="62" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
                    <rect x="78" y="94" width="84" height="18" fill="white" stroke="#102a43" strokeWidth="1.5" />
                    <text x="120" y="106" textAnchor="middle" fontSize="8" fontWeight="800" fill="#102a43">
                      REKTORAT UB
                    </text>
                    <rect x="102" y="120" width="36" height="28" fill="#102a43" />
                    <rect x="108" y="124" width="10" height="24" fill="#b7dffb" />
                    <rect x="122" y="124" width="10" height="24" fill="#b7dffb" />
                  </svg>
                </div>
                <p className="font-hand text-center text-sm sm:text-base text-navy mt-3 mb-0">
                  Gedung Rektorat
                </p>
              </div>

              {/* Polaroid 2: Gerbang Utama Kampus */}
              <div className="bg-white border-2 border-navy p-3.5 pb-4 shadow-[4px_4px_0_#102a43] rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all">
                <div className="bg-gold aspect-[4/3] border border-navy/20 overflow-hidden flex items-end justify-center">
                  <svg viewBox="0 0 240 180" className="w-full h-full" aria-hidden="true">
                    <rect x="0" y="148" width="240" height="32" fill="#7ec850" />
                    <line x1="0" y1="148" x2="240" y2="148" stroke="#102a43" strokeWidth="2.5" />
                    <rect x="34" y="64" width="26" height="84" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
                    <rect x="180" y="64" width="26" height="84" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
                    <rect x="26" y="48" width="188" height="24" rx="4" fill="#102a43" />
                    <text x="120" y="64" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffd447">
                      UNIVERSITAS BRAWIJAYA
                    </text>
                    <path d="M 80 148 L 104 112 L 136 112 L 160 148 Z" fill="#e5edf2" stroke="#102a43" strokeWidth="2" />
                    <circle cx="120" cy="108" r="7" fill="#f78c6b" stroke="#102a43" strokeWidth="2" />
                    <rect x="113" y="116" width="14" height="20" rx="4" fill="#176b87" stroke="#102a43" strokeWidth="2" />
                  </svg>
                </div>
                <p className="font-hand text-center text-sm sm:text-base text-navy mt-3 mb-0">
                  Gerbang Utama Kampus
                </p>
              </div>

              {/* Polaroid 3: Kakak Kelasmu di Sini */}
              <div className="bg-white border-2 border-navy p-3.5 pb-4 shadow-[4px_4px_0_#102a43] -rotate-1 hover:rotate-0 hover:-translate-y-1 transition-all">
                <div className="bg-pink-soft aspect-[4/3] border border-navy/20 overflow-hidden flex items-end justify-center">
                  <svg viewBox="0 0 240 180" className="w-full h-full" aria-hidden="true">
                    <rect x="0" y="148" width="240" height="32" fill="#d8f3dc" />
                    <line x1="0" y1="148" x2="240" y2="148" stroke="#102a43" strokeWidth="2.5" />
                    {/* Student 1 */}
                    <circle cx="82" cy="82" r="14" fill="#ffd447" stroke="#102a43" strokeWidth="2.5" />
                    <path d="M 60 148 C 60 112, 104 112, 104 148 Z" fill="#102a43" />
                    {/* Student 2 */}
                    <circle cx="158" cy="82" r="14" fill="#ffd447" stroke="#102a43" strokeWidth="2.5" />
                    <path d="M 136 148 C 136 112, 180 112, 180 148 Z" fill="#102a43" />
                    {/* Center student with UB 56 */}
                    <circle cx="120" cy="70" r="16" fill="#ffd447" stroke="#102a43" strokeWidth="2.5" />
                    <path d="M 94 148 C 94 102, 146 102, 146 148 Z" fill="#176b87" stroke="#102a43" strokeWidth="2.5" />
                    <rect x="107" y="114" width="26" height="16" rx="4" fill="#ffd447" stroke="#102a43" strokeWidth="1.5" />
                    <text x="120" y="125" textAnchor="middle" fontSize="9" fontWeight="900" fill="#102a43">
                      UB 56
                    </text>
                  </svg>
                </div>
                <p className="font-hand text-center text-sm sm:text-base text-navy mt-3 mb-0">
                  Kakak Kelasmu di Sini
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Langkah 1 */}
        <Reveal delayMs={60}>
          <section className="mb-14">
            <h2 className="mt-0 mb-6 text-navy font-extrabold text-2xl sm:text-3xl">
              ☆ Langkah 1: Tentukan Jurusan Incaranmu
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-mint border-2 border-navy rounded-2xl p-5 shadow-[4px_4px_0_#102a43] md:-rotate-1 hover:rotate-0 transition-transform">
                <span className="font-hand text-sm text-navy block">Pertama</span>
                <h3 className="mt-1 mb-2 text-navy font-extrabold text-lg">
                  Saring per Fakultas &amp; Kuota
                </h3>
                <p className="text-sm mb-4">
                  Pilih fakultas dan jenjang (S1/D3/D4), lalu urutkan dari kuota terbanyak.
                </p>
                <Link href="/kuota" className="text-sm font-extrabold underline">
                  Buka daya tampung
                </Link>
              </div>

              <div className="bg-pink-soft border-2 border-navy rounded-2xl p-5 shadow-[4px_4px_0_#102a43] md:rotate-1 hover:rotate-0 transition-transform">
                <span className="font-hand text-sm text-navy block">Kedua</span>
                <h3 className="mt-1 mb-2 text-navy font-extrabold text-lg">
                  Cek Rentang UKT
                </h3>
                <p className="text-sm mb-4">
                  Bandingkan UKT Kelompok 1 sampai 8 antarprogram studi sebelum menentukan pilihan.
                </p>
                <Link href="/ukt" className="text-sm font-extrabold underline">
                  Buka daftar UKT
                </Link>
              </div>

              <div className="bg-lavender border-2 border-navy rounded-2xl p-5 shadow-[4px_4px_0_#102a43] md:-rotate-1 hover:rotate-0 transition-transform">
                <span className="font-hand text-sm text-navy block">Jangan lupa</span>
                <h3 className="mt-1 mb-2 text-navy font-extrabold text-lg">
                  Cek Syarat Khusus Prodi
                </h3>
                <p className="text-sm mb-4">
                  Beberapa program studi mensyaratkan bebas buta warna atau portofolio seni/olahraga.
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
        </Reveal>

        {/* Langkah 2 */}
        <Reveal delayMs={80}>
          <section className="mb-14">
            <h2 className="mt-0 mb-6 text-navy font-extrabold text-2xl sm:text-3xl">
              Langkah 2: Pilih Jalur Masukmu
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  eyebrow: "Jalur Prestasi",
                  title: "SNBP",
                  desc: "Dinilai dari rapor dan/atau prestasi, bagi siswa eligible dengan data PDSS.",
                  cta: "Pelajari SNBP",
                  href: "/snbp",
                  bg: "bg-coral",
                },
                {
                  eyebrow: "Jalur Tes",
                  title: "SNBT",
                  desc: "Seleksi nasional berdasarkan hasil UTBK. Saatnya fokus berlatih soal.",
                  cta: "Pelajari SNBT",
                  href: "/snbt",
                  bg: "bg-sky-hero",
                },
                {
                  eyebrow: "Jalur Kampus",
                  title: "Mandiri UB",
                  desc: "Skema prestasi, rapor, nilai UTBK, disabilitas, IUP, dan vokasi/PSDKU.",
                  cta: "Lihat jalur mandiri",
                  href: "/mandiri",
                  bg: "bg-gold",
                },
              ].map((door) => (
                <article
                  key={door.href}
                  className={`${door.bg} border-2 border-navy rounded-t-[180px] rounded-b-2xl px-6 pt-12 pb-7 text-center shadow-[4px_4px_0_#102a43] hover:-translate-y-1.5 transition-transform flex flex-col justify-between items-center`}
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
              ))}
            </div>
          </section>
        </Reveal>

        {/* Langkah 3 */}
        <Reveal delayMs={100}>
          <section className="mb-10">
            <h2 className="mt-0 mb-6 text-navy font-extrabold text-2xl sm:text-3xl">
              Langkah 3: Catat Tanggal Pentingnya
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white border-2 border-navy rounded-2xl p-5 shadow-[4px_4px_0_#102a43] text-sm space-y-3">
                <span className="inline-block bg-coral text-navy border border-navy rounded-full px-3 py-0.5 text-xs font-extrabold">
                  SNBP 2027
                </span>
                <p className="m-0"><b>4 Jan – 1 Feb 2027</b><br />Pengisian PDSS oleh sekolah</p>
                <p className="m-0"><b>2 – 16 Februari 2027</b><br />Pendaftaran SNBP</p>
                <p className="m-0"><b>30 Maret 2027</b><br />Pengumuman SNBP</p>
              </div>

              <div className="bg-white border-2 border-navy rounded-2xl p-5 shadow-[4px_4px_0_#102a43] text-sm space-y-3">
                <span className="inline-block bg-sky-hero text-navy border border-navy rounded-full px-3 py-0.5 text-xs font-extrabold">
                  UTBK-SNBT 2027
                </span>
                <p className="m-0"><b>29 Maret – 5 April 2027</b><br />Pendaftaran UTBK-SNBT</p>
                <p className="m-0"><b>20 – 29 April 2027</b><br />Pelaksanaan UTBK</p>
                <p className="m-0"><b>1 Juni 2027</b><br />Pengumuman SNBT</p>
              </div>

              <div className="bg-white border-2 border-dashed border-navy rounded-2xl p-5 text-sm space-y-3">
                <span className="inline-block bg-gold text-navy border border-navy rounded-full px-3 py-0.5 text-xs font-extrabold">
                  SMUB (perkiraan dari 2026)
                </span>
                <p className="m-0"><b>Februari – Mei</b><br />IUP Intake I &amp; II</p>
                <p className="m-0"><b>Mei – Juni</b><br />SMUB Rapor, Prestasi &amp; Disabilitas</p>
                <p className="m-0"><b>Juni – Juli</b><br />SMUB Nilai UTBK &amp; Vokasi/PSDKU</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-muted mt-4">
              Data memadukan publikasi resmi UB dan SNPMB tahun 2026 serta 2027. Selalu periksa{" "}
              <a href="https://selma.ub.ac.id/" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                SELMA UB
              </a>{" "}
              dan{" "}
              <a href="https://snpmb.id/jadwal-penting" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                jadwal SNPMB
              </a>.
            </p>
          </section>
        </Reveal>
      </main>

      {/* FAQ Section */}
      <section className="bg-lavender border-y-2 border-navy py-12 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1120px] mx-auto">
          <div className="text-center mb-7">
            <span className="font-hand text-sm sm:text-base text-navy block">
              Pertanyaan yang sering diajukan
            </span>
            <h2 className="mt-1 mb-0 text-navy font-extrabold text-2xl sm:text-3xl">
              Masih ada yang membingungkan?
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-[1120px] mx-auto px-4 pt-12 pb-2 sm:px-6 md:px-10">
        <div className="bg-coral border-2 border-navy rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0_#102a43] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="m-0 text-navy font-black text-xl sm:text-2xl md:text-3xl leading-tight">
              Sudah siap? Ayo mulai dari tanggal pertama.
            </h2>
            <p className="mt-1.5 mb-0 text-xs sm:text-sm text-navy/90">
              Simpan halaman ini agar mudah dibuka kembali.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <svg
              aria-hidden="true"
              viewBox="0 0 72 48"
              className="w-12 hidden md:block animate-float"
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
            <Link
              href="/timeline"
              className="inline-block bg-navy text-white px-5 py-2.5 rounded-full no-underline font-bold text-sm hover:opacity-90 transition-opacity"
            >
              Buka timeline
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
