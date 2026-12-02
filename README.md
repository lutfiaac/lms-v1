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

Progres tersimpan di localStorage. Tanpa parameter `task`, aplikasi memakai progres
normal yang sudah tersimpan (termasuk format penyimpanan versi sebelumnya).
Parameter sesi diletakkan sebelum hash URL:

```
http://localhost:8000/?task=1&run=p001-redesign-t1
http://localhost:8000/?task=2&run=p001-redesign-t2
http://localhost:8000/?task=3&run=p001-redesign-t3
```

Kondisi awal Pasar Modal Basic: T1 0/12 (0%), T2 5/12 (42%, lanjut ke Materi 4),
T3 12/12 (100%, sertifikat tersedia). Percobaan baru selalu dimulai dari dasbor,
meskipun URL awal memuat hash halaman lain. Reload pada percobaan yang sama
mempertahankan halaman dan progres. Nilai `T1`, `T2`, `T3` lama tetap diterima.

Penyimpanan pengujian dipisahkan berdasarkan antarmuka `redesign`, `session`
(opsional, default `default`), tugas, dan `run`. Semua modul memakai lingkup
percobaan yang sama; progres, riwayat, dan sertifikat Pasar Modal dihitung dari
state tersebut. Data normal tidak ditimpa. Riwayat awal akun Keuangan Syariah
tetap berlaku. Level Intermediate terbuka setelah Basic selesai.

URL `/?task=1`, `/?task=2`, dan `/?task=3` juga dapat dipakai tanpa `run`:
ID acak disimpan di sessionStorage per tugas, sehingga reload dan navigasi
internal di tab yang sama meneruskan percobaan. Tab baru biasanya memulai
percobaan baru; tab duplikat dapat mewarisi sessionStorage dari tab asal.
Membuka kembali URL yang sama di tab yang sama tidak dianggap peserta baru.

Untuk Maze, gunakan `run` unik untuk setiap peserta, tugas, antarmuka, dan
pengulangan. `run` yang sama memang melanjutkan progres percobaan itu, termasuk
setelah browser ditutup. Mengganti `run` memulai kondisi awal baru. Untuk
mengulang secara manual, buka `/?task=2&run=p001-redesign-t2&reset=1`:
seluruh progres percobaan tersebut direset, lalu `reset` dihapus dari URL agar
reload tidak mereset lagi. `reset` tanpa tugas tidak menghapus progres normal.
Gunakan HTTPS pada hosting Maze (atau localhost saat pengembangan); pertahankan
query sebelum hash. Hosting harus menyajikan index.html pada path root.
Jangan memakai ulang `run` statis untuk peserta berbeda pada browser yang sama.
Frontend tidak dapat mengenali pergantian peserta dari parameter `task` saja.

Setiap level memiliki video, Pre Test, sembilan materi, dan Post Test. Tes berisi
empat soal dan dapat diulang. Materi selesai melalui scroll manual 30 piksel
atau membuka halaman selama 3 detik. File ekspor
pembelajaran, screenshot, serta skrip pembuat aset tidak diperlukan untuk menjalankan
aplikasi dan tidak disertakan.

## Pemeriksaan mode tugas

Jalankan `node tools/check-task-modes.cjs` dengan Node 22+ dan Google Chrome.
Jika lokasi Chrome berbeda, tentukan variabel lingkungan `CHROME_PATH`.
Pemeriksaan memakai server lokal port 8127 (dapat diubah melalui `TEST_PORT`)
dan profil browser terisolasi di `tmp/`, sehingga tidak menyentuh progres
browser peserta. PDF hasil unduhan juga disimpan di direktori tersebut.

Pemeriksaan mencakup kondisi awal ketiga tugas, tujuan Lanjutkan Belajar ke
Materi 4, penyelesaian T1 sampai Materi 3 dan T2 sampai Post Test melalui UI,
reload, percobaan baru, reset, pemisahan progres normal, serta unduhan PDF T3.
