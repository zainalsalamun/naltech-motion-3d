# Naltech Motion 3D

Koleksi contoh animasi 3D yang bisa kamu ubah lewat kode. **Three.js** membentuk objek dan mengatur pencahayaan. **React dan Remotion** menyusun gerakan per frame, menyinkronkan audio, lalu mengekspor MP4.

| Vintage Camera | Headphones | Mechanical Keyboard |
|:---:|:---:|:---:|
| [![Tujuh lapisan lensa kamera NALA](showcase/vintage-camera-still.png)](showcase/vintage-camera-still.png) | [![Headphone WAVE dan indikator oranye](showcase/Headphones-still.png)](showcase/Headphones-still.png) | [![Tombol keyboard terangkat bergelombang](showcase/Keyboard-still.png)](showcase/Keyboard-still.png) |
| [Demo 10 detik](showcase/vintage-camera.mp4) | [Demo 6 detik](showcase/Headphones.mp4) | [Demo 6 detik](showcase/Keyboard.mp4) |

Klik gambar untuk melihat cuplikan asli dalam ukuran penuh.

## Mau coba yang mana?

| Contoh | Teknik yang dipelajari | Perintah ekspor |
|---|---|---|
| [Vintage Camera](showcase/vintage-camera.mp4) | Tujuh komponen terurai lalu menyatu | `npm run render:kamera` |
| [Headphones](showcase/Headphones.mp4) | Rotasi, engsel dan indikator mengikuti ketukan | `npm run render:headphones` |
| [Keyboard](showcase/Keyboard.mp4) | Gelombang pada 23 tombol dan bunyi ketik | `npm run render:keyboard` |

Tiga contoh ini gratis. Masing-masing memiliki satu koreografi bawaan, audio lokal dan ekspor vertikal 720 × 1280 tanpa watermark. Kode bisa dimodifikasi. Setiap perintah menyimpan MP4 di folder out. Salin hasil lama sebelum merender ulang.

## 01 · Vintage Camera

[![Kamera NALA berputar dan tujuh lapisan lensanya terurai](showcase/vintage-camera.png)](showcase/vintage-camera.mp4)

**[Tonton atau unduh demo MP4](showcase/vintage-camera.mp4)** · [Panduan kamera](examples/vintage-camera/README.md) · [Ubah warna dan nama](examples/vintage-camera/setting.js)

Hentikan video di detik keempat untuk melihat ketujuh lapisan lensa. Setiap lapisan mulai bergerak 121 milidetik setelah lapisan sebelumnya. Saat menyatu, urutannya dibalik. Dengarkan suara rana di detik 8,6.

## 02 · Headphones

[![Headphone berputar dengan indikator jingga pada sisi luar](showcase/Headphones.png)](showcase/Headphones.mp4)

[Demo 6 detik](showcase/Headphones.mp4) · [Pengaturan warna](examples/headphones/setting.js) · [Skill Headphone Orbit](skills/headphone-orbit/SKILL.md)

Coba ubah nama menjadi BASS. Warna tulisan mengikuti busa. Pilih warna busa yang kontras dengan bodi. Delapan ketukan disusun dalam enam detik. Indikator mengikuti tempo bawaan.

## 03 · Keyboard

[![Gelombang tombol pada keyboard mekanik](showcase/Keyboard.png)](showcase/Keyboard.mp4)

[Demo 6 detik](showcase/Keyboard.mp4) · [Pengaturan tombol](examples/keyboard/setting.js) · [Skill Keycap Wave](skills/keycap-wave/SKILL.md)

Geser ke detik 1,5 untuk melihat tombol terangkat bergantian. Mulai detik 3,45, setiap tombol ditekan mengikuti rekaman klik. Coba ubah nama tombol panjang menjadi KLIK dan aksen menjadi `#a63425`.

## Coba di komputer

Untuk melihat gerakan kamera tanpa instalasi, unduh dan ekstrak [ZIP repo](https://github.com/zainalsalamun/naltech-motion-3d/archive/refs/heads/main.zip), lalu buka `examples/vintage-camera/Kamera.html` di browser dengan WebGL aktif. Pratinjau ini tanpa suara.

Untuk mengedit atau merender video, pasang Node.js 22 LTS dan npm. Jika sudah mengunduh ZIP, buka terminal di folder utama yang berisi package.json dan mulai dari `npm ci`.

```sh
git clone https://github.com/zainalsalamun/naltech-motion-3d.git
cd naltech-motion-3d
npm ci
npm run kamera
```

Di Remotion Studio, pilih **Kamera**. Coba ganti nilai `nama` di [setting.js](examples/vintage-camera/setting.js) menjadi `'K I T A'`, lalu simpan. Tekan Ctrl+C di terminal untuk menutup Studio. Ekspor dengan perintah berikut.

```sh
npm run render:kamera
```

Hasilnya di **out/Kamera.mp4** · 720 × 1280 · 24 fps · 10 detik · audio stereo. Instalasi dan render pertama memerlukan internet. Efek suara sudah tersedia, jadi kamu bisa langsung merender tanpa Python.

Untuk dua model lain, jalankan `npm run studio` lalu pilih Headphones atau Keyboard. Buka file setting.js di folder contoh terkait. Gunakan nama pendek dan warna heksadesimal. Setelah menyimpan, hentikan Studio dan gunakan perintah ekspor di tabel. Untuk membuat ulang kedua WAV dari awal, jalankan `python3 shared/sound.py` dengan NumPy terpasang. Ini menimpa kedua WAV lokal.

## Pakai dengan AI agent

Buka folder utama di editor yang mendukung agent. Berikan contoh instruksi di bawah. Minta agent membaca file sesuai lokasinya agar tidak perlu memasang skill secara global.

- Baca [skills/lens-explode/SKILL.md](skills/lens-explode/SKILL.md). Buat kamera burgundy dengan label SORE. Pertahankan waktu rana.
- Baca [skills/headphone-orbit/SKILL.md](skills/headphone-orbit/SKILL.md). Buat headphone navy dengan indikator kuning dan latar pasir. Render dan periksa kedua sisi.
- Baca [skills/keycap-wave/SKILL.md](skills/keycap-wave/SKILL.md). Ganti nama tombol menjadi KLIK, pertahankan bunyi klik, lalu ekspor.

## Kapan perlu Motion 3D Pro?

Untuk satu video, cukup pilih model, ganti warna dan jalankan perintah render gratis. Kalau klien meminta versi Story, Feed dan layar lebar sekaligus, add-on Pro menyiapkan semuanya dari satu daftar pesanan.

| Kebutuhan | Free | Pro • sedang diuji |
|---|---|---|
| Model dan gerakan | Kamera, headphone dan keyboard | Tiga model yang sama |
| Ubah merek | Edit setting.js | Isi nama, palet dan warna per pesanan |
| Format bawaan | 9:16, 720 × 1280 | 9:16, 4:5, 1:1 dan 16:9 hingga 1920 piksel |
| Periksa hasil | Studio untuk setiap contoh | PNG untuk setiap kombinasi pesanan |
| Ekspor | Satu perintah per model | Daftar ekspor berurutan dengan catatan konfigurasi |
| Panduan agent | Tiga skill animasi | Tambahan skill Production Batch |

Pro masih dalam pengujian. [Bagikan contoh kebutuhan produksi di GitHub Issues](https://github.com/zainalsalamun/naltech-motion-3d/issues/new?title=Motion%203D%20Pro). Cukup tulis model, rasio dan jumlah variasi yang kamu butuhkan. Hindari data klien karena diskusi bersifat publik.

## Unduh gratis di Indonesia

Mau belajar membuat diorama juga? **Nalatoon 3D Free** berisi contoh Padi Bebek dan Mina Padi. Pilih salah satu toko untuk mengunduh paket Rp0.

- [Download gratis di Lynk](https://lynk.id/zainalsalamun/8neomxg1lr48)
- [Download gratis di Clicky](https://clicky.id/zainalsalamun/nalatoon-3d-free-2-template-animasi-diorama-threejs-remotion)

Source kamera tersedia langsung di [folder contoh](examples/vintage-camera/). Seluruh file untuk merender kamera ada di repo ini. Aset Scene Pack berbayar disimpan terpisah.

### Ingin membuat video cerita?

[Nalatoon 3D Scene Pack di Lynk](https://lynk.id/zainalsalamun/33epg9ypkp14) atau [Clicky](https://clicky.id/zainalsalamun/nalatoon-3d-scene-pack-20-adegan-animasi-siap-edit) berisi 20 adegan diorama untuk Nalatoon 3D Free. Pilih paket ini jika perlu karakter dan latar cerita. Untuk animasi produk di atas, semua bahan sudah ada di repo.

## Menambahkan contoh

Buat folder baru di `examples/` untuk setiap objek. Simpan kode, pengaturan, panduan dan aset lokal di folder itu. Tambahkan perintah Studio dan render di package.json utama. Simpan hanya demo pilihan di `showcase/`. Folder `out/` untuk hasil kerja lokal diabaikan Git.

## Lisensi

Kode contoh mengikuti [MIT](LICENSE). Lihat [pemberitahuan Three.js](THIRD_PARTY_LICENSES.md) dan [ketentuan Remotion](https://www.remotion.dev/license) untuk dependensi.
