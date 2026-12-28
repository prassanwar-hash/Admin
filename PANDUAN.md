# Belajar SSW

Halaman statis dengan login Google (Firebase Authentication) dan data per orang (Firestore).

## Memasang Firebase
1. Buka https://console.firebase.google.com, buat project. Tetap di paket Spark, tanpa kartu kredit.
2. Authentication > Sign-in method > aktifkan Google.
3. Authentication > Settings > Authorized domains > tambahkan `prassanwar-hash.github.io`.
4. Firestore Database > Create database > lokasi `asia-northeast1` (Tokyo) > production mode.
5. Firestore > Rules > ganti semua isinya dengan isi `firestore.rules` > Publish.
6. Project settings > Your apps > Web > salin `firebaseConfig` ke `konfig.js`.

Nama menu di Firebase bisa sedikit berbeda.

## Memasang web
Di GitHub: Settings > Pages > Deploy from a branch > `main` dan `/ (root)`.

## Berkas
- `sumber/materi/*.txt` materi tambahan (Indonesia ¦ Inggris). Setelah diubah, jalankan `node sumber/bangun-materi.js` lalu `node sumber/bangun-bahasa.js`. `materi.js` dibuat otomatis.
- `data.js` materi dasar, `saya.js` peta jalan dan penyimpanan, `index.html` tampilan, `gaya.css` gaya, `gambar.js` ilustrasi.
- `firebase.js` dibangun dari `sumber/firebase.js`:

```bash
npm install firebase@13.5.1 esbuild && npx esbuild sumber/firebase.js --bundle --minify --format=iife --target=es2020 --define:EMU=false --outfile=firebase.js
```

## Bahasa
- Pengunjung baru selalu melihat bahasa Inggris, lalu bisa memilih bahasa lain. Teks asli di kode memakai bahasa Indonesia. `bahasa.js` memilih bahasa, `bahasa/<kode>.json` berisi terjemahan yang dibaca web.
- Untuk memperbaiki terjemahan, ubah `sumber/bahasa/<kode>.txt` (satu baris satu kalimat, `nomor|terjemahan`, nomor sesuai urutan di `kunci.json` mulai dari 0), lalu jalankan:

```bash
node sumber/bangun-bahasa.js
```

- Kalau teks Indonesia diubah, ubah juga kalimat yang sama di `sumber/bahasa/kunci.json`. Kalimat yang belum diterjemahkan tampil dalam bahasa Indonesia.
- Terjemahan belum diperiksa penutur asli.
- Setelah `firestore.rules` berubah, tempel ulang isinya di Firebase dan klik Publish.

Jangan pernah menaruh data pribadi, kunci service account, atau kata sandi di repositori ini.
