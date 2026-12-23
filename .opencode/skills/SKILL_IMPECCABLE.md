# SKILL_IMPECCABLE.md

Standar kualitas kode, performa Web Vitals, aksesibilitas (WCAG 2.1 AA), SEO multi-bahasa, keamanan, dan daftar uji pra-rilis untuk website portofolio Next.js.

## 1. Target Performa & Core Web Vitals
- **LCP (Largest Contentful Paint):** `< 2.5s` pada koneksi mobile menengah.
- **INP (Interaction to Next Paint):** `< 200ms` (filter repo, modal, switcher bahasa harus terasa instan).
- **CLS (Cumulative Layout Shift):** `< 0.1` (cadangkan ruang untuk font, gambar, skeleton repo GitHub, dan header).

### Aturan Optimasi Next.js
- **Server-First:** Biarkan semua section statis, metadata SEO, dan fetch GitHub API berjalan di Server Component.
- **Code Splitting:** Gunakan `next/dynamic` untuk komponen berat yang tidak langsung dibutuhkan saat initial paint (mis. Command Palette `⌘K`, modal detail kasus, atau diagram interaktif tambahan).
- **Font Loading:** Gunakan `next/font/google` dengan `display: 'swap'`. Muat font CJK (`Noto Sans SC`, `Noto Sans JP`) **hanya** pada locale `zh` dan `ja`.
- **Assets:** Jika menambahkan gambar proyek/tangkapan layar, gunakan `next/image` dengan `width`/`height` eksplisit, format modern (AVIF/WebP), dan `priority` hanya pada gambar above-the-fold bila ada.
- **Caching GitHub API:** Gunakan `revalidate: 3600` (1 jam) di server agar tidak memicu request berulang dari setiap browser pengunjung.

## 2. Aksesibilitas (WCAG 2.1 AA)
- **HTML Semantik:** Gunakan `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<article>`, dan `<footer>` secara tepat; tepat satu `<h1>` per halaman.
- **Atribut Bahasa Dinamis:** Pastikan `<html lang={htmlLang}>` sesuai locale aktif (`id`, `en`, `zh-CN`, `ja`).
- **Skip Link:** Sediakan tautan *Skip to main content* (terlokalisasi) yang terlihat saat menerima fokus keyboard.
- **Focus Visible:** Jangan menghapus `outline` tanpa pengganti. Gunakan ring fokus jelas `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]`.
- **Kontras Warna:** Verifikasi kontras minimum `4.5:1` untuk teks normal (`< 18px` reguler / `< 14px` bold) dan `3:1` untuk teks besar serta komponen UI — perhatikan khusus pasangan `#D97757` di atas `#FAF9F5` agar teks kecil memakai varian kontras yang memadai (`--accent-text`).
- **Keyboard & Dialog:** Modal studi kasus, drawer mobile, dan Command Palette harus dapat dioperasikan penuh dengan keyboard (`Tab`, `Shift+Tab`, `Enter`, `Escape`) dan mengembalikan fokus ke tombol pemicu saat ditutup.
- **Gerak & Kontras Sistem:** Hormati `prefers-reduced-motion: reduce`.

## 3. Kualitas Multi-Bahasa (`next-intl` QA)
- **Key Parity:** Pastikan seluruh key di `messages/id.json`, `en.json`, `zh.json`, dan `ja.json` identik 100%.
- **Zero Hardcoded Strings:** Tidak ada teks UI Bahasa Indonesia/Inggris mentah di dalam JSX atau `aria-label`.
- **Formatting Lokal:**
  - Gunakan `Intl.DateTimeFormat(intlLocale, { year: 'numeric', month: 'short' })` untuk tanggal push repo GitHub.
  - Gunakan `Intl.NumberFormat(intlLocale)` untuk angka star/fork dan format desimal IPK (`3,52` di `id` vs `3.52` di `en`/`zh`/`ja`).
- **Kewajaran Terjemahan:** Periksa kembali terjemahan `zh` dan `ja` agar sesuai konteks rekayasa perangkat lunak (mis. *Fullstack Developer*, *RAG*, *IT Support*) dan hindari baris terpotong akibat panjang kata antar bahasa.
- **Fallback Missing Key:** Konfigurasikan penanganan error terjemahan agar segera terlihat di tahap development.

## 4. Technical SEO & Metadata Multi-Bahasa
- Implementasikan `generateMetadata({ params })` di `src/app/[locale]/layout.tsx` dan `projects/[slug]/page.tsx`:
  - `title` dan `description` terlokalisasi per bahasa.
  - `alternates.canonical` dan `alternates.languages` (`hreflang` untuk `id`, `en`, `zh-CN`, `ja`, plus `x-default` mengarah ke `/`).
  - `openGraph` (termasuk `locale`) dan `twitter` card yang rapi.
- Tambahkan **JSON-LD `Person` Schema** berbasis data terverifikasi saja:
  - `name`: `"Dhia Dhaifullah"`
  - `email`: `"mailto:dhaifullahdhia@gmail.com"`
  - `address`: Makassar, South Sulawesi, Indonesia
  - `alumniOf`: `"Universitas Muhammadiyah Makassar"`
  - `sameAs`: `["https://github.com/theaeltra"]` (tambahkan LinkedIn hanya bila URL sudah disediakan)
- Buat `src/app/sitemap.ts` yang mendaftarkan seluruh halaman dan varian keempat locale.
- Buat `src/app/robots.ts` yang mengizinkan indexing produksi dan merujuk ke URL sitemap.

## 5. Keamanan & Ketahanan (*Resilience*)
- **Proteksi Token:** Jangan pernah mengekspos `GITHUB_TOKEN` ke client bundle; pastikan akses env hanya di `src/lib/github.ts` (`import 'server-only'`).
- **Validasi URL Eksternal:** Sebelum merender `href` dari API GitHub (`html_url`, `homepage`), sanitasi agar hanya protokol `https:` dan `http:` yang diizinkan (mencegah `javascript:`).
- **Tautan Aman:** Tambahkan `rel="noopener noreferrer"` pada setiap link dengan `target="_blank"`.
- **Error Handling & Empty States:**
  - Siapkan `error.tsx` dan `not-found.tsx` yang terlokalisasi di bawah `src/app/[locale]/`.
  - Pastikan kegagalan/rate-limit GitHub API tetap menghasilkan halaman portofolio utuh dengan kartu fallback rapi dan tautan langsung ke `github.com/theaeltra`.
- **Hydration Integrity:** Pastikan `next-themes` menggunakan `suppressHydrationWarning` pada `<html>` dan komponen yang membaca state tema/browser (`localStorage`, `window`) ditangani aman setelah mount untuk menghindari hydration mismatch.

## 6. Kebersihan Kode & TypeScript
- Aktifkan `strict: true` di `tsconfig.json`.
- Hindari `any`, non-null assertion berlebihan (`!`), dan `console.log` tersisa di produksi.
- Gunakan nama file dan komponen konsisten (`PascalCase` untuk komponen React, `camelCase` untuk helper/utilitas).
- Jaga komponen tetap fokus dan mudah dibaca (pecah jika file terlalu panjang/bercampur logika fetch + animasi + UI kompleks).

## 7. Checklist Verifikasi Pra-Rilis

### Pemeriksaan CLI
```bash
npx tsc --noEmit
npm run lint
npm run build
```

### Audit Manual Wajib
- [ ] **Multi-bahasa:** Buka `/`, `/en`, `/zh`, `/ja` — tidak ada missing translation key, `<html lang>` tepat, dan font CJK termuat hanya saat `zh`/`ja`.
- [ ] **Tema:** Mode awal saat pertama dibuka adalah **Terang (`#FAF9F5`)**; toggle ke **Gelap (`#141413`)** bekerja mulus tanpa flash putih menyilaukan.
- [ ] **Kontras:** Judul, isi teks, teks sekunder, tombol aksi, dan state hover/focus terbaca jelas di kedua tema.
- [ ] **GitHub `theaeltra`:** Data repo publik muncul, filter bahasa/pencarian/urutan berfungsi, dan simulasi error API menampilkan fallback aman.
- [ ] **Responsif:** Tidak ada horizontal scroll di lebar `360px`, `768px`, `1280px`, dan `1440px` pada keempat bahasa.
- [ ] **Aksesibilitas & Motion:** Navigasi `Tab`/`Escape` lancar, focus ring terlihat, `prefers-reduced-motion` menonaktifkan animasi berlebih.
- [ ] **Data Faktual:** Tidak ada nomor telepon, email, IPK, pengalaman, sertifikasi, atau metrik yang salah/karangan.
- [ ] **SEO:** Tag `canonical`, `hreflang`, OpenGraph, `robots.txt`, dan `sitemap.xml` valid.