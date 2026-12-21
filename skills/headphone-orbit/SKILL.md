---
name: headphone-orbit
description: Atur orbit headphone, bantalan dan indikator ritme untuk video audio 3D. Gunakan di proyek naltech-motion-3d saat pengguna meminta perubahan desain, gerak atau ekspor Headphones dengan Three.js dan Remotion.
---

# Headphone Orbit

Bekerja dari folder utama naltech-motion-3d. Jika folder proyek belum tersedia, minta lokasinya. Cek perubahan pengguna sebelum mengedit.

1. Baca examples/headphones/setting.js dan examples/headphones/scene.js. Petakan brief ke pengaturan yang tersedia. Gunakan nilai bawaan untuk bagian yang tidak diminta.
2. Edit hanya contoh ini. Gunakan string warna #RRGGBB. Simpan salinan hasil sebelumnya jika sudah ada.
3. Jalankan npm ci jika dependensi belum tersedia, lalu npm run render:headphones. Buka out/Headphones.mp4 dan periksa komposisi 720 × 1280 pada 24 fps.
4. Laporkan lokasi hasil, nilai yang diubah dan pemeriksaan yang dilakukan. Jangan mengunggah hasil tanpa permintaan.

## Pemeriksaan gerak

- Atur nama, latar, bodi, aksen dan busa. Nama sebaiknya 3–5 karakter. Pastikan busa kontras terhadap bodi karena warna label mengikuti busa.
- Untuk mengatur gerak, ubah rotasi root di scene.js. Jaga sumbu engsel pada kedua cup dan fase indikator 8 siklus per 6 detik agar selaras dengan ketukan 0,75 detik. Audio sintetis tetap, tanpa analisis mikrofon.
- Periksa frame 0, 36, 72, 108 dan 143. Kedua bantalan harus tersambung, indikator terbaca dari sisi luar dan gerak berlanjut saat video diulang.

## Contoh brief

Buat headphone NAVY berwarna biru gelap dengan indikator kuning dan latar pasir.
