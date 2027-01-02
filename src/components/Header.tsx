"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const desktopNav = [
  { href: "/", label: "Beranda" },
  { href: "/timeline", label: "Timeline" },
  { href: "/mandiri", label: "Jalur Seleksi" },
  { href: "/kuota", label: "Daya Tampung" },
  { href: "/ukt", label: "UKT" },
  { href: "/alumni", label: "Alumni" },
];

const mobileNav = [
  { href: "/", label: "Beranda" },
  { href: "/timeline", label: "Timeline" },
  { href: "/mandiri", label: "Jalur" },
  { href: "/kuota", label: "Kuota" },
  { href: "/ukt", label: "UKT" },
  { href: "/alumni", label: "Alumni" },
];

export function Header() {
  const pathname = usePathname().replace(/\/$/, "") || "/";

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/mandiri") {
      return pathname === "/mandiri" || pathname.startsWith("/mandiri-") || pathname === "/snbp" || pathname === "/snbt";
    }
    if (href === "/kuota") return pathname === "/kuota";
    if (href === "/ukt") return pathname === "/ukt";
    if (href === "/alumni") return pathname === "/alumni";
    return pathname === href;
  };

  const bgClass =
    pathname === "/kuota"
      ? "bg-gold"
      : pathname === "/ukt"
        ? "bg-pink-soft"
        : pathname === "/alumni"
          ? "bg-[linear-gradient(90deg,#cce7ff_0%,#e2d9ff_60%,#f8d5ee_100%)]"
          : pathname === "/" || pathname === "/timeline"
            ? "bg-sky-hero"
            : "bg-cream border-b-2 border-navy";

  return (
    <>
      <header className={`${bgClass} text-navy px-4 py-3.5 sm:px-6 md:px-10 lg:px-12`}>
        <div className="max-w-[1120px] mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 no-underline shrink-0 group">
            <span
              className={`w-9 h-9 rounded-full border-2 border-navy flex items-center justify-center font-extrabold text-xs text-navy shadow-[2px_2px_0_#102a43] group-hover:scale-105 transition-transform ${
                pathname === "/kuota" ? "bg-white" : "bg-gold"
              }`}
            >
              UB
            </span>
            <span className="leading-tight">
              <span className="block font-extrabold text-sm sm:text-base text-navy">
                Panduan Masuk UB
              </span>
              <span className="hidden sm:block text-[11px] text-muted font-medium">
                Universitas Brawijaya, Malang
              </span>
            </span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 bg-white border-2 border-navy rounded-full p-1 shadow-[2px_2px_0_#102a43] max-w-full"
          >
            {desktopNav.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-2.5 md:px-3.5 lg:px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold no-underline whitespace-nowrap transition-colors ${
                    active ? "bg-gold text-navy" : "text-navy hover:bg-cream"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile bottom navigation bar */}
      <nav
        aria-label="Navigasi bawah mobile"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t-2 border-navy px-2 py-2 flex items-center justify-around shadow-[0_-3px_10px_rgba(16,42,67,0.08)]"
      >
        {mobileNav.map((item) => {
          const active = isNavActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`px-2 py-1.5 rounded-full text-[11px] font-bold no-underline transition-colors ${
                active ? "bg-gold text-navy border-2 border-navy" : "text-navy"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
