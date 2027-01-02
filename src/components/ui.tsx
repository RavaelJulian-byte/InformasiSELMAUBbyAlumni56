import Link from "next/link";
import type { ReactNode } from "react";

export interface RefLink {
  label: string;
  href: string;
  external?: boolean;
}

export function PageHead({
  eyebrow,
  title,
  description,
  tone = "sky",
  backHref = "/",
  backLabel = "Kembali ke Beranda",
}: {
  eyebrow: string;
  title: string;
  description: string;
  tone?: "sky" | "gold" | "pink" | "cream";
  backHref?: string;
  backLabel?: string;
}) {
  const bg =
    tone === "gold"
      ? "bg-gold"
      : tone === "pink"
        ? "bg-pink-soft"
        : tone === "cream"
          ? "bg-lavender"
          : "bg-sky-hero";

  return (
    <section className={`${bg} bg-tex-dots border-b-2 border-navy shadow-[0_4px_14px_rgba(16,42,67,0.08)] px-4 pt-4 pb-6 sm:px-6 sm:pt-5 sm:pb-7 md:px-10 md:pt-6 md:pb-8 lg:px-12`}>
      <div className="max-w-[1120px] mx-auto">
        <Link href={backHref} className="inline-block text-xs sm:text-sm font-bold underline mb-2 hover:opacity-80">
          ← {backLabel}
        </Link>
        <span className="font-hand text-navy text-sm sm:text-base block">{eyebrow}</span>
        <div className="relative inline-block">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="w-4 h-4 text-coral absolute -top-2 -right-5 animate-twinkle pointer-events-none"
          >
            <path d="M12 1l2.8 7.2L22 11l-7.2 2.8L12 21l-2.8-7.2L2 11l7.2-2.8z" fill="currentColor" stroke="#102a43" strokeWidth="1.5" />
          </svg>
          <h1 className="animate-title-up mt-0.5 mb-0 text-navy font-extrabold leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem]">
            {title}
          </h1>
        </div>
        <p className="mt-2 mb-0 max-w-[720px] text-sm sm:text-base text-navy/90">
          {description}
        </p>
      </div>
    </section>
  );
}

export function Notice({
  children,
  className = "",
  title = "Baca ini terlebih dahulu",
}: {
  children: ReactNode;
  className?: string;
  title?: string;
}) {
  return (
    <div
      className={`bg-pink-soft bg-tex-dots border-2 border-navy rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 text-sm sm:text-base shadow-[inset_0_2px_0_rgba(255,255,255,0.6),4px_4px_0_#102a43,0_10px_20px_-6px_rgba(16,42,67,0.14)] ${className}`}
    >
      <span className="font-hand text-sm sm:text-base font-bold block mb-1">{title}</span>
      <div>{children}</div>
    </div>
  );
}

export function RefsBox({
  title,
  items,
  children,
}: {
  title: string;
  items: RefLink[];
  children?: ReactNode;
}) {
  return (
    <div className="bg-white border-2 border-navy p-4 sm:p-5 rounded-2xl text-xs sm:text-sm md:text-[0.92rem] mt-6 shadow-[inset_0_2px_0_rgba(255,255,255,0.8),4px_4px_0_#102a43,0_10px_20px_-6px_rgba(16,42,67,0.12)]">
      <b>{title}</b>
      <ul className="list-disc pl-5 mt-2 mb-0 space-y-1.5">
        {items.map((item) => {
          const isExternal = item.external ?? /^https?:\/\//.test(item.href);
          return (
            <li key={`${item.href}-${item.label}`}>
              <a
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="underline hover:opacity-80 break-words font-medium"
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
      {children}
    </div>
  );
}

export function Footer({
  note = "Website panduan buatan alumni untuk membantu adik kelas—bukan situs resmi Universitas Brawijaya atau SNPMB. Pastikan selalu cek pengumuman terbaru di portal resmi.",
}: {
  note?: string;
}) {
  return (
    <footer className="bg-navy bg-tex-dark text-white px-4 pt-10 pb-24 sm:px-6 sm:py-10 md:py-12 mt-10 border-t-2 border-navy shadow-[0_-6px_20px_rgba(16,42,67,0.12)]">
      <div className="max-w-[1120px] mx-auto">
        <p className="font-hand text-lg sm:text-xl text-white m-0 mb-2">
          Semangat, sampai ketemu di Malang!
        </p>
        <p className="font-bold text-sm sm:text-base m-0">
          Alumni SMA Negeri 1 Ngawi Angkatan 56
        </p>
        <p className="text-xs sm:text-sm text-[#cbd8e6] max-w-[600px] mt-1 mb-6">{note}</p>

        <div className="border-t border-dashed border-white/30 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div>
            <b className="text-gold block mb-1">Catatan data</b>
            <p className="text-[#cbd8e6] m-0 max-w-[460px]">
              Rangkuman di sini memadukan info resmi UB dan SNPMB tahun 2026–2027. Kalau ada pembaruan mendadak, rujukan paling sah tetap di situs penyelenggara.
            </p>
          </div>
          <div>
            <b className="text-gold block mb-1">Sumber utama</b>
            <ul className="list-none p-0 m-0 space-y-1">
              <li>
                <a
                  href="https://selma.ub.ac.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline hover:text-gold"
                >
                  SELMA UB
                </a>
              </li>
              <li>
                <a
                  href="https://snpmb.id/jadwal-penting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline hover:text-gold"
                >
                  Jadwal resmi SNPMB 2027
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
