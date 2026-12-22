# Portofolio Zahran Naufal Albasyit

Portofolio web mekatronika dengan animasi 3D (Three.js). HTML, CSS, dan JavaScript biasa, tanpa proses build.

## Isi folder
| Lokasi | Isi |
|---|---|
| `index.html` | Halaman utama |
| `css/style.css` | Tampilan |
| `assets/images/` | Foto profil, kode QR, ikon |
| `assets/fonts/` | Font |
| `assets/cv/` | CV Indonesia dan Inggris |
| `js/3d/robot-arm.js` | Lengan robot + kartu nama |
| `js/3d/models/` | 7 model proyek: duck (kandang bebek), water (meter air), gate (verifikasi pengemudi), compost (pemilah sampah), clock (jam LoRa), tofu (produksi tahu), mold (cooling mold) |
| `js/3d/project-viewer.js` | Penampil model proyek |
| `js/3d/conveyor-plc.js` | Konveyor + simulasi PLC |
| `js/3d/engine.js`, `helpers.js` | Renderer, lampu, material |
| `js/lib/three.js` | Pustaka Three.js (MIT) |
| `js/content.js` | Teks dan data portofolio |
| `js/app.js` | Interaksi halaman |

Model 3D dibuat lewat kode, jadi tidak ada file model (.glb/.obj). Urutan `<script>` di `index.html` jangan diubah.

## Mencoba di komputer
Jalankan `python -m http.server` di folder ini, lalu buka http://localhost:8000.
Jangan klik dua kali `index.html`: browser memblokir gambar untuk kartu 3D.

## Menerbitkan dengan GitHub Pages
Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
