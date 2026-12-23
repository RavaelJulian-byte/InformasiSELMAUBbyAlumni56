"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Beranda" },
  { href: "/timeline", label: "Timeline" },
  { href: "/snbp", label: "SNBP" },
  { href: "/snbt", label: "SNBT" },
  { href: "/mandiri", label: "Mandiri UB" },
  { href: "/kuota", label: "Daya Tampung" },
  { href: "/ukt", label: "UKT" },
];

export function Header() {
  const pathname = usePathname().replace(/\/$/, "") || "/";

  return (
    <header className="bg-navy text-white px-4 py-3.5 sm:px-6 md:px-10 lg:px-12">
      <div className="max-w-[1120px] mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-5">
        <Link
          href="/"
          className="font-extrabold tracking-[0.04em] text-sm sm:text-base text-white no-underline shrink-0"
        >
          PANDUAN MASUK UB
        </Link>
        <nav className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-x-4 md:gap-x-5 lg:gap-x-6">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  (item.href === "/mandiri" && pathname.startsWith("/mandiri-"));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-white no-underline hover:underline text-xs sm:text-sm md:text-[0.94rem] py-0.5 ${
                  isActive ? "underline underline-offset-4 font-semibold" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
