---
name: keycap-wave
description: Animasikan gelombang tombol keyboard mekanik 3D dan sinkronkan bunyi klik. Gunakan di proyek naltech-motion-3d saat pengguna meminta perubahan desain, gerak atau ekspor Keyboard dengan Three.js dan Remotion.
---

# Keycap Wave

Bekerja dari folder utama naltech-motion-3d. Jika folder proyek belum tersedia, minta lokasinya. Cek perubahan pengguna sebelum mengedit.

1. Baca examples/keyboard/setting.js dan examples/keyboard/scene.js. Petakan brief ke pengaturan yang tersedia. Gunakan nilai bawaan untuk bagian yang tidak diminta.
2. Edit hanya contoh ini. Gunakan string warna #RRGGBB. Simpan salinan hasil sebelumnya jika sudah ada.
3. Jalankan npm ci jika dependensi belum tersedia, lalu npm run render:keyboard. Buka out/Keyboard.mp4 dan periksa komposisi 720 × 1280 pada 24 fps.
4. Laporkan lokasi hasil, nilai yang diubah dan pemeriksaan yang dilakukan. Jangan mengunggah hasil tanpa permintaan.

## Pemeriksaan gerak

- Atur nama, latar, bodi, tombol dan aksen. Nama tampil di tombol panjang. Jaga kontras label putih pada aksen dan label warna bodi pada tombol biasa.
- Di scene.js, pertahankan 23 tombol. Gerakan naik mengikuti posisi x dan y. Tekanan pertama dimulai pada 3,45 detik dengan jarak 0,086 detik. Bila mengubah urutan atau tempo, sesuaikan shared/sound.py dan hasil public/Keyboard.wav.
- Periksa frame 0, 36, 84, 128 dan 143. Cek huruf, ruang antartombol, stem di bawah tombol, serta ketepatan suara saat tombol turun.

## Contoh brief

Buat keyboard KLIK dengan tombol gading, aksen merah bata dan bodi gelap.
