# SKILL_SCROLL_CRAFT.md

Panduan koreografi animasi scroll, transisi halaman/state, dan mikro-interaksi yang tenang, presisi, dan selaras dengan estetika *Warm Editorial Minimalism*.

## 1. Temperamen Gerak (*Motion Philosophy*)
Setiap gerak harus terasa **tenang, terukur, dan berbobot** — seperti membalik lembar kertas arsip tebal atau menggeser penggaris drafting di atas meja kerja.
- **Lakukan:** Transisi decelerate halus, stagger pendek, garis yang tergambar presisi, crossfade bersih.
- **Hindari:** Efek pantulan kartun (*bouncy overshoot*), teks meledak/memutar dari luar layar, *scroll jacking* ekstrem, atau animasi loop terus-menerus yang melelahkan mata.

## 2. Kurva Easing & Durasi Baku
Definisikan konstanta bersama di `src/components/motion/constants.ts`:
```ts
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  micro: 0.18,   // hover, toggle, copy checkmark
  state: 0.32,   // modal, drawer, tab switch, filter
  reveal: 0.55,  // section & card entrance
  draw: 0.85,    // hairline / timeline rule draw
} as const;
```

## 3. Prinsip Performa & GPU Compositing
- **Hanya animasikan properti compositor-friendly:** `transform` (`translate`, `scale`), `opacity`, dan `clip-path` secara terbatas.
- **Dilarang** menganimasikan `width`, `height`, `top`, `left`, `margin`, `padding`, atau `filter: blur()` pada handler scroll.
- Bungkus root client app dengan `<MotionConfig reducedMotion="user">` agar preferensi `prefers-reduced-motion` dihormati otomatis di seluruh komponen.
- Gunakan `Lenis` hanya jika terintegrasi mulus dengan native scrolling, anchor link (`#work`, `#repos`), serta container scroll modal/drawer (nonaktifkan `Lenis` bila `prefers-reduced-motion: reduce`).

## 4. Koreografi Scroll per Bagian

### A. Reading Progress Hairline
- Garis tipis `2px` di tepi bawah header atau tepi atas viewport menggunakan warna **Terracotta** (`#D97757`).
- Diikat ke `useScroll()` + `useSpring()` pada `scaleX` dengan `originX: 0`.
- Harus nyaris tak terasa namun memberi orientasi posisi baca yang rapi.

### B. Hero Entrance (Tanpa Menghambat LCP)
- Elemen judul utama (*headline*) **tidak boleh** terkunci pada `opacity: 0` saat initial SSR render jika memperlambat LCP. Gunakan reveal lembut singkat (`y: 12 -> 0`, `opacity: 0.01 -> 1` maksimal `0.5s` atau animasikan aksen garis/subteks sementara headline langsung terbaca cepat).
- Jeda stagger antar elemen hero: `0.06s` (eyebrow → headline → summary → CTA).

### C. Section & Editorial Rule Reveal
- Garis pembatas `1px solid var(--border)` antar bagian dapat muncul dengan `scaleX: 0 -> 1` (`originX: 0`, durasi `0.7s`).
- Konten kartu/blok teks muncul dengan `y: 16 -> 0` dan `opacity: 0 -> 1`, **selalu** gunakan `viewport={{ once: true, amount: "some" }}` (hindari threshold tinggi seperti `0.5` yang bisa membuat bagian tinggi di layar mobile tak pernah muncul).

### D. Experience & Academic Timeline
- Saat menggulir bagian Pengalaman, tampilkan garis vertikal tipis **Terracotta** yang memanjang halus mengikuti progres scroll container (`useScroll({ target })` → `scaleY`).
- Jika di layar kecil (`< md`), buat garis tipis di sisi kiri daftar agar tidak memakan ruang baca.

### E. Interactive Thesis Stepper (`Orchestrated RAG`)
- Tampilkan 5 tahap alur penelitian (*Query Input* → *Multiple Strategy Retrieval* → *Orchestrator* → *Synthesis* → *Modul Ajar Digital*).
- Saat pengguna memilih tahap, panel penjelasan berganti dengan `AnimatePresence mode="wait"` (`y: 8 -> 0`, `opacity`, `0.26s`), sementara indikator tahap aktif berpindah mulus dengan `layoutId="rag-active-step"`.

### F. GitHub Repository Explorer (`theaeltra`)
- Saat pengguna mengetik pencarian, mengganti filter bahasa, atau mengubah urutan (*Updated* / *Stars*), kartu berubah mulus tanpa melompat kasar (batasi jumlah `layout` simultaneous animation jika daftar > 20 item agar frame rate tetap stabil di perangkat mobile; tampilkan pagination / tombol *Show More*).
- Chip filter bahasa aktif memakai `layoutId="repo-lang-pill"` dengan warna aksen tipis.

### G. Language Switcher & Theme Toggle
- Indikator bahasa aktif (`ID | EN | 中文 | 日本語`) menggunakan garis bawah `layoutId="active-locale"` berwarna Terracotta.
- Pergantian bahasa menjaga posisi scroll bila memungkinkan; perpindahan teks terasa instan dan tenang.
- Toggle tema memakai transisi ikon sederhana (rotasi ringan `90deg` + opacity) dan transisi warna permukaan CSS lembut (`transition-colors duration-200`).

### H. Drawer / Modal Studi Kasus & Command Palette (`Ctrl+K` / `⌘K`)
- Backdrop meredup halus (`bg-[#141413]/40` tanpa blur berat), panel masuk dengan `y: 16 -> 0` (atau slide kanan pada desktop drawer) selama `0.3s`.
- Wajib mendukung penutupan dengan tombol `Escape` dan mengembalikan fokus ke elemen pemicu.

## 5. Mikro-Interaksi Berkelas
- **Copy Email Button:** Saat email disalin, ikon `Copy` berubah singkat menjadi `Check` Terracotta dengan label terlokalisasi (`Tersalin` / `Copied` / `已复制` / `コピーしました`) selama `2s`.
- **Card Arrow Hover:** Ikon `ArrowUpRight` pada kartu proyek/repo bergeser halus `(2px, -2px)` saat hover/focus.
- **Pointer-Aware Interactions:** Setiap efek hover/parallax halus hanya diaktifkan pada perangkat pointer presisi (`@media (pointer: fine)`). Di perangkat layar sentuh, utamakan respons tap instan (`active:scale-[0.99]`).

## 6. Pola Reusable (`Reveal.tsx`)
```tsx
'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { DURATION, EDITORIAL_EASE } from './constants';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: DURATION.reveal, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```
> Pastikan komponen `Reveal` tetap dapat dibaca dengan baik bila JS lambat atau saat `reducedMotion="user"` aktif (tanpa menyembunyikan informasi kritis secara permanen).