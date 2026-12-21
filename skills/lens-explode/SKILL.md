---
name: lens-explode
description: Ubah warna kamera NALA dan atur urutan lensa terurai untuk video produk 3D. Gunakan di proyek naltech-motion-3d saat pengguna meminta perubahan desain, gerak atau ekspor Kamera dengan Three.js dan Remotion.
---

# Lens Explode

Bekerja dari folder utama naltech-motion-3d. Jika folder proyek belum tersedia, minta lokasinya. Cek perubahan pengguna sebelum mengedit.

1. Baca examples/vintage-camera/setting.js dan examples/vintage-camera/kamera.js. Petakan brief ke pengaturan yang tersedia. Gunakan nilai bawaan untuk bagian yang tidak diminta.
2. Edit hanya contoh ini. Gunakan string warna #RRGGBB. Simpan salinan hasil sebelumnya jika sudah ada.
3. Jalankan npm ci jika dependensi belum tersedia, lalu npm run render:kamera. Buka out/Kamera.mp4 dan periksa komposisi 720 × 1280 pada 24 fps.
4. Laporkan lokasi hasil, nilai yang diubah dan pemeriksaan yang dilakukan. Jangan mengunggah hasil tanpa permintaan.

## Pemeriksaan gerak

- Atur nama, latar, bodi dan grip. Pertahankan jedaBuka 0.121 dan jedaTutup 0.137 agar sesuai rekaman suara. Nilai dalam detik.
- Untuk gerak khusus, cek seek di kamera.js. Tujuh lapisan memakai indeks terbalik saat lepas dan urutan asli saat dipasang. Jika mengubah jeda, sesuaikan juga camera-audio.py dan simpan WAV baru di public milik contoh kamera.
- Pastikan 7 lapisan terlihat saat posisi terbuka, bodi tidak terpotong dan tombol rana turun setelah lensa menutup. Durasi 10 detik. Periksa frame 0, 96, 206 dan 239.

## Contoh brief

Buat kamera burgundy berlatar krem dengan nama S O R E dan pertahankan sinkronisasi rana.
