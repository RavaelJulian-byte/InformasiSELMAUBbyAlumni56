"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { uktData } from "@/data/ukt";
import { quotaQueryFor } from "@/lib/prodi";

const EmptySearchLottie = dynamic(() => import("@/components/EmptySearchLottie"), { ssr: false });

function formatRupiah(value: number | null | undefined): string {
  if (value === null || value === undefined) return "Belum tersedia";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatRange(kelompok: (number | null)[]): string {
  const nums = kelompok.filter((v): v is number => typeof v === "number");
  if (!nums.length) return "Belum tersedia";
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  return min === max ? formatRupiah(min) : `${formatRupiah(min)} – ${formatRupiah(max)}`;
}

const normalize = (value: string) => value.toLocaleLowerCase("id-ID").trim();

export function UktTable() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [query, setQuery] = useState(urlQuery);
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setQuery(urlQuery);
  }
  const [faculty, setFaculty] = useState("");
  const [degree, setDegree] = useState("");
  const [groupValue, setGroupValue] = useState("range");

  const faculties = useMemo(
    () => Array.from(new Set(uktData.map((item) => item.fakultas))).sort((a, b) => a.localeCompare(b, "id")),
    []
  );

  const degrees = useMemo(
    () => Array.from(new Set(uktData.map((item) => item.jenjang))).sort((a, b) => a.localeCompare(b, "id")),
    []
  );

  const isRange = groupValue === "range";
  const groupIndex = isRange ? 0 : Number(groupValue || 0);

  const filtered = useMemo(() => {
    const q = normalize(query);
    return uktData
      .filter((item) => {
        const searchable = normalize(`${item.prodi} ${item.fakultas} ${item.jenjang}`);
        return (
          (!q || searchable.includes(q)) &&
          (!faculty || item.fakultas === faculty) &&
          (!degree || item.jenjang === degree)
        );
      })
      .sort((a, b) => a.prodi.localeCompare(b.prodi, "id"));
  }, [query, faculty, degree]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4 sm:my-5">
        <div className="min-w-0">
          <label htmlFor="searchUKT" className="block text-xs font-bold mb-1">
            Cari program studi
          </label>
          <input
            id="searchUKT"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik nama prodi..."
            className="w-full px-3.5 py-2 border-2 border-navy rounded-full bg-white text-sm"
          />
        </div>

        <div>
          <label htmlFor="filterFakultas" className="block text-xs font-bold mb-1">
            Fakultas
          </label>
          <select
            id="filterFakultas"
            value={faculty}
            onChange={(e) => setFaculty(e.target.value)}
            className="w-full px-3.5 py-2 border-2 border-navy rounded-full bg-white text-sm"
          >
            <option value="">Semua Fakultas</option>
            {faculties.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filterJenjang" className="block text-xs font-bold mb-1">
            Jenjang
          </label>
          <select
            id="filterJenjang"
            value={degree}
            onChange={(e) => setDegree(e.target.value)}
            className="w-full px-3.5 py-2 border-2 border-navy rounded-full bg-white text-sm"
          >
            <option value="">Semua Jenjang</option>
            {degrees.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filterKelompok" className="block text-xs font-bold mb-1">
            Kelompok UKT
          </label>
          <select
            id="filterKelompok"
            value={groupValue}
            onChange={(e) => setGroupValue(e.target.value)}
            className="w-full px-3.5 py-2 border-2 border-navy rounded-full bg-white text-sm"
          >
            <option value="range">Rentang Kelompok 1–8</option>
            {Array.from({ length: 8 }, (_, i) => (
              <option key={i} value={String(i)}>
                Kelompok {i + 1}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <p id="uktMeta" className="text-muted text-xs sm:text-sm m-0" aria-live="polite">
          {`${filtered.length} dari ${uktData.length} program studi ditampilkan`}
        </p>
        {(query || faculty || degree || groupValue !== "range") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFaculty("");
              setDegree("");
              setGroupValue("range");
            }}
            className="btn-3d px-3 py-1 rounded-full text-xs font-bold border-2 border-navy bg-pink-soft text-navy shadow-[2px_2px_0_#102a43] cursor-pointer hover:opacity-90"
          >
            Reset filter
          </button>
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl border-2 border-navy bg-white shadow-[inset_0_2px_0_rgba(255,255,255,0.8),6px_6px_0_#102a43,0_14px_28px_-6px_rgba(16,42,67,0.16)]">
        <table className="w-full border-collapse text-xs sm:text-sm md:text-base">
          <caption className="sr-only">
            Uang Kuliah Tunggal program studi Universitas Brawijaya
          </caption>
          <thead>
            <tr>
              <th scope="col" className="bg-navy text-white text-left px-3.5 py-3 sticky top-0">
                Program Studi
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3.5 py-3 sticky top-0">
                Fakultas
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3.5 py-3 sticky top-0">
                Jenjang
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3.5 py-3 sticky top-0">
                Kelompok
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3.5 py-3 sticky top-0">
                UKT per Semester
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3.5 py-3 sticky top-0">
                Kuota
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3.5 py-4">
                  <EmptySearchLottie message="Program studi tidak ditemukan." />
                </td>
              </tr>
            ) : (
              filtered.map((item) => {
                const amount = isRange
                  ? null
                  : Array.isArray(item.kelompok)
                    ? item.kelompok[groupIndex]
                    : null;
                const quotaQuery = quotaQueryFor(item.prodi);
                return (
                  <tr
                    key={`${item.jenjang}-${item.fakultas}-${item.prodi}`}
                    className="table-row-hover border-b border-navy/15 last:border-b-0 even:bg-[#f4f8fc]"
                  >
                    <td className="px-3.5 py-2.5 font-semibold">
                      <a
                        href={item.sumber}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:opacity-80"
                      >
                        {item.prodi}
                      </a>
                    </td>
                    <td className="px-3.5 py-2.5">{item.fakultas}</td>
                    <td className="px-3.5 py-2.5">{item.jenjang}</td>
                    <td className="px-3.5 py-2.5">
                      {isRange ? "Kelompok 1–8" : `Kelompok ${groupIndex + 1}`}
                    </td>
                    <td
                      className={`px-3.5 py-2.5 font-semibold tabular-nums ${
                        !isRange && amount == null ? "text-muted font-normal" : ""
                      }`}
                    >
                      {isRange ? formatRange(item.kelompok) : formatRupiah(amount)}
                    </td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      {quotaQuery ? (
                        <Link
                          href={`/kuota?q=${encodeURIComponent(quotaQuery)}`}
                          className="text-xs sm:text-sm font-bold underline hover:opacity-80"
                        >
                          Cek Kuota
                        </Link>
                      ) : (
                        <span className="text-muted text-xs sm:text-sm" title="Data kuota prodi ini belum tersedia">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
