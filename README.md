# Muhamad Luthfi Abdullah — Personal Portfolio

> Portfolio web pribadi berbasis **developerFolio** (React + CRA 5 + Sass). Menampilkan riwayat pendidikan, keterampilan teknis, pengalaman kerja/proyek tim, dan 13 proyek akademik & pribadi (WebGIS, LMS kampus, StegoLab, Bandeng Sorter, dsb).

## 🔗 Live Demo
**https://luthfi1006.github.io/WEB_Profile_Luthfi/**

---

## 📋 Daftar Isi
- [Tentang](#tentang)
- [Teknologi](#teknologi)
- [Jalankan Lokal](#jalankan-lokal)
- [Deploy](#deploy)
- [Struktur Proyek](#struktur-proyek)
- [Lisensi](#lisensi)

---

## Tentang
| Item | Detail |
|------|--------|
| **Nama** | Muhamad Luthfi Abdullah |
| **NIM** | 24670109 |
| **Program Studi** | S1 Informatika, Universitas PGRI Semarang (UPGRIS) |
| **Email** | luthfiabdullahmuhamad@gmail.com |
| **GitHub** | [Luthfi1006](https://github.com/Luthfi1006) |
| **Instagram** | [@mluthfi_1006](https://instagram.com/mluthfi_1006) |
| **WhatsApp** | [+62 895-3332-2765](https://wa.me/62895333227653) |

Portfolio ini menampilkan:
- 4 jenjang pendidikan (SD → SMA → S1)
- 15 keterampilan teknis (HTML5, CSS3, JS, React, Node.js, Python, PHP, MySQL, QGIS, Flutter, ESP32, dsb.)
- 5 pengalaman kerja/proyek tim (LMS, StegoLab, Bandeng Sorter, KKL Informatika, GDG UNIKA)
- **13 proyek** (7 punya screenshot asli, 6 pakai placeholder bergaya "SCREENSHOT MENYUSUL")

Proyek tim diberi label **`(Proyek tim · Peran: …)`** agar jelas kontribusinya.

---

## Teknologi
- **Framework**: React 16 (Create React App 5)
- **Styling**: Sass (SCSS), Font Awesome 5 (Free)
- **Animasi**: react-reveal, Lottie (splash screen)
- **Deploy**: GitHub Pages via `gh-pages` branch
- **Lisensi template**: GPL-3.0 (derivative work tetap GPL-3.0)

---

## Jalankan Lokal
```bash
# 1. Clone repo
git clone https://github.com/Luthfi1006/WEB_Profile_Luthfi.git
cd WEB_Profile_Luthfi

# 2. Install dependensi
npm install

# 3. Jalankan development server (http://localhost:3000)
npm start
```

> Catatan: CRA 5 memerlukan Node ≥ 14. Jika `npm start` error soal `openssl`, jalankan:
> ```bash
> set NODE_OPTIONS=--openssl-legacy-provider && npm start
> ```

---

## Deploy
Deploy otomatis ke branch `gh-pages` (GitHub Pages):
```bash
npm run deploy
```
> Script `predeploy` akan menjalankan `npm run build` dulu. Pastikan `homepage` di `package.json` sudah benar:
> ```json
> "homepage": "https://luthfi1006.github.io/WEB_Profile_Luthfi"
> ```

---

## Struktur Proyek (ringkas)
```
WEB_Profile_Luthfi/
├── public/
│   ├── index.html          # Meta SEO, OG, manifest, favicon
│   └── manifest.json       # PWA manifest
├── src/
│   ├── portfolio.js        # 🔧 SINGLE SOURCE OF TRUTH — SEMUA KONTEN DI SINI
│   ├── _globalColor.scss   # Variabel warna global
│   ├── assets/
│   │   ├── images/
│   │   │   ├── projects/   # Screenshot proyek (13 file)
│   │   │   └── logos/      # Logo institusi/tim (SVG)
│   │   └── lottie/         # Animasi splash
│   ├── components/         # UI components (Header, SocialMedia, dll.)
│   ├── containers/         # Section containers (Greeting, Skills, Experience, Projects, Contact)
│   └── contexts/           # React Context (Theme)
├── LICENSE                 # GPL-3.0 (dari upstream)
├── package.json
└── README.md               # File ini
```

**Ubah konten** → edit `src/portfolio.js` (objek: `greeting`, `socialMediaLinks`, `skillsSection`, `educationInfo`, `techStack`, `workExperiences`, `bigProjects`, `contactInfo`, `resumeSection`, `isHireable`).

---

## Lisensi
Kode ini diturunkan dari **[developerFolio](https://github.com/saadpasta/developerFolio)** oleh [Saad Pasta](https://github.com/saadpasta) yang dilisensikan di bawah **GPL-3.0**.

Sebagai *derivative work*, repositori ini **tetap GPL-3.0**: kode sumber terbuka, teks lisensi lengkap disertakan di file [`LICENSE`](./LICENSE), dan perubahan didokumentasikan di riwayat git.

> Untuk mengubah/mendistribusikan ulang, pertahankan lisensi GPL-3.0 dan sertakan atribusi ke penulis asli.

---

## 🙏 Acknowledgments
- [developerFolio](https://github.com/saadpasta/developerFolio) — template portfolio yang clean & responsif.
- Font Awesome (Free) — ikon.
- Google Fonts (Montserrat, Agustina) — tipografi.
- LottieFiles — animasi splash.