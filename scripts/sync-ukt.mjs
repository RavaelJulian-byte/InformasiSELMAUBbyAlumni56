import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = "https://selma.ub.ac.id/ukt/";
const OUTPUT_FILE = path.resolve("src/data/ukt.ts");
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (compatible; PanduanMasukUB/2.0)",
};

function decodeEntities(text) {
  return text
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function normalize(text) {
  return stripTags(text).toLowerCase().replace(/[^a-z0-9]/g, "");
}

function moneyValue(text) {
  const cleaned = stripTags(text);
  if (!/\d/.test(cleaned)) return null;
  const digits = cleaned.replace(/[^0-9]/g, "");
  return digits ? Number.parseInt(digits, 10) : null;
}

function detectDegree(text) {
  const upper = text.toUpperCase();
  if (/\bD\s*III\b|\bD3\b/.test(upper)) return "D3";
  if (/\bD\s*IV\b|\bD4\b/.test(upper)) return "D4";
  if (/\bS1\b/.test(upper)) return "S1";
  return null;
}

function getFaculty(title) {
  const match = title.match(/(Fakultas\s+.+)$/i);
  return match ? stripTags(match[1]) : "Tidak tercantum";
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: HEADERS,
    signal: AbortSignal.timeout(40_000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} saat mengakses ${url}`);
  }
  return res.text();
}

function getProgramLinks(html) {
  const links = new Map();
  const trRegex = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
  const anchorRegex = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;

  // Scan rows first so degree can be inferred from the row text
  let trMatch;
  while ((trMatch = trRegex.exec(html)) !== null) {
    const rowHtml = trMatch[1];
    const rowText = stripTags(rowHtml);
    let aMatch;
    anchorRegex.lastIndex = 0;
    while ((aMatch = anchorRegex.exec(rowHtml)) !== null) {
      const url = new URL(aMatch[1], BASE_URL).href;
      if (!url.includes("uang-kuliah-tunggal-ukt")) continue;
      const name = stripTags(aMatch[2]);
      if (!name) continue;
      const degree = detectDegree(rowText) ?? "S1";
      links.set(url, { name, jenjang: degree });
    }
  }

  // Fallback for any links outside <tr>
  anchorRegex.lastIndex = 0;
  let aMatch;
  while ((aMatch = anchorRegex.exec(html)) !== null) {
    const url = new URL(aMatch[1], BASE_URL).href;
    if (!url.includes("uang-kuliah-tunggal-ukt") || links.has(url)) continue;
    const name = stripTags(aMatch[2]);
    if (!name) continue;
    const degree = detectDegree(name) ?? "S1";
    links.set(url, { name, jenjang: degree });
  }

  return links;
}

function extractProgramRows(html, linkInfo, url) {
  const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const title = h1Match ? stripTags(h1Match[1]) : linkInfo.name;
  const faculty = getFaculty(title);
  const degree = linkInfo.jenjang;

  const results = [];
  const tableRegex = /<table\b[^>]*>([\s\S]*?)<\/table>/gi;
  const trRegex = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
  const cellRegex = /<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi;

  let tableMatch;
  while ((tableMatch = tableRegex.exec(html)) !== null) {
    const rows = [];
    let trMatch;
    trRegex.lastIndex = 0;
    while ((trMatch = trRegex.exec(tableMatch[1])) !== null) {
      const cells = [];
      let cellMatch;
      cellRegex.lastIndex = 0;
      while ((cellMatch = cellRegex.exec(trMatch[1])) !== null) {
        cells.push(stripTags(cellMatch[1]));
      }
      if (cells.length > 0) rows.push(cells);
    }

    const headerIndex = rows.findIndex((cells) =>
      cells.join(" ").toUpperCase().includes("KELOMPOK")
    );
    if (headerIndex === -1) continue;

    for (const cells of rows.slice(headerIndex + 1)) {
      if (cells.length < 8) continue;

      const numericCells = [];
      cells.forEach((cell, idx) => {
        const amount = moneyValue(cell);
        if (amount !== null) numericCells.push({ idx, amount });
      });

      if (numericCells.length < 8) continue;

      const lastEight = numericCells.slice(-8);
      const amounts = lastEight.map((item) => item.amount);
      const firstAmountIdx = lastEight[0].idx;

      const nameCandidates = cells
        .slice(0, firstAmountIdx)
        .filter((cell) => cell && moneyValue(cell) === null);

      const prodi =
        nameCandidates.length > 0
          ? nameCandidates[nameCandidates.length - 1]
          : linkInfo.name;

      results.push({
        jenjang: degree,
        fakultas: faculty,
        prodi,
        kelompok: amounts,
        status: "OK",
        sumber: url,
      });
    }
  }

  return results;
}

async function main() {
  console.log("Mengakses halaman utama SELMA UB...");
  const mainHtml = await fetchHtml(BASE_URL);
  const links = getProgramLinks(mainHtml);
  console.log("Jumlah halaman detail ditemukan:", links.size);

  if (links.size === 0) {
    throw new Error("Tidak ada tautan detail UKT ditemukan.");
  }

  const collected = [];
  let index = 0;

  for (const [url, info] of links.entries()) {
    index += 1;
    try {
      console.log(`[${index}/${links.size}] Membaca: ${info.name}`);
      const detailHtml = await fetchHtml(url);
      const programs = extractProgramRows(detailHtml, info, url);
      if (programs.length === 0) {
        throw new Error("Tabel UKT delapan kelompok tidak ditemukan.");
      }
      collected.push(...programs);
      console.log(`  BERHASIL: ${programs.length} program studi`);
    } catch (error) {
      console.warn(`  GAGAL (${info.name}):`, error.message);
    }
  }

  const unique = new Map();
  for (const item of collected) {
    const key = `${normalize(item.prodi)}|${normalize(item.fakultas)}|${item.jenjang}`;
    unique.set(key, item);
  }

  const hasil = Array.from(unique.values()).sort((a, b) => {
    const facCmp = a.fakultas.toLowerCase().localeCompare(b.fakultas.toLowerCase(), "id");
    if (facCmp !== 0) return facCmp;
    return a.prodi.toLowerCase().localeCompare(b.prodi.toLowerCase(), "id");
  });

  const minimum = Math.max(1, Math.ceil(links.size * 0.8));
  console.log(`Prodi berhasil: ${hasil.length} (minimal: ${minimum})`);

  if (hasil.length < minimum) {
    throw new Error(
      `Hanya ${hasil.length} prodi berhasil dibaca (minimal ${minimum}). Dataset lama dipertahankan.`
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const metadata = {
    source: BASE_URL,
    year: "Mahasiswa Baru 2026",
    updatedAt: today,
    method: "Build-time sync otomatis dari halaman detail SELMA UB",
  };

  const output = `export interface UktMetaData {
  source: string;
  year: string;
  updatedAt: string;
  method: string;
}

export interface UktItem {
  jenjang: string;
  fakultas: string;
  prodi: string;
  kelompok: (number | null)[];
  status: string;
  sumber: string;
}

export const uktMetaData: UktMetaData = ${JSON.stringify(metadata, null, 2)};

export const uktData: UktItem[] = ${JSON.stringify(hasil, null, 2)};
`;

  fs.writeFileSync(OUTPUT_FILE, output, "utf8");
  console.log(`Dataset UKT berhasil diperbarui ke ${OUTPUT_FILE}.`);
}

function runSelfTest() {
  const sampleMain = `<table><tr><td>D3</td><td><a href="https://selma.ub.ac.id/uang-kuliah-tunggal-ukt-vokasi/">Vokasi</a></td></tr></table>`;
  const links = getProgramLinks(sampleMain);
  assert.equal(links.size, 1);
  assert.equal(links.get("https://selma.ub.ac.id/uang-kuliah-tunggal-ukt-vokasi/")?.jenjang, "D3");

  const sampleDetail = `<h1>UKT Fakultas Hukum</h1><table><tr><th>Prodi</th><th>Kelompok I</th></tr><tr><td>Ilmu Hukum</td><td>Rp 500.000</td><td>1.000.000</td><td>2.850.000</td><td>3.700.000</td><td>5.000.000</td><td>6.100.000</td><td>7.000.000</td><td>7.800.000</td></tr></table>`;
  const rows = extractProgramRows(sampleDetail, { name: "FH", jenjang: "S1" }, "https://selma.ub.ac.id/uang-kuliah-tunggal-ukt-fh/");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].prodi, "Ilmu Hukum");
  assert.equal(rows[0].fakultas, "Fakultas Hukum");
  assert.deepEqual(rows[0].kelompok, [500000, 1000000, 2850000, 3700000, 5000000, 6100000, 7000000, 7800000]);
  console.log("Self-test passed.");
}

if (process.argv.includes("--self-test")) {
  runSelfTest();
} else {
  main().catch((err) => {
    console.error("Sinkronisasi UKT gagal:", err.message);
    process.exit(1);
  });
}
