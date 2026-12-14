# Portofolio Web — Nadia Miranti

Website portofolio personal bertema **Modern Whimsical & Storybook Editorial** yang dibangun menggunakan **Next.js (App Router)**, **Tailwind CSS v4**, **Lucide Icons**, dan custom inline SVG minimalis.

## Tampilan & Fitur Utama

- **Arah Visual Storybook Editorial**: Menggunakan palet *Warm Cream* (`#FDF8F2`), *Soft Espresso* (`#2B2623`), serta aksen pastel *Blush Pink* (`#F5C6CE`), *Butter Yellow* (`#F9E79F`), dan *Muted Sage* (`#BFD4C3`) dengan pasangan tipografi Google Fonts **Fraunces** (serif display) dan **Plus Jakarta Sans** (UI & body).
- **Custom Whimsical Cursor**: Kursor SVG imut dengan jejak kilau pastel lembut untuk perangkat desktop (`pointer: fine`), otomatis nonaktif pada perangkat sentuh dan `prefers-reduced-motion`.
- **Reading Progress Bar & Smooth Scroll**: Indikator progres baca `3px` bergradasi Blush Pink ke Butter Yellow di tepi atas layar, lengkap dengan gulir halus antar bagian (`scroll-mt-24`).
- **Hero & Bingkai Polaroid**: Status badge interaktif (`Currently: PKL Student (Des 2026 – Mar 2027)`) dengan indikator berdenyut, bio singkat, dan foto profil bergaya polaroid miring `-2deg` berhiaskan *washi tape* serta kilau bintang SVG.
- **Experience Timeline & Certificates Highlights**: Timeline vertikal bergaris putus-putus berisi riwayat PKL, organisasi sekolah, dan pelatihan, diikuti blok kartu mini *Certificates & Highlights*.
- **Skills Pastel Stickers**: Dikelompokkan dalam 3 kategori (*Web Development*, *Database*, *UI/UX & Office Tools*) dengan efek angkat dan miring halus saat di-hover.
- **Projects Selama Sekolah**: Grid 2 kolom (`rounded-2xl`) dengan efek hover pink lembut (`#FCE8EC` & `#E899A8`), tag tech stack, badge **Collab Project** untuk *SCRAPIFY*, dan tautan repositori GitHub.
- **Postcard Footer & Salin Email**: Desain kartu pos dengan prangko `2026`, tombol salin email (`nadiamiranti68@gmail.com`) beserta notifikasi toast interaktif, dan tautan sosial aktif (GitHub & Instagram).
- **Scroll Reveal & Back-to-Top**: Animasi muncul lembut saat elemen memasuki layar (`IntersectionObserver`) dan tombol melayang *Back to Top* di pojok kanan bawah.

## Tech Stack

- [Next.js 16 (App Router)](https://nextjs.org/)
- [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) & Custom Inline SVG

## Struktur Direktori

```text
.
├── .github/workflows/deploy.yml   # Workflow deployment otomatis ke GitHub Pages
├── design-system/                 # Dokumentasi sistem desain (ui-ux-pro-max)
├── public/images/                 # Aset foto profil, tangkapan layar, & ilustrasi proyek
├── src/
│   ├── app/
│   │   ├── globals.css            # Token tema @theme, utilitas bayangan, pola kertas
│   │   ├── layout.tsx             # Konfigurasi font, skip link, cursor, progress bar
│   │   └── page.tsx               # Halaman utama portofolio
│   ├── components/
│   │   ├── BackToTopButton.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── PostcardFooter.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ReadingProgressBar.tsx
│   │   ├── ScrollReveal.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── WhimsicalCursor.tsx
│   │   └── WhimsicalOrnaments.tsx
│   ├── data/
│   │   └── portfolio.ts           # Data terstruktur profil, pengalaman, skill, & proyek
│   └── lib/
│       └── pastel.ts              # Pemetaan kelas warna pastel Tailwind
├── next.config.ts
└── package.json
```

## Menjalankan Secara Lokal

1. **Instal dependensi**:
   ```bash
   npm install
   ```
2. **Jalankan server pengembangan**:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

3. **Pemeriksaan kode & build produksi**:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

## Kustomisasi Konten

Seluruh teks profil, riwayat pengalaman, daftar sertifikasi, daftar keahlian, dan data 4 proyek dikelola terpusat di [src/data/portfolio.ts](src/data/portfolio.ts). Gambar lokal disimpan di folder `public/images/`.

## Hosting ke GitHub Pages

Repositori ini (`https://github.com/Nadia-miranti/Nadia-Portofolio`) sudah dilengkapi workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) untuk build statis Next.js (`output: "export"` saat `GITHUB_PAGES=true`).

1. Buka tab **Settings → Pages** pada repositori [`Nadia-miranti/Nadia-Portofolio`](https://github.com/Nadia-miranti/Nadia-Portofolio).
2. Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
3. Jika workflow sudah sempat berjalan sebelum Pages diaktifkan, buka tab **Actions** dan klik **Re-run all jobs** (atau lakukan push baru ke `main`).
4. Setelah workflow selesai, website portofolio akan live di `https://nadia-miranti.github.io/Nadia-Portofolio/`.

## Lisensi & Hak Cipta

&copy; 2026 Nadia Miranti.
