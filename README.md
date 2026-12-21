# Naltech Motion 3D

Koleksi contoh animasi 3D yang bisa kamu ubah lewat kode. **Three.js** membentuk objek dan mengatur pencahayaan. **React dan Remotion** menyusun gerakan per frame, menyinkronkan audio, lalu mengekspor MP4.

## 01 · Vintage Camera

[![Kamera NALA berputar dan tujuh lapisan lensanya terurai](showcase/vintage-camera.png)](showcase/vintage-camera.mp4)

**[Tonton atau unduh demo MP4](showcase/vintage-camera.mp4)** · [Panduan kamera](examples/vintage-camera/README.md) · [Ubah warna dan nama](examples/vintage-camera/setting.js)

Hentikan video di detik keempat untuk melihat ketujuh lapisan lensa. Setiap lapisan mulai bergerak 121 milidetik setelah lapisan sebelumnya. Saat menyatu, urutannya dibalik. Dengarkan suara rana di detik 8,6.

## Coba di komputer

Untuk melihat gerakan tanpa instalasi, unduh dan ekstrak [ZIP repo](https://github.com/zainalsalamun/naltech-motion-3d/archive/refs/heads/main.zip), lalu buka `examples/vintage-camera/Kamera.html` di browser dengan WebGL aktif. Pratinjau ini tanpa suara.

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

## Unduh gratis di Indonesia

Mau belajar membuat diorama juga? **Nalatoon 3D Free** berisi contoh Padi Bebek dan Mina Padi. Pilih salah satu toko untuk mengunduh paket Rp0.

- [Download gratis di Lynk](https://lynk.id/zainalsalamun/8neomxg1lr48)
- [Download gratis di Clicky](https://clicky.id/zainalsalamun/nalatoon-3d-free-2-template-animasi-diorama-threejs-remotion)

Source kamera tersedia langsung di [folder contoh](examples/vintage-camera/). Seluruh file untuk merender kamera ada di repo ini. Aset Scene Pack berbayar disimpan terpisah.

## Menambahkan contoh

Buat folder baru di `examples/` untuk setiap objek. Simpan kode, pengaturan, panduan dan aset lokal di folder itu. Tambahkan perintah Studio dan render di package.json utama. Simpan hanya demo pilihan di `showcase/`. Folder `out/` untuk hasil kerja lokal diabaikan Git.

## Lisensi

Kode contoh mengikuti [MIT](LICENSE). Lihat [pemberitahuan Three.js](THIRD_PARTY_LICENSES.md) dan [ketentuan Remotion](https://www.remotion.dev/license) untuk dependensi.
