"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

type TrackFilter = "Semua" | "SNBP" | "SNBT" | "Mandiri";

interface TimelineEvent {
  badge: "SNBP" | "Akun" | "SNBT" | "Mandiri";
  track: TrackFilter[];
  time: string;
  title: string;
  description: string;
  estimated?: boolean;
  link?: { label: string; href: string; external?: boolean };
}

const EVENTS: TimelineEvent[] = [
  {
    badge: "SNBP",
    track: ["SNBP"],
    time: "4 Januari – 1 Februari 2027",
    title: "Pengisian PDSS",
    description: "Sekolah mengisi dan memfinalisasi data PDSS.",
    link: { label: "Detail SNBP", href: "/snbp" },
  },
  {
    badge: "Akun",
    track: ["SNBP", "SNBT"],
    time: "13 Januari – 16 Februari 2027",
    title: "Registrasi akun SNPMB",
    description: "Periode akun untuk peserta SNBP dan SNBT.",
    link: { label: "Portal SNPMB", href: "https://portal.snpmb.id/", external: true },
  },
  {
    badge: "SNBP",
    track: ["SNBP"],
    time: "2 – 16 Februari 2027",
    title: "Pendaftaran SNBP",
    description: "Peserta eligible memilih program studi.",
    link: { label: "Detail SNBP", href: "/snbp" },
  },
  {
    badge: "Mandiri",
    track: ["Mandiri"],
    time: "16 Februari – 5 April",
    title: "Pendaftaran IUP Intake I",
    description: "Bagi calon mahasiswa yang ingin mengikuti program internasional.",
    estimated: true,
    link: { label: "Detail Mandiri UB", href: "/mandiri" },
  },
  {
    badge: "SNBT",
    track: ["SNBT"],
    time: "29 Maret – 5 April 2027",
    title: "Pendaftaran UTBK-SNBT",
    description: "Pembayaran sampai 6 April 2027.",
    link: { label: "Detail SNBT", href: "/snbt" },
  },
  {
    badge: "SNBP",
    track: ["SNBP"],
    time: "30 Maret 2027",
    title: "Pengumuman SNBP",
    description: "Hasil diumumkan lewat portal SNPMB.",
  },
  {
    badge: "Mandiri",
    track: ["Mandiri"],
    time: "17 April",
    title: "Pengumuman IUP Intake I",
    description: "Hasil IUP Intake I diumumkan.",
    estimated: true,
  },
  {
    badge: "SNBT",
    track: ["SNBT"],
    time: "20 – 29 April 2027",
    title: "Pelaksanaan UTBK",
    description: "Ikuti jadwal di kartu peserta.",
  },
  {
    badge: "Mandiri",
    track: ["Mandiri"],
    time: "April – Mei",
    title: "Pendaftaran beberapa SMUB",
    description: "IUP Intake II: 21 April – 27 Mei. Rapor, Prestasi, dan Disabilitas: 7 – 28 Mei.",
    estimated: true,
    link: { label: "Detail Mandiri UB", href: "/mandiri" },
  },
  {
    badge: "SNBT",
    track: ["SNBT"],
    time: "1 Juni 2027",
    title: "Pengumuman SNBT",
    description: "Hasil UTBK-SNBT diumumkan.",
  },
  {
    badge: "Mandiri",
    track: ["Mandiri"],
    time: "Juni",
    title: "Pengumuman beberapa SMUB",
    description: "IUP Intake II: 6 Juni. Rapor & Prestasi: 17 – 19 Juni. Disabilitas: 19 Juni.",
    estimated: true,
    link: { label: "Cek detail jalur", href: "/mandiri" },
  },
  {
    badge: "Mandiri",
    track: ["Mandiri"],
    time: "1 – 20 Juni",
    title: "Pendaftaran SMUB Nilai UTBK",
    description: "Seleksi mandiri menggunakan nilai UTBK-SNBT.",
    estimated: true,
    link: { label: "Detail Mandiri UB", href: "/mandiri" },
  },
  {
    badge: "Mandiri",
    track: ["Mandiri"],
    time: "22 Juni – 5 Juli",
    title: "Pendaftaran SM PSDKU Kediri & Vokasi",
    description: "Diploma/vokasi dan program di luar kampus utama.",
    estimated: true,
    link: { label: "Detail Mandiri UB", href: "/mandiri" },
  },
  {
    badge: "Mandiri",
    track: ["Mandiri"],
    time: "3 – 7 Juli",
    title: "Pengumuman SMUB Nilai UTBK",
    description: "Hasil SMUB Nilai UTBK diumumkan.",
    estimated: true,
  },
  {
    badge: "Mandiri",
    track: ["Mandiri"],
    time: "13 Juli",
    title: "Pengumuman SM PSDKU & Vokasi",
    description: "Hasil SM PSDKU Kediri & Vokasi diumumkan.",
    estimated: true,
  },
];

const BADGE_STYLE: Record<TimelineEvent["badge"], string> = {
  SNBP: "bg-coral/35 text-navy border border-navy",
  Akun: "bg-mint text-navy border border-navy",
  SNBT: "bg-sky-hero text-navy border border-navy",
  Mandiri: "bg-gold text-navy border border-navy",
};

const CARD_SHADOW: Record<TimelineEvent["badge"], string> = {
  SNBP: "shadow-[4px_4px_0_#f78c6b]",
  Akun: "shadow-[4px_4px_0_#9fd8a6]",
  SNBT: "shadow-[4px_4px_0_#9fd3f7]",
  Mandiri: "shadow-[4px_4px_0_#ffd447]",
};

export function TimelineClient() {
  const [filter, setFilter] = useState<TrackFilter>("Semua");
  const visible =
    filter === "Semua" ? EVENTS : EVENTS.filter((e) => e.track.includes(filter));

  return (
    <>
      <section className="bg-sky-hero bg-tex-dots border-b-2 border-navy shadow-[0_4px_14px_rgba(16,42,67,0.08)] px-4 pt-4 pb-6 sm:px-6 sm:pt-5 sm:pb-7 md:px-10 md:pt-6 md:pb-8 lg:px-12">
        <div className="max-w-[1120px] mx-auto">
          <Link href="/" className="inline-block text-xs sm:text-sm font-bold underline mb-2 hover:opacity-80">
            ← Kembali ke Beranda
          </Link>
          <span className="font-hand text-navy text-sm sm:text-base block">
            Peta Perjalananmu
          </span>
          <h1 className="mt-1 mb-4 text-navy font-extrabold leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem]">
            Dari PDSS hingga Menjadi Mahasiswa Baru
          </h1>

          <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Filter jalur timeline">
            {(["Semua", "SNBP", "SNBT", "Mandiri"] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab)}
                  className={`btn-3d px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border-2 border-navy cursor-pointer transition-colors ${
                    active ? "bg-navy text-white shadow-[2px_2px_0_#ffd447]" : "bg-white text-navy shadow-[2px_2px_0_#102a43] hover:bg-cream"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <p className="m-0 text-xs sm:text-sm text-navy/90">
            Kotak bergaris putus-putus menandakan jadwal masih memakai <b>patokan tahun 2026</b>.
          </p>
        </div>
      </section>

      <main className="max-w-[920px] mx-auto px-4 py-8 sm:px-6 sm:py-10">
        <div className="space-y-5">
          <AnimatePresence mode="popLayout">
            {visible.map((event, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <motion.div
                  layout
                  key={`${event.time}-${event.title}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                >
                  <div
                    className={`bg-white border-2 border-navy rounded-2xl p-4 sm:p-5 transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-1 ${
                      event.estimated ? "border-dashed" : ""
                    } ${CARD_SHADOW[event.badge]} ${
                      isRight ? "md:w-[76%] md:ml-auto" : "md:w-[76%] md:mr-auto"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] sm:text-xs font-extrabold ${
                          BADGE_STYLE[event.badge]
                        }`}
                      >
                        {event.badge}
                      </span>
                      <time className="text-xs sm:text-sm font-bold text-navy">{event.time}</time>
                    </div>
                    <h2 className="mt-1 mb-1 text-navy font-extrabold text-base sm:text-lg">
                      {event.title}
                    </h2>
                    <p className="m-0 text-xs sm:text-sm text-muted">{event.description}</p>
                    {event.link && (
                      <div className="mt-2">
                        {event.link.external ? (
                          <a
                            href={event.link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs sm:text-sm font-bold underline"
                          >
                            {event.link.label} →
                          </a>
                        ) : (
                          <Link href={event.link.href} className="text-xs sm:text-sm font-bold underline">
                            {event.link.label} →
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="text-center mt-12">
          <p className="font-hand text-xl sm:text-2xl text-navy m-0">
            Selesai! Sampai bertemu di Universitas Brawijaya.
          </p>
          <p className="text-xs sm:text-sm text-muted mt-2">
            Sumber:{" "}
            <a href="https://snpmb.id/jadwal-penting" target="_blank" rel="noopener noreferrer" className="underline">
              SNPMB 2027
            </a>{" "}
            dan{" "}
            <a href="https://selma.ub.ac.id/" target="_blank" rel="noopener noreferrer" className="underline">
              SELMA UB
            </a>
            . Bukan situs resmi.
          </p>
        </div>
      </main>
    </>
  );
}
