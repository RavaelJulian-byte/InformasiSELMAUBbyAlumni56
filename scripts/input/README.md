# Input Manual Daya Tampung SELMA UB

Gunakan folder ini jika halaman SELMA UB memblokir fetch otomatis (`403`).

1. Buka halaman daya tampung di browser (`https://selma.ub.ac.id/jalur-masuk-nasional-prestasi/` atau halaman IUP).
2. Salin isi tabel dari browser lalu simpan ke `scripts/input/selma.txt` (format tab/pipe) atau simpan halaman sebagai `scripts/input/selma.html`.
3. Jalankan:
   ```powershell
   node scripts/sync-ub-quota.mjs
   ```
4. Cek perubahan di `src/data/ub-quota.json`, lalu commit & push ke `main` (GitHub Actions otomatis deploy ke GitHub Pages).
