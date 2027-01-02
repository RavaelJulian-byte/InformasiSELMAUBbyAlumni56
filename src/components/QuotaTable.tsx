"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import quota from "@/data/ub-quota.json";
import { uktQueryFor } from "@/lib/prodi";

const EmptySearchLottie = dynamic(() => import("@/components/EmptySearchLottie"), { ssr: false });

type PathFilter = "all" | "snbp" | "snbt" | "smub";
type SortBy = "desc" | "asc" | "name";
type DegreeFilter = "" | "S1" | "D4" | "D3";

const quotaData = quota.programs;
const pathLabels: Record<PathFilter, string> = {
  all: "Semua jalur",
  snbp: "SNBP 2026",
  snbt: "SNBT 2026",
  smub: "SMUB Prestasi/Rapor 2027",
};

const getJenjang = (prodi: string): "S1" | "D4" | "D3" =>
  prodi.includes("(D3)") ? "D3" : prodi.includes("(D4)") ? "D4" : "S1";

const JENJANG_BADGE: Record<"S1" | "D4" | "D3", string> = {
  S1: "bg-sky-hero text-navy",
  D4: "bg-mint text-navy",
  D3: "bg-gold text-navy",
};

export function QuotaTable() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const [query, setQuery] = useState(urlQuery);
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    setQuery(urlQuery);
  }
  const [faculty, setFaculty] = useState("");
  const [degree, setDegree] = useState<DegreeFilter>("");
  const [path, setPath] = useState<PathFilter>("all");
  const [sortBy, setSortBy] = useState<SortBy>("desc");

  const faculties = useMemo(
    () => Array.from(new Set(quotaData.map((p) => p.fakultas))).sort((a, b) => a.localeCompare(b, "id")),
    []
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("id");
    const metric = (item: (typeof quotaData)[number]) =>
      path === "all"
        ? (item.snbp ?? 0) + (item.snbt ?? 0) + (item.smub ?? 0)
        : (item[path] ?? -1);

    return quotaData
      .filter((item) => {
        const matchesQuery =
          !term ||
          item.prodi.toLocaleLowerCase("id").includes(term) ||
          item.fakultas.toLocaleLowerCase("id").includes(term);
        return (
          matchesQuery &&
          (!faculty || item.fakultas === faculty) &&
          (!degree || getJenjang(item.prodi) === degree)
        );
      })
      .sort((a, b) => {
        if (sortBy === "desc") return metric(b) - metric(a);
        if (sortBy === "asc") return metric(a) - metric(b);
        return a.prodi.localeCompare(b.prodi, "id");
      });
  }, [query, faculty, degree, path, sortBy]);

  return (
    <>
      <div className="mb-4 text-xs sm:text-sm bg-white border-2 border-navy rounded-2xl px-4 py-2.5 shadow-[3px_3px_0_#102a43]">
        <b>
          {quota.lastSyncedAt
            ? `Disinkronkan: ${new Date(quota.lastSyncedAt).toLocaleDateString("id-ID", {
                dateStyle: "long",
                timeZone: "Asia/Jakarta",
              })}`
            : "Belum pernah disinkronkan otomatis"}
          {` · Tahun akademik ${quota.academicYear} · Bukan data real-time`}
        </b>
        <br />
        <span className="text-muted">{quota.verificationNote}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
        <div className="min-w-0">
          <label htmlFor="q" className="block text-xs font-bold mb-1">
            Cari program studi
          </label>
          <input
            id="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik nama prodi"
            className="w-full px-3.5 py-2 border-2 border-navy rounded-full bg-white text-sm"
          />
        </div>
        <div>
          <label htmlFor="filterFakultasKuota" className="block text-xs font-bold mb-1">
            Fakultas
          </label>
          <select
            id="filterFakultasKuota"
            value={faculty}
            onChange={(e) => setFaculty(e.target.value)}
            className="w-full px-3.5 py-2 border-2 border-navy rounded-full bg-white text-sm"
          >
            <option value="">Semua fakultas</option>
            {faculties.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="sortKuota" className="block text-xs font-bold mb-1">
            Urutkan
          </label>
          <select
            id="sortKuota"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            className="w-full px-3.5 py-2 border-2 border-navy rounded-full bg-white text-sm"
          >
            <option value="desc">Kuota terbanyak</option>
            <option value="asc">Kuota tersedikit</option>
            <option value="name">Urutkan: A–Z</option>
          </select>
        </div>
        <div>
          <label htmlFor="path" className="block text-xs font-bold mb-1">
            Fokus jalur
          </label>
          <select
            id="path"
            value={path}
            onChange={(e) => setPath(e.target.value as PathFilter)}
            className="w-full px-3.5 py-2 border-2 border-navy rounded-full bg-white text-sm"
          >
            <option value="all">Semua jalur</option>
            <option value="snbp">SNBP 2026</option>
            <option value="snbt">SNBT 2026</option>
            <option value="smub">SMUB Prestasi/Rapor 2027</option>
          </select>
        </div>
      </div>

      {/* Jenjang Pill Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter jenjang">
          {(
            [
              { value: "", label: "Semua" },
              { value: "S1", label: "S1" },
              { value: "D4", label: "D4" },
              { value: "D3", label: "D3" },
            ] as const
          ).map((btn) => {
            const active = degree === btn.value;
            return (
              <button
                key={btn.label}
                type="button"
                aria-pressed={active}
                onClick={() => setDegree(btn.value)}
                className={`btn-3d px-4 py-1 rounded-full text-xs sm:text-sm font-bold border-2 border-navy cursor-pointer transition-colors ${
                  active ? "bg-navy text-white shadow-[2px_2px_0_#f78c6b]" : "bg-white text-navy shadow-[2px_2px_0_#102a43] hover:bg-gold/30"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
          {(query || faculty || degree || path !== "all" || sortBy !== "desc") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFaculty("");
                setDegree("");
                setPath("all");
                setSortBy("desc");
              }}
              className="btn-3d px-3 py-1 rounded-full text-xs font-bold border-2 border-navy bg-pink-soft text-navy shadow-[2px_2px_0_#102a43] cursor-pointer hover:opacity-90"
            >
              Reset filter
            </button>
          )}
        </div>
        <p id="count" className="text-muted text-xs sm:text-sm m-0" aria-live="polite">
          {`Menampilkan ${filtered.length} dari ${quotaData.length} program studi · Fokus: ${pathLabels[path]}.`}
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border-2 border-navy bg-white shadow-[inset_0_2px_0_rgba(255,255,255,0.8),6px_6px_0_#102a43,0_14px_28px_-6px_rgba(16,42,67,0.16)]">
        <table className="w-full border-collapse text-xs sm:text-sm md:text-base">
          <caption className="sr-only">
            Daya tampung program studi Universitas Brawijaya per jalur seleksi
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
              {(["snbp", "snbt", "smub"] as const).map((key) => (
                <th
                  scope="col"
                  key={key}
                  className={`bg-navy text-white text-left px-3.5 py-3 sticky top-0 transition-opacity ${
                    path === "all" || path === key ? "opacity-100" : "opacity-35"
                  }`}
                >
                  {key === "snbp" ? "SNBP 2026" : key === "snbt" ? "SNBT 2026" : "SMUB 2027"}
                </th>
              ))}
              <th scope="col" className="bg-navy text-white text-left px-3.5 py-3 sticky top-0">
                Biaya
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3.5 py-4">
                  <EmptySearchLottie message="Program studi tidak ditemukan." />
                </td>
              </tr>
            ) : (
              filtered.map(({ prodi, fakultas, snbp, snbt, smub }) => {
                const jenjang = getJenjang(prodi);
                const uktQuery = uktQueryFor(prodi);
                return (
                  <tr
                    key={`${fakultas}-${prodi}`}
                    className="table-row-hover border-b border-navy/15 last:border-b-0 even:bg-[#f4f8fc]"
                  >
                    <td className="px-3.5 py-2.5 font-semibold">
                      {prodi}
                      {prodi === "Seni Rupa Murni" && (
                        <span className="ml-2 inline-block bg-lavender text-navy border border-navy rounded-full px-2 py-0.5 text-[10px] font-bold">
                          Portofolio
                        </span>
                      )}
                    </td>
                    <td className="px-3.5 py-2.5">{fakultas}</td>
                    <td className="px-3.5 py-2.5">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold border border-navy ${JENJANG_BADGE[jenjang]}`}
                      >
                        {jenjang}
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5 tabular-nums">{snbp ?? "—"}</td>
                    <td className="px-3.5 py-2.5 tabular-nums">{snbt ?? "—"}</td>
                    <td className="px-3.5 py-2.5 tabular-nums">{smub ?? "—"}</td>
                    <td className="px-3.5 py-2.5 whitespace-nowrap">
                      {uktQuery ? (
                        <Link
                          href={`/ukt?q=${encodeURIComponent(uktQuery)}`}
                          className="text-xs sm:text-sm font-bold underline hover:opacity-80"
                        >
                          Cek UKT
                        </Link>
                      ) : (
                        <span className="text-muted text-xs sm:text-sm" title="Data UKT prodi ini belum tersedia">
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
