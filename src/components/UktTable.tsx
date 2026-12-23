"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { uktData } from "@/data/ukt";
import { quotaQueryFor } from "@/lib/prodi";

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
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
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
        <input
          id="searchUKT"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari program studi..."
          aria-label="Cari program studi"
          className="w-full px-3 py-2.5 sm:py-3 border border-[#cbd8e0] rounded-[9px] bg-white text-sm sm:text-base focus:outline-2 focus:outline-ub-blue"
        />

        <select
          id="filterFakultas"
          value={faculty}
          onChange={(e) => setFaculty(e.target.value)}
          aria-label="Filter fakultas"
          className="w-full px-3 py-2.5 sm:py-3 border border-[#cbd8e0] rounded-[9px] bg-white text-sm sm:text-base focus:outline-2 focus:outline-ub-blue"
        >
          <option value="">Semua Fakultas</option>
          {faculties.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>

        <select
          id="filterJenjang"
          value={degree}
          onChange={(e) => setDegree(e.target.value)}
          aria-label="Filter jenjang"
          className="w-full px-3 py-2.5 sm:py-3 border border-[#cbd8e0] rounded-[9px] bg-white text-sm sm:text-base focus:outline-2 focus:outline-ub-blue"
        >
          <option value="">Semua Jenjang</option>
          {degrees.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <select
          id="filterKelompok"
          value={groupValue}
          onChange={(e) => setGroupValue(e.target.value)}
          aria-label="Filter kelompok UKT"
          className="w-full px-3 py-2.5 sm:py-3 border border-[#cbd8e0] rounded-[9px] bg-white text-sm sm:text-base focus:outline-2 focus:outline-ub-blue"
        >
          <option value="range">Rentang Kelompok 1–8</option>
          {Array.from({ length: 8 }, (_, i) => (
            <option key={i} value={String(i)}>
              Kelompok {i + 1}
            </option>
          ))}
        </select>
      </div>

      <p id="uktMeta" className="text-muted text-sm sm:text-base mb-3" aria-live="polite">
        {`${filtered.length} dari ${uktData.length} program studi ditampilkan`}
      </p>

      <div className="overflow-x-auto rounded-xl border border-[#dce6ec] bg-white">
        <table className="w-full border-collapse text-xs sm:text-sm md:text-base">
          <caption className="sr-only">Uang Kuliah Tunggal program studi Universitas Brawijaya</caption>
          <thead>
            <tr>
              <th scope="col" className="bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0">
                Program Studi
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0">
                Fakultas
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0">
                Jenjang
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0">
                Kelompok
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0">
                UKT per Semester
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0">
                Kuota
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3 py-4 text-center text-muted">
                  Program studi tidak ditemukan.
                </td>
              </tr>
            ) : (
              filtered.map((item) => {
                const amount = isRange
                  ? null
                  : Array.isArray(item.kelompok)
                    ? item.kelompok[groupIndex]
                    : null;
                return (
                  <tr
                    key={`${item.jenjang}-${item.fakultas}-${item.prodi}`}
                    className="border-b border-[#e5edf2] last:border-b-0 hover:bg-[#f0f7f9]"
                  >
                    <td className="px-3 py-2.5 sm:px-3.5 sm:py-3">
                      <a
                        href={item.sumber}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:opacity-80"
                      >
                        {item.prodi}
                      </a>
                    </td>
                    <td className="px-3 py-2.5 sm:px-3.5 sm:py-3">{item.fakultas}</td>
                    <td className="px-3 py-2.5 sm:px-3.5 sm:py-3">{item.jenjang}</td>
                    <td className="px-3 py-2.5 sm:px-3.5 sm:py-3">
                      {isRange ? "Kelompok 1–8" : `Kelompok ${groupIndex + 1}`}
                    </td>
                    <td
                      className={`px-3 py-2.5 sm:px-3.5 sm:py-3 font-medium ${
                        !isRange && amount == null ? "text-muted font-normal" : ""
                      }`}
                    >
                      {isRange ? formatRange(item.kelompok) : formatRupiah(amount)}
                    </td>
                    <td className="px-3 py-2.5 sm:px-3.5 sm:py-3 whitespace-nowrap">
                      {quotaQueryFor(item.prodi) ? (
                        <Link
                          href={`/kuota?q=${encodeURIComponent(quotaQueryFor(item.prodi) ?? "")}`}
                          className="text-xs sm:text-sm font-semibold underline hover:opacity-80"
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
