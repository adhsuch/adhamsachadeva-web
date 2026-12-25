# Portofolio — Adham Sachadeva Purwadi

Website portofolio pribadi. Dibangun dengan **React + Vite**, di-deploy otomatis ke
**GitHub Pages** menggunakan **GitHub Actions** (CI/CD pipeline).

🔗 **Live:** https://adhsuch.github.io/adhamsachadeva-web/

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4 (hitam dan putih, satu aksen oranye khusus untuk tombol Download CV)
- Font: Hanken Grotesk
- Lenis untuk scroll halus
- Partikel cakrawala di bagian Kontak: port WebGL dari Structure Flow, [ThreeUI](https://github.com/MengTo/threeui) (MIT, Meng To)
- GitHub Actions → GitHub Pages

## Menjalankan secara lokal

```bash
npm install      # install dependencies
npm run dev      # jalankan dev server (http://localhost:5173)
npm run build    # build untuk produksi (output ke folder dist/)
npm run preview  # preview hasil build
```

## Cara kerja deployment (CI/CD)

Setiap `git push` ke branch `main` memicu workflow di `.github/workflows/deploy.yml`:

1. **Build (CI):** GitHub menjalankan `npm ci` lalu `npm run build`.
2. **Deploy (CD):** hasil build (folder `dist/`) otomatis di-publish ke GitHub Pages.

Artinya: ubah kode → `git push` → website live otomatis ter-update, tanpa upload manual.

## Struktur

```
src/
  App.jsx       # hero, About, Experience, Contact
  Projects.jsx  # galeri proyek dan daftar proyek lainnya
  ShipDeck.jsx  # demo tata letak kapal di dalam galeri
  Horizon.jsx   # partikel WebGL di bagian Kontak
  index.css     # token warna, font, dan animasi
  data.js       # semua konten (mudah diedit)
public/
  photos/       # foto hero dan About
  work/         # screenshot proyek
.github/workflows/deploy.yml   # pipeline CI/CD
```
