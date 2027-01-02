"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { CountUpNumber } from "@/components/Effects";
import rawAlumniData from "@/data/alumni.json";

const EmptySearchLottie = dynamic(() => import("@/components/EmptySearchLottie"), { ssr: false });

export interface AlumniItem {
  id?: string | number;
  nama: string;
  jurusan: string;
  fakultas: string;
  whatsapp?: string;
  username?: string;
  foto?: string;
}

export const alumniData = (rawAlumniData as AlumniItem[]).filter(
  (a) => a && a.nama && !a.nama.startsWith("Nama alumni ") && a.jurusan !== "[Jurusan]"
);

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function waHref(whatsapp: string) {
  const d = whatsapp.replace(/\D/g, "");
  return `https://wa.me/${d.startsWith("0") ? `62${d.slice(1)}` : d}`;
}

function AlumniCard({
  alumni,
  className = "",
  titleSize = "text-xs sm:text-sm",
  metaSize = "text-[11px] sm:text-xs",
  contactSize = "text-[11px]",
}: {
  alumni: AlumniItem;
  className?: string;
  titleSize?: string;
  metaSize?: string;
  contactSize?: string;
}) {
  return (
    <article
      className={`card-brutal bg-[linear-gradient(170deg,#dff3ff_0%,#fae6f3_55%,#e8dcff_100%)] rounded-2xl flex flex-col text-center ${className}`}
    >
      <div className="aspect-[4/4.3] rounded-xl bg-[#dce5ef] border border-navy/20 flex items-end justify-center overflow-hidden mb-2.5">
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

      <h3 className={`m-0 font-extrabold text-navy leading-snug ${titleSize}`}>
        {alumni.nama}
      </h3>
      <p className={`mt-1 mb-0 text-navy/85 leading-tight ${metaSize}`}>{alumni.jurusan}</p>
      <p className={`mt-0.5 mb-0 text-muted leading-tight ${metaSize}`}>{alumni.fakultas}</p>

      {(alumni.whatsapp || alumni.username) && (
        <div
          className={`border-t border-dashed border-navy/30 my-2 pt-2 text-navy/90 leading-snug mt-auto space-y-0.5 ${contactSize}`}
        >
          {alumni.whatsapp && (
            <a
              href={waHref(alumni.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Hubungi ${alumni.nama} lewat WhatsApp (${alumni.whatsapp})`}
              className="block font-medium hover:underline break-all"
            >
              {alumni.whatsapp}
            </a>
          )}
          {alumni.username && (
            <a
              href={`https://instagram.com/${alumni.username.replace(/^@/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buka Instagram ${alumni.nama} (${alumni.username})`}
              className="block text-muted hover:underline break-all"
            >
              {alumni.username}
            </a>
          )}
        </div>
      )}
    </article>
  );
}

export function AlumniSection() {
  const [query, setQuery] = useState("");
  const swiperRef = useRef<SwiperInstance | null>(null);
  const isSearching = query.trim().length > 0;

  useEffect(() => {
    const syncPause = () => {
      const sw = swiperRef.current;
      if (!sw?.autoplay) return;
      const paused =
        document.documentElement.classList.contains("jeda") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (paused) sw.autoplay.stop();
      else sw.autoplay.start();
    };

    const obs = new MutationObserver(syncPause);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("id");
    if (!q) return alumniData;
    return alumniData.filter((a) =>
      `${a.nama} ${a.jurusan} ${a.fakultas}`.toLocaleLowerCase("id").includes(q)
    );
  }, [query]);

  const count = filtered.length;
  const containerClass =
    count === 1
      ? "flex justify-center"
      : count === 2
        ? "flex flex-wrap justify-center gap-5 sm:gap-6"
        : count > 2 && count <= 5
          ? "flex flex-wrap justify-center gap-4"
          : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4";

  const cardSizeClass =
    count === 1
      ? "w-full max-w-[290px] sm:max-w-[330px] p-4 sm:p-5"
      : count === 2
        ? "w-[calc(50%-0.65rem)] sm:w-[235px] md:w-[255px] p-3 sm:p-4"
        : count > 2 && count <= 5
          ? "w-[calc(50%-0.5rem)] sm:w-[195px] md:w-[205px] p-3"
          : "p-2.5 sm:p-3";

  return (
    <section
      aria-labelledby="alumni-heading"
      className="relative bg-[#eef5fb] bg-tex-dots border-y-2 border-navy py-12 overflow-hidden shadow-[inset_0_4px_12px_rgba(16,42,67,0.05)]"
    >
      {/* Decorative stickers on xl+ so they sit cleanly in outer margins */}
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="hidden xl:block w-10 absolute top-14 left-4 -rotate-6 pointer-events-none"
      >
        <rect x="4" y="4" width="40" height="40" rx="6" fill="white" stroke="#102a43" strokeWidth="2.5" />
        {[14, 24, 34].map((x) =>
          [14, 24, 34].map((y) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#102a43" />
          ))
        )}
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 56 44"
        className="hidden xl:block w-12 absolute top-12 right-4 rotate-6 pointer-events-none"
      >
        <rect x="3" y="4" width="50" height="36" rx="5" fill="white" stroke="#102a43" strokeWidth="2.5" />
        <line x1="3" y1="14" x2="53" y2="14" stroke="#102a43" strokeWidth="2" />
        <rect x="10" y="21" width="36" height="8" rx="3" fill="#e5ddff" stroke="#102a43" strokeWidth="1.5" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 44 48"
        className="hidden xl:block w-10 absolute bottom-20 left-4 -rotate-12 pointer-events-none"
      >
        <path
          d="M22 12 C12 10, 6 18, 8 29 C10 40, 17 44, 22 42 C27 44, 34 40, 36 29 C38 18, 32 10, 22 12 Z"
          fill="#7ec850"
          stroke="#102a43"
          strokeWidth="2.5"
        />
        <path d="M22 12 Q24 5 29 4" fill="none" stroke="#102a43" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 56 40"
        className="hidden xl:block w-12 absolute bottom-20 right-4 rotate-12 pointer-events-none"
      >
        <polygon points="28,4 54,16 28,28 2,16" fill="#102a43" />
        <path d="M14 22 v10 c0 4 28 4 28 0 v-10" fill="#102a43" />
        <line x1="48" y1="18" x2="48" y2="33" stroke="#ffd447" strokeWidth="2.5" />
      </svg>

      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 md:px-10 relative z-10">
        {/* Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <span className="font-hand text-sm sm:text-base text-muted block">
              Kakak kelasmu sudah sampai sini
            </span>
            <h2
              id="alumni-heading"
              className="mt-1 mb-0 text-navy font-extrabold text-2xl sm:text-3xl"
            >
              Alumni SMASA yang ada di UB
            </h2>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="search-alumni" className="block text-xs font-bold text-navy mb-1">
              Cari alumni
            </label>
            <input
              id="search-alumni"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nama, fakultas, atau jurusan"
              className="w-full px-3.5 py-2 border-2 border-navy rounded-full bg-white text-sm"
            />
          </div>
        </div>
      </div>

      {/* Infinite auto-sliding carousel when browsing; static filtered grid when searching */}
      {alumniData.length === 0 ? (
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 md:px-10">
          <div className="bg-white border-2 border-navy rounded-2xl p-8 text-center text-sm text-muted">
            Belum ada data alumni yang ditambahkan.
          </div>
        </div>
      ) : !isSearching && alumniData.length >= 2 ? (
        <div className="w-full py-2 sm:[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <Swiper
            onSwiper={(sw) => {
              swiperRef.current = sw;
              if (
                document.documentElement.classList.contains("jeda") ||
                window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ) {
                sw.autoplay?.stop();
              }
            }}
            modules={[Autoplay, FreeMode]}
            slidesPerView="auto"
            spaceBetween={18}
            loop
            freeMode={{ enabled: true, momentumBounce: false }}
            speed={4500}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            grabCursor
            className="!px-4"
          >
            {alumniData.map((alumni, idx) => (
              <SwiperSlide key={`slide-${alumni.id ?? alumni.nama}-${idx}`} className="!w-[185px] sm:!w-[205px] md:!w-[220px] py-2">
                <AlumniCard alumni={alumni} className="p-3 h-full" />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : (
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 md:px-10 relative z-10">
          {count === 0 ? (
            <div className="bg-white border-2 border-navy rounded-2xl p-6">
              <EmptySearchLottie message="Alumni tidak ditemukan. Coba kata kunci lain." />
            </div>
          ) : (
            <div className={containerClass}>
              {filtered.map((alumni, idx) => (
                <AlumniCard
                  key={alumni.id ?? `${alumni.nama}-${idx}`}
                  alumni={alumni}
                  className={cardSizeClass}
                  titleSize={count === 1 ? "text-base sm:text-lg" : count === 2 ? "text-sm sm:text-base" : "text-xs sm:text-sm"}
                  metaSize={count === 1 ? "text-sm" : "text-[11px] sm:text-xs"}
                  contactSize={count === 1 ? "text-xs sm:text-sm" : "text-[11px]"}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 px-4">
        <p className="m-0 text-xs sm:text-sm font-semibold text-navy">
          <CountUpNumber end={isSearching ? filtered.length : alumniData.length} />{" "}
          {isSearching ? `dari ${alumniData.length} alumni` : "alumni"}
        </p>
        <Link
          href="/alumni"
          className="btn-3d inline-block bg-white text-navy border-2 border-navy px-4 py-1.5 rounded-full no-underline font-bold text-xs sm:text-sm shadow-[2px_2px_0_#102a43]"
        >
          Lihat semua alumni →
        </Link>
      </div>
    </section>
  );
}
