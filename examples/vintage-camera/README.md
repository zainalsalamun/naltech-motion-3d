# NALA • Kamera analog 3D

![Urutan lensa terbuka](../../showcase/vintage-camera.png)

Buat video kamera 10 detik dengan tujuh lapisan lensa dan suara rana. Semua bentuk dibuat lewat kode Three.js. Remotion mengatur 240 frame dan audio. Proyek ini bisa dijalankan sendiri tanpa membeli Scene Pack atau memakai akun AI.

## Coba tanpa instalasi

Buka examples/vintage-camera/Kamera.html di Chrome atau Edge dengan WebGL aktif. Tekan Jeda dan geser ke detik 4 untuk melihat susunan lensa. Pratinjau ini tanpa suara dan memakai desain awal. Untuk melihat perubahan kode, gunakan Studio.

## Ekspor pertama

1. Pasang Node.js 22 LTS beserta npm. Ekstrak ZIP atau clone repo. Buka folder utama naltech-motion-3d yang berisi package.json di VS Code, lalu pilih Terminal → New Terminal.
2. Jalankan perintah berikut satu per satu. Instalasi awal membutuhkan internet untuk paket dan browser render Remotion.

```sh
npm ci
npm run render:kamera
```

3. Buka **out/Kamera.mp4**. Hasilnya vertikal 720 × 1280, 24 fps, dengan suara. Lensa mulai lepas sekitar detik 0,35 dan kembali mulai detik 6,05. Suara rana terdengar sekitar detik 8,6.

## Buat versi sendiri

Jalankan `npm run kamera` lalu pilih **Kamera** di Remotion Studio. Edit **examples/vintage-camera/setting.js**, simpan, lalu lihat hasilnya. Contoh untuk kamera berwarna merah bata dengan latar krem, ganti seluruh isi setting.js dengan kode berikut.

```js
export const setting = {
  nama: 'K I T A',
  latar: '#f3e6ce',
  bodi: '#a43f29',
  grip: '#702e25',
  jedaBuka: 0.121,
  jedaTutup: 0.137,
};
```

Gunakan nama pendek agar mudah dibaca. Untuk eksperimen, ubah jedaBuka ke 0 agar semua lapisan bergerak bersamaan. Coba 0.16 untuk memisahkan geraknya. Nilai memakai satuan detik. Jaga jedaTutup di bawah 0.16 agar lensa menyatu sebelum rana ditekan. Audio sudah direkam untuk waktu bawaan dan tidak mengikuti perubahan jeda secara otomatis.

Simpan salinan MP4 sebelumnya sebelum ekspor ulang. Hentikan Studio dengan Ctrl+C, lalu jalankan `npm run render:kamera` lagi.

## Di balik layar

- kamera.js membentuk bodi, tombol, cincin dan kaca. Fungsi seek(t) menghitung posisi setiap bagian dari waktu. Urutan lepas dan pasang dibalik memakai indeks lapisan.
- index.jsx menentukan ukuran, frame per detik, durasi serta pemutaran public/camera.wav.
- Audio siap pakai. Jika ingin membuat ulang efek suara, pasang Python 3 dan NumPy lalu jalankan `python3 camera-audio.py` dari folder examples/vintage-camera. Hasilnya camera.wav di folder kerja. Dengarkan dulu sebelum mengganti public/camera.wav.
- [LICENSE](../../LICENSE) berlaku untuk kode contoh. Dependensi termasuk Remotion mengikuti lisensi masing-masing. Lihat [lisensi Remotion](https://www.remotion.dev/license).

## Jika macet

- npm tidak ditemukan — buka ulang terminal setelah memasang Node.js, lalu cek `node -v` dan `npm -v`.
- Missing script — cek lokasi terminal dengan `npm run`. Harus terlihat render:kamera.
- Layar gelap — aktifkan akselerasi grafis di browser atau coba ekspor MP4 langsung. Perintah render sudah memakai WebGL perangkat lunak.
- Memori terbatas — ubah --concurrency=2 menjadi --concurrency=1 di package.json yang sedang dipakai.
- Audio tidak ditemukan — pastikan nama dan lokasi public/camera.wav tetap sama. Jangan memindahkan index.jsx sendirian.
