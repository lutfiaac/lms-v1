# LMSKU

Aplikasi frontend statis untuk pembelajaran Pasar Modal dan Keuangan Syariah,
masing-masing dengan level Basic dan Intermediate.

## Menjalankan aplikasi

Jalankan dengan Node.js:

```
node tools/serve.cjs
```

Buka http://localhost:8000. Tidak memerlukan instalasi paket atau proses build.
Port dapat diganti melalui variabel lingkungan PORT jika port 8000 digunakan.

index.html juga dapat dibuka langsung melalui browser. Gunakan origin yang sama
agar progres tersimpan pada lokasi localStorage yang sama.

## File aplikasi

- index.html, app.js: halaman dan navigasi utama.
- styles/: stylesheet modular; urutan pemuatan dicatat pada styles/manifest.json.
- design-tokens.css, components.css: token desain dan komponen bersama.
- learning.js, learning-ui.js: konten, progres, dan halaman Pasar Modal Basic.
- syariah-content.js, syariah-learning.js: konten Syariah dan komponen pembelajaran.
- market-intermediate.js: konten dan progres Pasar Modal Intermediate.
- assets/: gambar, font, video, subtitle, PDF, serta data unduhan PDF lokal.
- tools/serve.cjs: server lokal tanpa dependensi tambahan.
- tools/format-css.cjs: formatter CSS tanpa dependensi tambahan.
- tools/check-design-system.cjs: pemeriksaan token desain dan aset CSS.

## Sesi pembelajaran

Progres tersimpan di localStorage. Parameter sesi diletakkan sebelum hash URL:

```
http://localhost:8000/?task=T1&session=p001#/Dashboard
```

Kondisi awal Pasar Modal Basic: T1 0/12, T2 5/12, T3 12/12. Kondisi hanya
diinisialisasi untuk sesi yang belum tersimpan. Keuangan Syariah Basic mengikuti
riwayat awal akun yang sudah selesai. Progres tiap modul dan level dipisahkan.
Level Intermediate terbuka setelah Basic selesai.

Setiap level memiliki video, Pre Test, sembilan materi, dan Post Test. Tes berisi
empat soal dan dapat diulang. Materi selesai melalui scroll manual. File ekspor
pembelajaran, screenshot, serta skrip pembuat aset tidak diperlukan untuk menjalankan
aplikasi dan tidak disertakan.
