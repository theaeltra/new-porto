# SKILL_PONYTAIL.md

Panduan desain antarmuka, palet warna, tipografi, tata letak, dan konsistensi komponen berbasis estetika **Warm Editorial Minimalism**.

## 1. Filosofi Visual
Antarmuka harus terasa seperti **dokumen arsitektural atau publikasi editorial modern** yang dicetak di atas kertas hangat: tenang, presisi, memiliki ruang bernapas lega (*generous whitespace*), dan bebas kebisingan visual.

### Hindari Keras
- Gradien neon, ungu/cyan/cyberpunk, atau *aurora blobs*.
- Efek *glassmorphism* buram berlebihan, *glow*, *bevel*, atau `drop-shadow` tebal.
- Sudut terlalu bulat ala mainan (`rounded-full` untuk kartu besar). Gunakan radius tajam hingga moderat (`rounded-none`, `rounded-sm`, atau `rounded-md` maks `8px`).
- Ikon warna-warni campur aduk atau animasi dekoratif yang mengganggu bacaan.

## 2. Sistem Warna (Light Default & Dark Companion)

### A. Token Warna Inti (Wajib Persis)

| Token / Nama | HEX | Mode | Peran Utama |
| :--- | :--- | :--- | :--- |
| Warm Parchment | `#FAF9F5` | Terang (Default) | Latar halaman utama; juga warna teks utama pada mode gelap |
| Soft Sand | `#F3F0EA` | Terang | Permukaan kartu, wadah sekunder, baris tabel selang-seling |
| Deep Charcoal | `#191919` | Terang | Judul utama, teks isi, dan blok kontras tinggi |
| Warm Slate | `#5C5A55` | Terang | Teks sekunder, keterangan gambar, dan metadata |
| Terracotta | `#D97757` | Terang & Gelap | Aksen utama merek, tombol aksi, indikator aktif, dan garis sorotan |
| Warm Hairline | `#E5E0D8` | Terang | Garis pemisah tipis `1px` antar bagian dan bingkai tabel |
| Obsidian Charcoal | `#141413` | Gelap | Latar utama mode gelap pada situs web dan aplikasi |

### B. Token Pendamping Mode Gelap (Turunan Harmonis)
Turunan ini menjaga nuansa hangat arang agar tidak berubah menjadi hitam pekat dingin (`#000000`):
- `--surface` (dark): `#1D1C1A` (kartu & wadah sekunder)
- `--surface-elevated` (dark): `#252320` (hover state / modal / drawer)
- `--text-muted` (dark): `#B5B0A6` (teks sekunder & metadata agar kontras tetap tinggi)
- `--border` (dark): `#2B2926` (garis pemisah tipis `1px`)

### C. Aturan Kontras & Penggunaan Terracotta (`#D97757`)
- **Terracotta** adalah aksen hemat dan tegas, **bukan** warna latar satu halaman penuh.
- Rasio kontras `#D97757` terhadap `#FAF9F5` perlu diperhatikan untuk teks berukuran kecil:
  - Gunakan `#D97757` untuk garis aksen, border aktif, dot status, indikator tab/navigasi, sorotan judul besar, dan permukaan tombol solid yang dipadukan teks `#141413` / `#191919` (atau uji agar selalu memenuhi WCAG AA `4.5:1`).
  - Jika membutuhkan warna tautan teks kecil berbasis terracotta di mode terang, gunakan variasi sedikit lebih gelap (mis. `#B85A3B` untuk hover/inline link) sambil tetap mempertahankan `#D97757` sebagai aksen utama komponen.
  - Pada mode gelap `#141413`, `#D97757` memiliki keterbacaan jauh lebih kuat untuk aksen teks maupun border.

### D. Implementasi CSS Custom Properties (`src/app/globals.css`)
```css
:root {
  --bg: #FAF9F5;
  --surface: #F3F0EA;
  --surface-elevated: #ECE8DF;
  --text: #191919;
  --text-muted: #5C5A55;
  --accent: #D97757;
  --accent-text: #B85A3B; /* Variasi kontras untuk teks kecil pada latar terang */
  --accent-ink: #191919;
  --border: #E5E0D8;
  --focus-ring: #D97757;
}

.dark {
  --bg: #141413;
  --surface: #1D1C1A;
  --surface-elevated: #252320;
  --text: #FAF9F5;
  --text-muted: #B5B0A6;
  --accent: #D97757;
  --accent-text: #E28B6D;
  --accent-ink: #141413;
  --border: #2B2926;
  --focus-ring: #D97757;
}
```
Map token tersebut ke utility Tailwind (`@theme inline` atau `tailwind.config`) agar semua komponen selalu memakai variabel semantik (`bg-[var(--bg)]`, `text-[var(--text-muted)]`, `border-[var(--border)]`) dan tidak pernah hardcode warna hex mentah di JSX.

## 3. Sistem Tipografi (Termasuk Multi-Bahasa CJK)

### A. Keluarga Font Utama
- **Judul / Editorial (`--font-serif`):** `Instrument Serif` (alternatif: `Newsreader`), *letter-spacing* rapat (`-0.02em` hingga `-0.03em`), `font-weight: 400`.
- **Antarmuka & Isi (`--font-sans`):** `Inter` (alternatif: `Plus Jakarta Sans`), bersih dan mudah dibaca.
- **Indeks Teknis & Kode (`--font-mono`):** `JetBrains Mono` — digunakan secara **terukur** untuk penomoran bagian (`01`, `02`, ...), tahun, nama branch/repo, label bahasa, dan spesifikasi teknis.

### B. Penyesuaian Tipografi Multi-Bahasa (`zh` & `ja`)
Muat font CJK secara **kondisional berdasarkan locale** via `next/font/google`:
- `id` & `en`: hanya `Instrument Serif` / `Newsreader`, `Inter`, `JetBrains Mono`.
- `zh`: tambahkan `Noto Sans SC` (dan opsional `Noto Serif SC` hanya untuk heading bila bobot bundle masih wajar).
- `ja`: tambahkan `Noto Sans JP` (dan opsional `Noto Serif JP` hanya untuk heading bila bobot bundle masih wajar).

Aturan keterbacaan CJK:
- `line-height` body: `1.65` untuk `id`/`en`, naikkan ke `1.8` untuk `zh`/`ja`.
- `letter-spacing` heading/body untuk `zh`/`ja`: `0` hingga `0.02em` (jangan gunakan tracking negatif `-0.03em` pada huruf Hanzi/Kanji karena membuat karakter berdesakan).
- **Hindari `italic`** pada teks China dan Jepang (miring sintetis terlihat rusak). Gunakan variasi bobot (`font-medium` / `font-semibold`) atau aksen garis bawah sebagai pengganti.

### C. Skala Tipe Responsif
- Hero Display: `clamp(2.5rem, 6vw, 4.75rem)`, `leading-[1.05]` (`id`/`en`) atau `leading-[1.2]` (`zh`/`ja`).
- Section Title: `clamp(1.85rem, 3.5vw, 2.75rem)`.
- Body Copy: `1rem` (`16px`) dengan panjang baris ideal `max-w-[65ch]`.
- Metadata / Mono Index: `0.75rem–0.8125rem` (`12px–13px`), `tabular-nums` untuk tahun, IPK, dan angka star/fork.

## 4. Layout, Grid & Ritme Ruang
- **Container:** `max-w-5xl` atau `max-w-6xl mx-auto px-5 sm:px-8 lg:px-10`.
- **Vertical Rhythm:** `py-16 sm:py-24 lg:py-28` antar bagian utama.
- **Pemisah Bagian:** Garis horizontal tipis `1px solid var(--border)` dengan header bagian konsisten: indeks monospace kecil (`01`, `02`, ...) di samping atau di atas judul editorial.
- **Struktur Kartu:** Latar `var(--surface)`, border `1px solid var(--border)`, `rounded-md` (6px–8px), padding lega (`p-6`), **tanpa** shadow. Hover cukup mengubah warna border ke `var(--accent)` atau latar ke `var(--surface-elevated)`.
- **Clear Space Logo/Monogram:** Jika menggunakan monogram atau mark merek, sisakan ruang kosong memadai di sekelilingnya, jangan mengubah rasio aspek, dan jangan menambahkan bayangan jatuh, glow, atau bevel.

## 5. Pola Komponen Utama
- **Header:** Tinggi ringkas (`h-16`), latar `var(--bg)` solid atau sedikit transparan halus (`bg-[var(--bg)]/95`) dengan `border-b border-[var(--border)]`. Pada mobile, gunakan drawer menu bersih yang mudah dioperasikan satu tangan.
- **Language Switcher:** Minimalis dengan label asli (`ID`, `EN`, `中文`, `日本語`), tanpa emoji bendera berlebihan. Tampilkan indikator aktif berupa garis bawah **Terracotta** atau pil datar `var(--surface)`.
- **Theme Toggle:** Ikon garis tipis `Sun` / `Moon` (`lucide-react`) dengan `aria-label` terlokalisasi dan ukuran tap target minimal `40×40px` (`44×44px` di mobile).
- **Button Hierarchy:**
  - *Primary:* Latar `var(--text)` teks `var(--bg)` (atau latar `var(--accent)` teks `var(--accent-ink)` dengan kontras teruji), radius `4px–6px`, tanpa shadow.
  - *Secondary:* Border `1px solid var(--border)`, latar transparan, hover border ke `var(--text)`.
  - *Tertiary / Inline Link:* Teks dengan underline tipis offset `4px`, hover warna `var(--accent-text)`.
- **Repo Card (GitHub):** Baris atas nama repo (`font-medium`) + ikon panah diagonal kecil (`ArrowUpRight`), deskripsi maks 2–3 baris, baris bawah mono: dot warna bahasa kecil + nama bahasa, jumlah star/fork (`tabular-nums`), tanggal update terakhir.
- **Experience Ledger:** Layout grid 12 kolom di desktop (`col-span-3` periode mono + lokasi, `col-span-9` posisi, perusahaan, dan poin ringkas) — tumpuk rapi di mobile.
- **Tag / Chip:** Latar `var(--surface)`, border `1px solid var(--border)`, padding kecil `px-2.5 py-1`, teks mono `12px`. Status filter aktif memakai border/garis aksen `var(--accent)`.

## 6. Anti-Overflow Multi-Bahasa & Checklist Desain
- Jangan mengunci lebar tetap (`w-[80px]`) pada tombol, tab, atau item navbar — gunakan padding fleksibel (`px-3 whitespace-nowrap`) dan uji di `360px`.
- Pastikan elemen teks panjang (seperti URL, nama repositori GitHub tanpa spasi, atau judul tugas akhir) memakai `min-w-0` dan `break-words`.
- Verifikasi semua state: default, hover, focus-visible, active, disabled, loading skeleton, empty state, dan error state.
- Pastikan mode **Light** terlihat hangat (kertas), bukan putih menyilaukan (`#FFFFFF`), dan mode **Dark** terlihat lembut (arang obsidian), bukan hitam pekat (`#000000`).