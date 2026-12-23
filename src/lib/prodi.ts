import quota from "@/data/ub-quota.json";
import { uktData } from "@/data/ukt";

// Nama prodi di SELMA (kuota vs UKT) tidak selalu sama; alias ini menyamakan 3 kasus yang diketahui.
const ALIASES: Record<string, string> = {
  teknikindustripertanian: "teknologiindustripertanian",
  teknikbioproses: "teknologibioproses",
  pendidikandoktergigi: "kedokterangigi",
};

const clean = (name: string) => name.replace(/\s*\([^)]*\)/g, "").trim();
const keyOf = (name: string) => {
  const k = clean(name).toLowerCase().replace(/[^a-z0-9]/g, "");
  return ALIASES[k] ?? k;
};

const index = (names: string[]) => {
  const map = new Map<string, string>();
  for (const n of names) if (!map.has(keyOf(n))) map.set(keyOf(n), clean(n));
  return map;
};

const uktNames = index(uktData.map((u) => u.prodi));
const quotaNames = index(quota.programs.map((p) => p.prodi));

/** Kata kunci pencarian di /ukt untuk prodi kuota ini, atau undefined bila UKT-nya belum ada. */
export const uktQueryFor = (quotaProdi: string) => uktNames.get(keyOf(quotaProdi));
/** Kata kunci pencarian di /kuota untuk prodi UKT ini, atau undefined bila kuotanya belum ada. */
export const quotaQueryFor = (uktProdi: string) => quotaNames.get(keyOf(uktProdi));
