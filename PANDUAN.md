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
- `sumber/bank/<bidang>.txt` bank soal 4 pilihan, contoh kejadian, dan bab tambahan. Formatnya dijelaskan di awal `sumber/bangun-bank.js`. Setelah diubah, jalankan `node sumber/bangun-bank.js`; skrip ini juga memeriksa mutu soal. Jangan mengganti `id` soal yang sudah tayang, karena dipakai data "soal salah" pengguna.
- `latihan.js` halaman kuis semua bidang: ujian lengkap, soal per kelompok (sekitar 5 soal, dibagi otomatis menurut urutan), dan ulangan soal salah. `gambar-kaigo.js` gambarnya. Bank soal kaigo baru tampil dalam bahasa Indonesia; bahasa lain memakai kuis dari `data.js` dan `materi.js` dengan bentuk yang sama.
- `periksa.html` lembar periksa soal untuk lulusan SSW kaigo, tanpa login. Hasilnya disalin dan dikirim oleh pemeriksa.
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
