// Build-time sync daya tampung UB tanpa AI (dijalankan di GitHub Actions, bukan di browser).
// Guardrail: angka & nama prodi harus muncul di teks sumber; jika gagal/kosong, data lama dipertahankan.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const OUTPUT = "src/data/ub-quota.json";
const INPUT_DIR = "scripts/input";
const SOURCES = [
  "https://selma.ub.ac.id/",
  "https://selma.ub.ac.id/jalur-masuk-nasional-prestasi/",
  "https://selma.ub.ac.id/daya-tampung-iup/",
];
const MAX_CHARS = 100_000;
const MIN_KEEP_RATIO = 0.8; // shortcut: ambang tetap, longgarkan bila SELMA menambah/mengurangi banyak prodi

const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");

function stripTags(html) {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function htmlToText(html) {
  return html
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/t[dh]>/gi, " | ")
    .replace(/<\/(tr|p|div|li|h\d)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*/g, "\n")
    .trim()
    .slice(0, MAX_CHARS);
}

function parseIntCell(cell) {
  const cleaned = cell.replace(/[.,\s]/g, "");
  return /^\d+$/.test(cleaned) ? Number.parseInt(cleaned, 10) : null;
}

// Ekstrak baris prodi secara deterministik dari tabel HTML maupun teks tab/pipe (scripts/input).
export function extractPrograms(rawText, previous = []) {
  const prevByKey = new Map(previous.map((p) => [norm(p.prodi), p]));
  const rows = [];

  for (const tr of rawText.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...tr[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) =>
      stripTags(m[1])
    );
    if (cells.length >= 2) rows.push(cells);
  }

  for (const line of rawText.split(/\r?\n/)) {
    const sep = line.includes("\t") ? "\t" : line.includes("|") ? "|" : null;
    if (!sep) continue;
    const cells = line.split(sep).map((c) => c.trim()).filter(Boolean);
    if (cells.length >= 2) rows.push(cells);
  }

  const candidates = [];
  for (const cells of rows) {
    const prodiIdx = cells.findIndex((c) => c && parseIntCell(c) === null && prevByKey.has(norm(c)));
    const fallbackIdx = cells.findIndex((c) => c && parseIntCell(c) === null && c.length > 5);
    const idx = prodiIdx !== -1 ? prodiIdx : fallbackIdx;
    if (idx === -1) continue;

    const prodi = cells[idx];
    const afterProdi = cells.slice(idx + 1);
    const fakultas =
      cells.find((c, i) => i !== idx && c && parseIntCell(c) === null && c.length <= 12) ?? "";
    const nums = afterProdi.map(parseIntCell).filter((n) => n !== null);
    if (!nums.length) continue;

    // Jika ada 4 angka setelah prodi dan angka pertama >= jumlah 2 berikutnya, anggap kolom pertama = total
    const q = nums.length >= 4 && nums[0] >= nums[1] + nums[2] ? nums.slice(1, 4) : nums;
    candidates.push({
      prodi,
      fakultas,
      snbp: q[0] ?? null,
      snbt: q[1] ?? null,
      smub: q[2] ?? null,
    });
  }
  return candidates;
}

// Buang baris yang tidak terverifikasi di teks sumber; angka tak terverifikasi jadi null.
export function validate(candidates, sourceText, previous) {
  const haystack = norm(sourceText);
  const numbers = new Set(sourceText.match(/\d+/g) ?? []);
  const prevByKey = new Map(previous.map((p) => [norm(p.prodi), p]));
  const out = [];
  for (const c of Array.isArray(candidates) ? candidates : []) {
    if (!c || typeof c.prodi !== "string" || !haystack.includes(norm(c.prodi))) continue;
    const old = prevByKey.get(norm(c.prodi));
    const pick = (k) => {
      const v = c[k];
      if (Number.isInteger(v) && v >= 0 && numbers.has(String(v))) return v;
      return old?.[k] ?? null;
    };
    out.push({
      prodi: c.prodi.trim(),
      fakultas: (typeof c.fakultas === "string" && c.fakultas.trim()) || old?.fakultas || "",
      snbp: pick("snbp"),
      snbt: pick("snbt"),
      smub: pick("smub"),
    });
  }
  return out;
}

export function hasQuotaSignal(text) {
  return /\d{2,}/.test(text) && /(snbp|snbt|smub|program studi|prodi|daya tampung)/i.test(text);
}

async function fetchRaw(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(40_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return await res.text();
}

function readLocalInputs() {
  if (!fs.existsSync(INPUT_DIR)) return [];
  return fs
    .readdirSync(INPUT_DIR)
    .filter((f) => /\.(txt|html?)$/i.test(f))
    .map((f) => fs.readFileSync(path.join(INPUT_DIR, f), "utf8").slice(0, MAX_CHARS));
}

async function main() {
  const previous = JSON.parse(fs.readFileSync(OUTPUT, "utf8"));
  const keep = (why) => {
    console.warn(`Data lama dipertahankan: ${why}`);
    process.exit(0);
  };

  const localRaws = readLocalInputs();
  const rawDocs = localRaws.length
    ? localRaws
    : (await Promise.allSettled(SOURCES.map(fetchRaw)))
        .map((r, i) => (r.status === "fulfilled" ? r.value : (console.warn(SOURCES[i], r.reason.message), "")))
        .filter(Boolean);
  if (!rawDocs.length) keep("semua sumber gagal diakses");

  const rawJoined = rawDocs.join("\n\n");
  const sourceText = rawDocs.map(htmlToText).join("\n\n");
  if (!hasQuotaSignal(sourceText)) keep("teks sumber tidak memuat tabel daya tampung");

  const candidates = extractPrograms(rawJoined, previous.programs);
  const programs = validate(candidates, sourceText, previous.programs);
  const minimum = Math.ceil(previous.programs.length * MIN_KEEP_RATIO);
  if (programs.length < minimum) keep(`hanya ${programs.length} prodi terverifikasi (minimal ${minimum})`);

  const yearMatch = sourceText.match(/20\d{2}\/20\d{2}/);
  const next = {
    academicYear: yearMatch?.[0] ?? previous.academicYear,
    lastSyncedAt: new Date().toISOString(),
    isRealTime: false,
    verificationNote:
      "Disinkronkan otomatis dari SELMA UB (parser deterministik tanpa AI); angka hanya diterima bila tertulis di halaman sumber. Verifikasi ulang ke SNPMB/SELMA UB sebelum mengambil keputusan.",
    programs,
  };
  fs.writeFileSync(OUTPUT, JSON.stringify(next, null, 2) + "\n");
  console.log(`Berhasil: ${programs.length} prodi ditulis ke ${OUTPUT}`);
}

function selfTest() {
  const html = `<table><tr><th>Prodi</th><th>SNBP</th><th>SNBT</th><th>SMUB</th></tr>
    <tr><td>Teknik Informatika</td><td>FILKOM</td><td>56</td><td>84</td><td>140</td></tr>
    <tr><td>Ilmu Hukum</td><td>700</td><td>140</td><td>210</td><td>332</td></tr></table>`;
  const tsv = `No\tProgram Studi\tSNBP\tSNBT\tSMUB\n1\tIlmu Hukum\t140\t210\t332`;
  const prev = [{ prodi: "Ilmu Hukum", fakultas: "FH", snbp: 1, snbt: 2, smub: 332 }];
  const out = validate(extractPrograms(html, prev), htmlToText(html), prev);
  const outTsv = validate(extractPrograms(tsv, prev), tsv, prev);
  assert.equal(out.length, 2);
  assert.deepEqual(out[0], { prodi: "Teknik Informatika", fakultas: "FILKOM", snbp: 56, snbt: 84, smub: 140 });
  assert.deepEqual(out[1], { prodi: "Ilmu Hukum", fakultas: "FH", snbp: 140, snbt: 210, smub: 332 });
  assert.deepEqual(outTsv[0], { prodi: "Ilmu Hukum", fakultas: "FH", snbp: 140, snbt: 210, smub: 332 });
  assert.equal(hasQuotaSignal("Beranda tanpa tabel"), false);
  assert.equal(hasQuotaSignal("Program Studi SNBP 140"), true);
  console.log("Self-test passed.");
}

const isEntry = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;
if (isEntry) {
  if (process.argv.includes("--self-test")) selfTest();
  else main();
}
