// Cek integritas data statis. Dijalankan lewat `npm test`; gagal = exit code 1.
import assert from "node:assert/strict";
import fs from "node:fs";

const quota = JSON.parse(fs.readFileSync("src/data/ub-quota.json", "utf8"));
const src = fs.readFileSync("src/data/ukt.ts", "utf8");
const ukt = JSON.parse(src.slice(src.indexOf("= [", src.indexOf("export const uktData")) + 2, src.lastIndexOf("]") + 1));

// Metadata sinkronisasi wajib ada (dipakai badge di /kuota)
assert.equal(typeof quota.academicYear, "string");
assert.equal(quota.isRealTime, false);
assert.ok(quota.verificationNote);
assert.ok(quota.lastSyncedAt === null || !Number.isNaN(Date.parse(quota.lastSyncedAt)));

// Kuota: prodi unik, angka bulat >= 0 atau null
const keys = quota.programs.map((p) => `${p.prodi}|${p.fakultas}`);
assert.equal(new Set(keys).size, keys.length, "prodi kuota duplikat");
for (const p of quota.programs) {
  assert.ok(p.prodi && p.fakultas, `prodi/fakultas kosong: ${JSON.stringify(p)}`);
  for (const k of ["snbp", "snbt", "smub"]) {
    assert.ok(p[k] === null || (Number.isInteger(p[k]) && p[k] >= 0), `${p.prodi}.${k} tidak valid`);
  }
}

// UKT: 8 kelompok, nominal naik, tidak duplikat
const uktKeys = ukt.map((u) => `${u.jenjang}|${u.fakultas}|${u.prodi}`);
assert.equal(new Set(uktKeys).size, uktKeys.length, "prodi UKT duplikat");
for (const u of ukt) {
  assert.equal(u.kelompok.length, 8, `${u.prodi} bukan 8 kelompok`);
  u.kelompok.forEach((v, i) => assert.ok(Number.isInteger(v) && (i === 0 || v >= u.kelompok[i - 1]), `${u.prodi} nominal tidak valid`));
}

console.log(`Data OK: ${quota.programs.length} prodi kuota, ${ukt.length} prodi UKT.`);
