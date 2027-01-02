// Comprehensive static & functional QA test suite for Panduan Masuk UB.
// Run with: node scripts/qa-suite.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = "out";
assert.ok(fs.existsSync(OUT_DIR), "Folder out/ tidak ditemukan. Jalankan `npm run build` terlebih dahulu.");

let passed = 0;
let failed = 0;
const findings = [];

function test(name, fn) {
  try {
    fn();
    passed++;
  } catch (err) {
    failed++;
    findings.push(`FAIL [${name}]: ${err.message}`);
  }
}

// 1. Route & HTML completeness tests
const EXPECTED_ROUTES = [
  "",
  "timeline",
  "kuota",
  "ukt",
  "alumni",
  "snbp",
  "snbt",
  "mandiri",
  "mandiri-prestasi",
  "mandiri-rapor",
  "mandiri-utbk",
  "mandiri-smpd",
  "mandiri-iup",
  "mandiri-vokasi",
];

function htmlPathFor(route) {
  if (!route) return path.join(OUT_DIR, "index.html");
  const asDir = path.join(OUT_DIR, route, "index.html");
  if (fs.existsSync(asDir)) return asDir;
  return path.join(OUT_DIR, `${route}.html`);
}

for (const route of EXPECTED_ROUTES) {
  const file = htmlPathFor(route);
  test(`Route /${route} exists`, () => {
    assert.ok(fs.existsSync(file), `Missing HTML for /${route}`);
  });

  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, "utf8");

  test(`Route /${route} has metadata, landmarks, and sempurna assets`, () => {
    assert.match(html, /<title>[^<]+<\/title>/, "Missing <title>");
    assert.match(html, /<meta[^>]+name="description"/, "Missing meta description");
    assert.match(html, /<header[\s>]/, "Missing <header>");
    assert.match(html, /aria-label="Navigasi utama"/, "Missing desktop nav");
    assert.match(html, /aria-label="Navigasi bawah mobile"/, "Missing mobile nav");
    assert.match(html, /id="main"/, "Missing #main");
    assert.match(html, /<footer[\s>]/, "Missing <footer>");
    assert.match(html, /sempurna\.css/, "Missing sempurna.css");
    assert.match(html, /sempurna\.js/, "Missing sempurna.js");
    const visibleText = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "");
    assert.doesNotMatch(visibleText, /\bundefined\b|\[object Object\]|\bNaN\b/, "Found undefined/NaN/[object Object] in visible HTML");
  });

  test(`Route /${route} external links have noopener noreferrer`, () => {
    const anchors = [...html.matchAll(/<a\s+([^>]*href="(https?:\/\/[^"]+)"[^>]*)>/g)];
    for (const m of anchors) {
      const attrs = m[1];
      const url = m[2];
      assert.match(attrs, /target="_blank"/, `External link ${url} missing target="_blank"`);
      assert.match(attrs, /rel="[^"]*noopener[^"]*"/, `External link ${url} missing rel=noopener`);
    }
  });

  test(`Route /${route} internal links resolve in out/`, () => {
    const anchors = [...html.matchAll(/<a\s+[^>]*href="(\/[^"#?]*)/g)];
    for (const m of anchors) {
      const href = m[1].replace(/\/$/, "");
      if (!href) continue;
      const candidateDir = path.join(OUT_DIR, href.slice(1), "index.html");
      const candidateFile = path.join(OUT_DIR, `${href.slice(1)}.html`);
      const candidateAsset = path.join(OUT_DIR, href.slice(1));
      assert.ok(
        fs.existsSync(candidateDir) || fs.existsSync(candidateFile) || fs.existsSync(candidateAsset),
        `Broken internal link ${href} on /${route}`
      );
    }
  });
}

test("404.html exists in out/", () => {
  assert.ok(fs.existsSync(path.join(OUT_DIR, "404.html")), "Missing 404.html");
});

// 2. Alumni data & photo assets
const alumni = JSON.parse(fs.readFileSync("src/data/alumni.json", "utf8"));
test("Alumni count & uniqueness (20 alumni)", () => {
  assert.equal(alumni.length, 20, `Expected 20 alumni, got ${alumni.length}`);
  const ids = new Set(alumni.map((a) => a.id));
  assert.equal(ids.size, alumni.length, "Duplicate alumni id");
});

for (const a of alumni) {
  test(`Alumni #${a.id} (${a.nama}) fields, photo, and phone privacy`, () => {
    assert.ok(a.nama && a.jurusan && a.fakultas, "Missing nama/jurusan/fakultas");
    assert.ok(!a.whatsapp, `Phone number must be hidden for privacy: ${a.whatsapp}`);
    assert.ok(a.foto, "Missing foto path");
    const pubPhoto = path.join("public", a.foto.replace(/^\//, ""));
    const outPhoto = path.join(OUT_DIR, a.foto.replace(/^\//, ""));
    assert.ok(fs.existsSync(pubPhoto), `Missing ${pubPhoto}`);
    assert.ok(fs.existsSync(outPhoto), `Missing ${outPhoto}`);
    assert.ok(fs.statSync(pubPhoto).size > 10_000, `Photo too small: ${pubPhoto}`);
  });
}

test("No alumni phone numbers appear in built /alumni HTML", () => {
  const alumniHtml = fs.readFileSync(htmlPathFor("alumni"), "utf8");
  assert.doesNotMatch(alumniHtml, /wa\.me\/\d{8,}/, "Found wa.me phone link in built /alumni HTML");
});

// 3. Video assets & sempurna.js route regex
const sempurnaJs = fs.readFileSync("public/sempurna.js", "utf8");
const videoNames = ["timeline", "kuota", "ukt", "alumni", "snbp", "snbt", "mandiri", "tiga-jalur"];
test("sempurna.js video assets & route matching", () => {
  for (const name of videoNames) {
    assert.ok(fs.existsSync(`public/video/${name}.mp4`), `Missing public/video/${name}.mp4`);
    assert.ok(fs.existsSync(`public/video/${name}.jpg`), `Missing public/video/${name}.jpg`);
    assert.ok(fs.existsSync(`out/video/${name}.mp4`), `Missing out/video/${name}.mp4`);
  }
  const regexMatch = sempurnaJs.match(/location\.pathname\.match\((.+?)\);/);
  assert.ok(regexMatch, "Could not find video pathname regex in sempurna.js");
  const re = eval(regexMatch[1]); // safe local static regex literal
  for (const r of ["timeline", "kuota", "ukt", "alumni", "snbp", "snbt", "mandiri", "mandiri-prestasi", "mandiri-utbk"]) {
    assert.ok(re.test(`/${r}/`), `Regex failed to match /${r}/`);
    assert.ok(re.test(`/InformasiSELMAUBbyAlumni56/${r}/`), `Regex failed to match GitHub Pages /${r}/`);
  }
});

// 4. Countdown milestone logic tests
function toUtcDay(iso) {
  const [y, mo, d] = iso.split("-").map(Number);
  return Date.UTC(y, mo - 1, d);
}
const MILESTONES = [
  { date: "2027-01-04", endDate: "2027-02-01", title: "Pengisian PDSS dibuka" },
  { date: "2027-02-02", endDate: "2027-02-16", title: "Pendaftaran SNBP dibuka" },
  { date: "2027-03-29", endDate: "2027-04-05", title: "Pendaftaran UTBK-SNBT dibuka" },
  { date: "2027-04-20", endDate: "2027-04-29", title: "Pelaksanaan UTBK" },
  { date: "2027-06-01", endDate: "2027-06-01", title: "Pengumuman UTBK-SNBT" },
];
function getCountdownState(now) {
  const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  for (const m of MILESTONES) {
    const startUtc = toUtcDay(m.date);
    const endUtc = toUtcDay(m.endDate);
    if (todayUtc < startUtc) return { ...m, days: Math.ceil((startUtc - todayUtc) / 86_400_000), isLive: false };
    if (todayUtc <= endUtc) return { ...m, days: 0, isLive: true };
  }
  return { ...MILESTONES[MILESTONES.length - 1], days: 0, isLive: true };
}

test("Countdown: 2026-12-31 -> 4 days before PDSS", () => {
  const s = getCountdownState(new Date(2026, 11, 31));
  assert.equal(s.title, "Pengisian PDSS dibuka");
  assert.equal(s.days, 4);
  assert.equal(s.isLive, false);
});
test("Countdown: 2027-01-04 -> PDSS live (Waktumu tampil!)", () => {
  const s = getCountdownState(new Date(2027, 0, 4));
  assert.equal(s.title, "Pengisian PDSS dibuka");
  assert.equal(s.isLive, true);
});
test("Countdown: 2027-02-20 -> 37 days before UTBK-SNBT", () => {
  const s = getCountdownState(new Date(2027, 1, 20));
  assert.equal(s.title, "Pendaftaran UTBK-SNBT dibuka");
  assert.equal(s.days, 37);
  assert.equal(s.isLive, false);
});
test("Countdown: 2027-06-15 -> Post-final milestone stays live", () => {
  const s = getCountdownState(new Date(2027, 5, 15));
  assert.equal(s.title, "Pengumuman UTBK-SNBT");
  assert.equal(s.isLive, true);
});

// 5. Cross-link coverage between Quota & UKT
const quota = JSON.parse(fs.readFileSync("src/data/ub-quota.json", "utf8"));
const uktSrc = fs.readFileSync("src/data/ukt.ts", "utf8");
const ukt = JSON.parse(uktSrc.slice(uktSrc.indexOf("= [", uktSrc.indexOf("export const uktData")) + 2, uktSrc.lastIndexOf("]") + 1));

test("Cross-link: every Quota <-> UKT query matches at least 1 row in target table", () => {
  const ALIASES = {
    teknikindustripertanian: "teknologiindustripertanian",
    teknikbioproses: "teknologibioproses",
    pendidikandoktergigi: "kedokterangigi",
  };
  const clean = (n) => n.replace(/\s*\([^)]*\)/g, "").trim();
  const keyOf = (n) => {
    const k = clean(n).toLowerCase().replace(/[^a-z0-9]/g, "");
    return ALIASES[k] ?? k;
  };
  const uktMap = new Map();
  for (const u of ukt) if (!uktMap.has(keyOf(u.prodi))) uktMap.set(keyOf(u.prodi), clean(u.prodi));
  const quotaMap = new Map();
  for (const p of quota.programs) if (!quotaMap.has(keyOf(p.prodi))) quotaMap.set(keyOf(p.prodi), clean(p.prodi));

  let quotaMatched = 0;
  for (const p of quota.programs) {
    const q = uktMap.get(keyOf(p.prodi));
    if (!q) continue;
    quotaMatched++;
    const hits = ukt.filter((u) => `${u.prodi} ${u.fakultas} ${u.jenjang}`.toLowerCase().includes(q.toLowerCase()));
    assert.ok(hits.length > 0, `uktQueryFor("${p.prodi}") -> "${q}" matched 0 UKT rows`);
  }
  let uktMatched = 0;
  for (const u of ukt) {
    const q = quotaMap.get(keyOf(u.prodi));
    if (!q) continue;
    uktMatched++;
    const hits = quota.programs.filter((p) => `${p.prodi} ${p.fakultas}`.toLowerCase().includes(q.toLowerCase()));
    assert.ok(hits.length > 0, `quotaQueryFor("${u.prodi}") -> "${q}" matched 0 Quota rows`);
  }
  assert.ok(quotaMatched >= 70 && uktMatched >= 70, `Unexpected low cross-link coverage: ${quotaMatched}, ${uktMatched}`);
});

// 6. Contextual video selector & CSS integrity checks
test("Contextual video selectors match rendered pages", () => {
  const homeHtml = fs.readFileSync(htmlPathFor(""), "utf8");
  assert.match(homeHtml, /Pilih Jalur Masukmu/i, "Home missing 'Pilih Jalur Masukmu' heading for tiga-jalur video");
  assert.match(sempurnaJs, /Pilih Jalur Masuk/, "sempurna.js missing 'Pilih Jalur Masuk' selector");
  assert.doesNotMatch(sempurnaJs, /dari-ngawi/, "sempurna.js should not inject dari-ngawi video on /alumni");
});

test("sempurna.css has balanced braces and consolidated tombol-jeda mobile rule", () => {
  const css = fs.readFileSync("public/sempurna.css", "utf8");
  const opens = (css.match(/\{/g) || []).length;
  const closes = (css.match(/\}/g) || []).length;
  assert.equal(opens, closes, `Unbalanced CSS braces: ${opens} { vs ${closes} }`);
  const jedaMobileMatches = css.match(/\.tombol-jeda\{[^}]*bottom:70px/g) || [];
  assert.equal(jedaMobileMatches.length, 1, `Expected 1 consolidated mobile .tombol-jeda rule, found ${jedaMobileMatches.length}`);
});

test("Cache-Control headers & content-hash cache busting are configured", () => {
  assert.ok(fs.existsSync("public/_headers"), "Missing public/_headers");
  assert.ok(fs.existsSync(path.join(OUT_DIR, "_headers")), "Missing out/_headers");
  const headers = fs.readFileSync("public/_headers", "utf8");
  assert.match(headers, /Cache-Control:\s*public,\s*max-age=31536000,\s*immutable/);
  const homeHtml = fs.readFileSync(htmlPathFor(""), "utf8");
  assert.match(homeHtml, /sempurna\.css\?v=[a-f0-9]{8}/, "Missing cache-busted sempurna.css?v=...");
  assert.match(homeHtml, /sempurna\.js\?v=[a-f0-9]{8}/, "Missing cache-busted sempurna.js?v=...");
});

// 7. Header navigation links all resolve
test("Header desktop & mobile nav hrefs all exist in EXPECTED_ROUTES", () => {
  const headerTsx = fs.readFileSync("src/components/Header.tsx", "utf8");
  const hrefs = [...headerTsx.matchAll(/href:\s*"([^"]+)"/g)].map((m) => m[1].replace(/^\//, ""));
  assert.ok(hrefs.length >= 6, "Expected at least 6 nav links in Header.tsx");
  for (const h of hrefs) {
    assert.ok(EXPECTED_ROUTES.includes(h), `Header nav href /${h} missing from EXPECTED_ROUTES`);
  }
});

// 8. Quota & UKT data sanity checks
test("Quota & UKT dataset sanity (90 quota, 85 UKT, valid values)", () => {
  assert.equal(quota.programs.length, 90, `Expected 90 quota programs, got ${quota.programs.length}`);
  assert.equal(ukt.length, 85, `Expected 85 UKT programs, got ${ukt.length}`);
  for (const p of quota.programs) {
    assert.ok(p.prodi.trim().length > 2 && p.fakultas.trim().length >= 2);
  }
  for (const u of ukt) {
    assert.ok(["S1", "D3", "D4"].includes(u.jenjang), `Unexpected jenjang: ${u.jenjang}`);
    assert.match(u.sumber, /^https:\/\/selma\.ub\.ac\.id\//, `Invalid UKT source URL: ${u.sumber}`);
  }
});

console.log(`QA Suite: ${passed} passed, ${failed} failed.`);
if (findings.length) {
  console.error(findings.join("\n"));
  process.exit(1);
}
