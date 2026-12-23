"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import quota from "@/data/ub-quota.json";
import { uktQueryFor } from "@/lib/prodi";

type PathFilter = "all" | "snbp" | "snbt" | "smub";
type SortBy = "name" | "desc" | "asc";

const quotaData = quota.programs;
const pathLabels: Record<PathFilter, string> = {
  all: "Semua jalur",
  snbp: "SNBP 2026",
  snbt: "SNBT 2026",
  smub: "SMUB Prestasi/Rapor 2027",
};

const getJenjang = (prodi: string) =>
  prodi.includes("(D3)") ? "D3" : prodi.includes("(D4)") ? "D4" : "S1";


export function QuotaTable() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [faculty, setFaculty] = useState("");
  const [degree, setDegree] = useState("");
  const [path, setPath] = useState<PathFilter>("all");
  const [sortBy, setSortBy] = useState<SortBy>("name");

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
      <div className="mb-3 text-xs sm:text-sm bg-[#e2f1f3] text-[#14536a] rounded-lg px-3 py-2">
        <b>
          {quota.lastSyncedAt
            ? `Disinkronkan: ${new Date(quota.lastSyncedAt).toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "Asia/Jakarta" })}`
            : "Belum pernah disinkronkan otomatis"}
          {` · Tahun akademik ${quota.academicYear} · Bukan data real-time`}
        </b>
        <br />
        {quota.verificationNote}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 my-4 sm:my-5">
        <input
          id="q"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari program studi..."
          aria-label="Cari program studi"
          className="w-full px-3 py-2.5 sm:py-3 border border-[#cbd8e0] rounded-[9px] bg-white text-sm sm:text-base focus:outline-2 focus:outline-ub-blue"
        />
        <select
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
          value={degree}
          onChange={(e) => setDegree(e.target.value)}
          aria-label="Filter jenjang"
          className="w-full px-3 py-2.5 sm:py-3 border border-[#cbd8e0] rounded-[9px] bg-white text-sm sm:text-base focus:outline-2 focus:outline-ub-blue"
        >
          <option value="">Semua Jenjang</option>
          <option value="S1">S1</option>
          <option value="D3">D3</option>
          <option value="D4">D4</option>
        </select>
        <select
          id="path"
          value={path}
          onChange={(e) => setPath(e.target.value as PathFilter)}
          aria-label="Filter jalur"
          className="w-full px-3 py-2.5 sm:py-3 border border-[#cbd8e0] rounded-[9px] bg-white text-sm sm:text-base focus:outline-2 focus:outline-ub-blue"
        >
          <option value="all">Semua jalur</option>
          <option value="snbp">SNBP 2026</option>
          <option value="snbt">SNBT 2026</option>
          <option value="smub">SMUB Prestasi/Rapor 2027</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortBy)}
          aria-label="Urutkan program studi"
          className="w-full px-3 py-2.5 sm:py-3 border border-[#cbd8e0] rounded-[9px] bg-white text-sm sm:text-base focus:outline-2 focus:outline-ub-blue sm:col-span-2 lg:col-span-1"
        >
          <option value="name">Urutkan: A–Z</option>
          <option value="desc">Kuota terbanyak</option>
          <option value="asc">Kuota tersedikit</option>
        </select>
      </div>

      <p id="count" className="text-muted text-sm sm:text-base mb-3">
        {`Menampilkan ${filtered.length} dari ${quotaData.length} program studi.`}
        {path === "all"
          ? " Pilih kolom sesuai jalur yang ingin dibandingkan."
          : ` Fokus: ${pathLabels[path]}.`}
      </p>

      <div className="overflow-x-auto rounded-xl border border-[#dce6ec] bg-white">
        <table className="w-full border-collapse text-xs sm:text-sm md:text-base">
          <caption className="sr-only">Daya tampung program studi Universitas Brawijaya per jalur seleksi</caption>
          <thead>
            <tr>
              <th scope="col" className="bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0">
                Program Studi
              </th>
              <th scope="col" className="bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0">
                Fakultas
              </th>
              {(["snbp", "snbt", "smub"] as const).map((key) => (
                <th
                  scope="col"
                  key={key}
                  className={`bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0 transition-opacity ${
                    path === "all" || path === key ? "opacity-100" : "opacity-35"
                  }`}
                >
                  {key === "snbp" ? "SNBP 2026" : key === "snbt" ? "SNBT 2026" : "SMUB 2027"}
                </th>
              ))}
              <th scope="col" className="bg-navy text-white text-left px-3 py-2.5 sm:px-3.5 sm:py-3 sticky top-0">
                Biaya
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
              filtered.map(({ prodi, fakultas, snbp, snbt, smub }) => (
                <tr
                  key={`${fakultas}-${prodi}`}
                  className="border-b border-[#e5edf2] last:border-b-0 hover:bg-[#f0f7f9]"
                >
                  <td className="px-3 py-2.5 sm:px-3.5 sm:py-3">{prodi}</td>
                  <td className="px-3 py-2.5 sm:px-3.5 sm:py-3">{fakultas}</td>
                  <td className="px-3 py-2.5 sm:px-3.5 sm:py-3">{snbp ?? "—"}</td>
                  <td className="px-3 py-2.5 sm:px-3.5 sm:py-3">{snbt ?? "—"}</td>
                  <td className="px-3 py-2.5 sm:px-3.5 sm:py-3">{smub ?? "—"}</td>
                  <td className="px-3 py-2.5 sm:px-3.5 sm:py-3 whitespace-nowrap">
                    {uktQueryFor(prodi) ? (
                      <Link
                        href={`/ukt?q=${encodeURIComponent(uktQueryFor(prodi) ?? "")}`}
                        className="text-xs sm:text-sm font-semibold underline hover:opacity-80"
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
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
