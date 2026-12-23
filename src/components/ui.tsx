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
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-[#e7f2f5] px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-11 lg:px-12 lg:py-12">
      <div className="max-w-[1120px] mx-auto">
        <span className="text-ub-blue font-extrabold uppercase tracking-[0.12em] text-[0.72rem] sm:text-xs block">
          {eyebrow}
        </span>
        <h1 className="mt-1 mb-0 text-navy font-bold leading-tight text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem]">
          {title}
        </h1>
        <p className="mt-2.5 sm:mt-3 mb-0 max-w-[800px] text-sm sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}

export function Notice({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-[#fff7e7] border-l-4 border-gold px-4 py-3.5 sm:px-5 sm:py-4 rounded-lg text-sm sm:text-base ${className}`}
    >
      {children}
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
    <div className="bg-[#edf3f6] p-4 sm:p-5 rounded-xl text-xs sm:text-sm md:text-[0.92rem] mt-6">
      <b>{title}</b>
      <ul className="list-disc pl-5 mt-2 mb-0 space-y-1.5">
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="underline hover:opacity-80 break-words"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      {children}
    </div>
  );
}

export function Footer({
  note = "Website informasi independen. Bukan situs resmi Universitas Brawijaya atau SNPMB. Selalu periksa pengumuman terbaru dari penyelenggara.",
}: {
  note?: string;
}) {
  return (
    <footer className="bg-navy text-white text-center px-4 py-6 sm:px-6 sm:py-7 md:py-8 mt-8 sm:mt-10 md:mt-12">
      <div className="max-w-[1120px] mx-auto">
        <b className="text-sm sm:text-base">Alumni SMA Negeri 1 Ngawi Angkatan 56</b>
        <br />
        <small className="text-[#d4e2ec] text-xs sm:text-sm">{note}</small>
      </div>
    </footer>
  );
}
