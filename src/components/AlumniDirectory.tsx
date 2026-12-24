"use client";

import { AnimatePresence, motion } from "motion/react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";
import { alumniData, waHref } from "@/components/AlumniSection";
import { CountUpNumber, TiltCard } from "@/components/Effects";

const EmptySearchLottie = dynamic(() => import("@/components/EmptySearchLottie"), { ssr: false });

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const WINDOW_THEMES = [
  { bar: "bg-[#cce7ff]", avatar: "bg-[#e3f2ff]" },
  { bar: "bg-[#dfd3ff]", avatar: "bg-[#efe9ff]" },
  { bar: "bg-[#ffd4e8]", avatar: "bg-[#ffeaf3]" },
  { bar: "bg-[#ccf2df]", avatar: "bg-[#e5f9ef]" },
  { bar: "bg-[#ffe8a3]", avatar: "bg-[#fff4d1]" },
];

export function AlumniDirectory() {
  const [query, setQuery] = useState("");
  const [faculty, setFaculty] = useState("");

  const faculties = useMemo(
    () =>
      Array.from(new Set(alumniData.map((a) => a.fakultas))).sort((a, b) =>
        a.localeCompare(b, "id")
      ),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("id");
    return alumniData.filter((a) => {
      const matchesQuery =
        !q || `${a.nama} ${a.jurusan} ${a.fakultas}`.toLocaleLowerCase("id").includes(q);
      return matchesQuery && (!faculty || a.fakultas === faculty);
    });
  }, [query, faculty]);

  return (
    <>
      {/* Pastel Gradient Hero */}
      <section className="relative bg-[linear-gradient(135deg,#cce7ff_0%,#e2d9ff_52%,#f8d5ee_100%)] border-b-2 border-navy overflow-hidden px-4 pt-6 pb-12 sm:px-6 sm:pt-8 sm:pb-14 md:px-10">
        <div className="bg-tex-dots absolute inset-0 pointer-events-none" aria-hidden="true" />

        {/* Floating decorative stickers */}
        <svg
          aria-hidden="true"
          viewBox="0 0 110 64"
          className="hidden md:block w-24 absolute top-20 left-8 lg:left-20 -rotate-12 animate-float pointer-events-none drop-shadow-[3px_3px_0_rgba(16,42,67,0.2)]"
        >
          <rect x="3" y="4" width="104" height="56" rx="8" fill="#102a43" stroke="white" strokeWidth="3" />
          <text x="55" y="21" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffd447">
            ALUMNI DI UB
          </text>
          <rect x="14" y="28" width="22" height="22" rx="4" fill="#b7dffb" />
          <circle cx="25" cy="36" r="4" fill="#102a43" />
          <path d="M17 49 C17 43, 33 43, 33 49" fill="#102a43" />
          <rect x="44" y="31" width="50" height="5" rx="2" fill="white" opacity="0.85" />
          <rect x="44" y="41" width="36" height="5" rx="2" fill="white" opacity="0.6" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 72 72"
          className="hidden md:block w-16 absolute bottom-8 left-16 lg:left-36 rotate-6 animate-float pointer-events-none"
          style={{ animationDelay: "0.9s" }}
        >
          <circle cx="36" cy="36" r="32" fill="white" stroke="#102a43" strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="36" y="33" textAnchor="middle" fontSize="10" fontWeight="800" fill="#102a43">
            SMASA
          </text>
          <text x="36" y="46" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4b6078">
            ANGK. 56
          </text>
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 64 46"
          className="hidden md:block w-14 absolute top-16 right-8 lg:right-24 rotate-12 animate-walk pointer-events-none"
        >
          <polygon points="32,4 60,18 32,32 4,18" fill="#102a43" />
          <path d="M16 25 v11 c0 5 32 5 32 0 v-11" fill="#102a43" />
          <line x1="54" y1="20" x2="54" y2="38" stroke="#ffd447" strokeWidth="3" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 40 40"
          className="hidden md:block w-9 absolute bottom-12 right-16 lg:right-40 animate-float pointer-events-none"
          style={{ animationDelay: "0.5s" }}
        >
          <path
            d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z"
            fill="white"
            stroke="#102a43"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>

        <div className="max-w-[1120px] mx-auto relative z-10">
          <Link
            href="/"
            className="btn-3d inline-block bg-white text-navy border-2 border-navy rounded-full px-4 py-1.5 text-xs sm:text-sm font-bold no-underline shadow-[2px_2px_0_#102a43] mb-5"
          >
            ← Kembali ke Beranda
          </Link>

          <div className="text-center max-w-[680px] mx-auto">
            <span className="inline-block bg-white/90 border border-navy/25 rounded-full px-4 py-1 text-xs font-bold text-navy shadow-sm mb-3">
              SMA Negeri 1 Ngawi → Universitas Brawijaya
            </span>

            <h1 className="m-0 text-3xl sm:text-4xl md:text-5xl font-black text-navy leading-[1.08] tracking-tight">
              Dari Ngawi, sekarang di Brawijaya
            </h1>

            <p className="mt-3 mb-6 text-sm sm:text-base text-navy/85 max-w-[480px] mx-auto">
              Ini kakak-kakak kelasmu. Cari yang satu jurusan dengan impianmu, lalu sapa mereka.
            </p>

            <div className="max-w-[460px] mx-auto">
              <label htmlFor="dir-search" className="sr-only">
                Cari nama, fakultas, atau jurusan
              </label>
              <input
                id="dir-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama, fakultas, atau jurusan"
                className="w-full px-5 py-3 rounded-full bg-white border-2 border-navy text-sm sm:text-base shadow-[4px_4px_0_#102a43]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Directory Grid */}
      <main className="max-w-[1180px] mx-auto px-4 py-8 sm:px-6 sm:py-10 md:px-10">
        {/* Counter Pill + Faculty Filter */}
        <div className="flex flex-col items-center gap-3 mb-7">
          <span
            aria-live="polite"
            className="inline-block bg-navy text-white rounded-full px-5 py-1.5 text-xs sm:text-sm font-extrabold shadow-[3px_3px_0_#f78c6b]"
          >
            <CountUpNumber end={filtered.length} /> alumni
          </span>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <select
              aria-label="Filter fakultas"
              value={faculty}
              onChange={(e) => setFaculty(e.target.value)}
              className="px-3.5 py-1.5 border-2 border-navy rounded-full bg-white text-xs sm:text-sm font-semibold"
            >
              <option value="">Semua Fakultas</option>
              {faculties.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>

            {(query || faculty) && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setFaculty("");
                }}
                className="btn-3d px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold border-2 border-navy bg-pink-soft text-navy shadow-[2px_2px_0_#102a43] cursor-pointer"
              >
                Reset filter
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="card-brutal bg-white rounded-2xl p-6 max-w-[520px] mx-auto">
            <EmptySearchLottie message="Alumni tidak ditemukan. Coba kata kunci atau fakultas lain." />
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((alumni, idx) => {
                const theme = WINDOW_THEMES[idx % WINDOW_THEMES.length];
                const cardNo = `No. ${String(idx + 1).padStart(2, "0")}`;
                return (
                  <motion.div
                    layout
                    key={alumni.id ?? `${alumni.nama}-${idx}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.2 }}
                  >
                    <TiltCard className="h-full">
                      <article className="bg-white border-2 border-navy rounded-2xl overflow-hidden shadow-[inset_0_2px_0_rgba(255,255,255,0.8),4px_4px_0_#102a43,0_10px_22px_-6px_rgba(16,42,67,0.14)] hover:shadow-[7px_7px_0_#102a43,0_16px_28px_-6px_rgba(16,42,67,0.2)] transition-shadow duration-200 flex flex-col h-full">
                  {/* Retro OS Window Top Bar */}
                  <div className={`${theme.bar} border-b-2 border-navy px-3 py-1.5 flex items-center justify-between`}>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="w-2 h-2 rounded-full bg-coral border border-navy/40" />
                      <span className="w-2 h-2 rounded-full bg-gold border border-navy/40" />
                      <span className="w-2 h-2 rounded-full bg-mint border border-navy/40" />
                    </div>
                    <span className="text-[10px] font-extrabold text-navy">{cardNo}</span>
                  </div>

                  {/* Card Body */}
                  <div className="p-3 flex flex-col flex-1 text-center">
                    <div
                      className={`${theme.avatar} aspect-[4/4.3] rounded-xl border border-navy/15 overflow-hidden flex items-end justify-center mb-3`}
                    >
                      {alumni.foto ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={`${basePath}${alumni.foto}`}
                          alt={`Foto ${alumni.nama}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <svg viewBox="0 0 100 108" className="w-4/5 h-4/5 text-white" aria-hidden="true">
                          <circle cx="50" cy="36" r="20" fill="currentColor" />
                          <path d="M12 108 C12 72, 88 72, 88 108 Z" fill="currentColor" />
                        </svg>
                      )}
                    </div>

                    <h2 className="m-0 text-sm font-extrabold text-navy leading-snug">
                      {alumni.nama}
                    </h2>

                    <div className="mt-1.5 mb-1">
                      <span className="inline-block bg-navy text-white rounded-full px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold leading-tight">
                        {alumni.jurusan}
                      </span>
                    </div>

                    <p className="mt-0.5 mb-3 text-[11px] text-muted leading-tight">
                      {alumni.fakultas}
                    </p>

                    <div className="mt-auto space-y-1.5">
                      {alumni.username && (
                        <a
                          href={`https://instagram.com/${alumni.username.replace(/^@/, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-[#f0eef9] hover:bg-[#e2ddf7] border border-navy/15 rounded-lg py-1.5 px-2 text-[11px] font-semibold text-navy no-underline transition-colors break-all"
                        >
                          {alumni.username}
                        </a>
                      )}
                      {alumni.whatsapp && (
                        <a
                          href={waHref(alumni.whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-[#f0eef9] hover:bg-[#e2ddf7] border border-navy/15 rounded-lg py-1.5 px-2 text-[11px] font-semibold text-navy no-underline transition-colors break-all"
                        >
                          {alumni.whatsapp}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </main>
    </>
  );
}
