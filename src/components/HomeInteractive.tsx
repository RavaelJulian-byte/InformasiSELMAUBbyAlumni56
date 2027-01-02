"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { CountUpNumber, TiltCard, fireConfetti } from "@/components/Effects";

const MILESTONES = [
  {
    date: "2027-01-04",
    endDate: "2027-02-01",
    title: "Pengisian PDSS dibuka",
    range: "4 Januari sampai 1 Februari 2027",
    note: "Diisi pihak sekolah. Jangan lupa tanyakan progresnya ke guru BK, ya.",
  },
  {
    date: "2027-02-02",
    endDate: "2027-02-16",
    title: "Pendaftaran SNBP dibuka",
    range: "2 sampai 16 Februari 2027",
    note: "Pastikan akun SNPMB sudah permanen dan pilihan prodimu mantap.",
  },
  {
    date: "2027-03-29",
    endDate: "2027-04-05",
    title: "Pendaftaran UTBK-SNBT dibuka",
    range: "29 Maret sampai 5 April 2027",
    note: "Batas akhir pembayaran biaya UTBK tanggal 6 April 2027.",
  },
  {
    date: "2027-04-20",
    endDate: "2027-04-29",
    title: "Pelaksanaan UTBK",
    range: "20 sampai 29 April 2027",
    note: "Datang sesuai jadwal dan lokasi yang tertera di kartu peserta.",
  },
  {
    date: "2027-06-01",
    endDate: "2027-06-01",
    title: "Pengumuman UTBK-SNBT",
    range: "1 Juni 2027",
    note: "Langsung cek hasil kelulusanmu di portal resmi SNPMB.",
  },
];

const toUtcDay = (iso: string) => {
  const [y, mo, d] = iso.split("-").map(Number);
  return Date.UTC(y, mo - 1, d);
};

export function getCountdownState(now = new Date()) {
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  for (const m of MILESTONES) {
    const startUtc = toUtcDay(m.date);
    const endUtc = toUtcDay(m.endDate);
    if (todayUtc < startUtc) {
      return { ...m, days: Math.ceil((startUtc - todayUtc) / 86_400_000), isLive: false };
    }
    if (todayUtc <= endUtc) {
      return { ...m, days: 0, isLive: true };
    }
  }
  return { ...MILESTONES[MILESTONES.length - 1], days: 0, isLive: true };
}

export function CountdownCard() {
  const [milestone, setMilestone] = useState(() => getCountdownState());

  useEffect(() => {
    const sync = () => setMilestone(getCountdownState());
    sync();
    const timer = setInterval(sync, 60_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[340px] pt-6">
      {/* Floating cloud & paper plane */}
      <svg
        aria-hidden="true"
        viewBox="0 0 84 42"
        className="w-16 sm:w-20 absolute top-0 left-3 text-white animate-float pointer-events-none"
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
        className="w-14 sm:w-16 absolute -top-1 right-2 animate-float pointer-events-none"
        style={{ animationDelay: "0.8s" }}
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

      <TiltCard>
        <div
          onClick={() => fireConfetti()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") fireConfetti();
          }}
          title="Klik untuk merayakan!"
          className="bg-gold border-2 border-navy rounded-2xl p-5 sm:p-6 shadow-[6px_6px_0_#102a43] rotate-[1.5deg] hover:rotate-0 transition-transform duration-300 cursor-pointer"
        >
          <p className="text-xs sm:text-sm font-bold text-navy m-0">{milestone.title}</p>
          {milestone.isLive ? (
            <div className="text-3xl sm:text-4xl font-black text-navy leading-tight my-3">
              Waktumu tampil!
            </div>
          ) : (
            <>
              <div className="text-5xl sm:text-6xl font-black text-navy leading-none my-2 tabular-nums">
                <CountUpNumber end={milestone.days} />
                <span className="sm:hidden text-2xl font-extrabold ml-2">hari lagi</span>
              </div>
              <p className="hidden sm:block text-xl font-extrabold text-navy m-0 mb-3">
                hari lagi
              </p>
            </>
          )}
          <div className="border-t-2 border-dashed border-navy/50 pt-3 mt-3 text-xs sm:text-sm text-navy">
            <b className="block">{milestone.range}</b>
            <span>{milestone.note}</span>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Apa bedanya SNBP, SNBT, dan Mandiri UB?",
    a: "SNBP melihat nilai rapor dan prestasi tanpa tes tulis. SNBT pakai nilai ujian UTBK. Kalau Mandiri UB, seleksinya dibuka langsung oleh pihak UB dengan beberapa jalur berbeda.",
  },
  {
    q: "Kenapa beberapa jadwal SMUB masih tertulis perkiraan?",
    a: "Karena jadwal resmi tahun 2027 belum semua keluar, jadi kami pakai patokan jadwal tahun 2026 sebagai gambaran. Tetap pantau laman SELMA UB untuk tanggal pastinya.",
  },
  {
    q: "Nanti saya dapat UKT kelompok berapa?",
    a: "Kelompok UKT ditentukan UB setelah kamu lolos dan mengisi data verifikasi ekonomi. Ingat, UKT (per semester) itu beda dengan IPI (uang pangkal jalur mandiri).",
  },
  {
    q: "Apakah ini website resmi UB?",
    a: "Bukan. Ini adalah situs informasi independen buatan alumni SMA Negeri 1 Ngawi Angkatan 56.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3 max-w-[780px] mx-auto">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="bg-cream border-2 border-navy rounded-2xl shadow-[3px_3px_0_#102a43] overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full text-left px-4 py-3.5 sm:px-5 sm:py-4 font-bold text-sm sm:text-base text-navy flex items-center gap-2.5 cursor-pointer bg-transparent hover:bg-white/60 transition-colors"
            >
              <span
                aria-hidden="true"
                className={`text-xs transition-transform duration-200 inline-block ${
                  isOpen ? "rotate-90" : ""
                }`}
              >
                ▶
              </span>
              <span>{item.q}</span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 sm:px-5 sm:pb-4 pt-0 m-0 text-xs sm:text-sm md:text-base text-navy/90">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      {children}
    </div>
  );
}
