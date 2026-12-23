# AGENTS.md — AI Coding Agent Rules & Project Architecture

Panduan utama bagi setiap AI coding agent sebelum membuat, mengubah, atau me-refactor kode di repositori portofolio **Dhia Dhaifullah** (`~/projects/new-porto`).

## 1. Urutan Membaca Dokumen Wajib
Sebelum mengeksekusi tugas apa pun, baca dokumen berikut sesuai urutan prioritas:
1. `AGENTS.md` — Arsitektur teknis, aturan kode, konvensi proyek.
2. `.opencode/skills/BRIEF.md` — Konten profil lengkap, pengalaman, riset, integrasi GitHub `theaeltra`, strategi multi-bahasa, dan struktur halaman.
3. `.opencode/skills/SKILL_PONYTAIL.md` — Sistem desain *Warm Editorial Minimalism*, palet warna, tipografi, CJK font, dan aturan komponen UI.
4. `.opencode/skills/SKILL_SCROLL_CRAFT.md` — Koreografi scroll, Lenis, Framer Motion, mikro-interaksi, dan aturan reduced motion.
5. `.opencode/skills/SKILL_IMPECCABLE.md` — Performa, Core Web Vitals, SEO multi-bahasa, aksesibilitas (a11y), keamanan API, dan checklist QA.

## 2. Stack & Prinsip Arsitektur
Sesuaikan versi paket dengan `package.json` yang terpasang di repositori (jangan menurunkan atau mengubah versi mayor tanpa diminta):
- **Framework:** Next.js (App Router) + TypeScript (`strict: true`).
- **Styling:** Tailwind CSS dengan CSS Custom Properties (`:root` untuk light mode default, `.dark` / `[data-theme="dark"]` untuk dark mode).
- **Internationalization (i18n):** `next-intl` dengan routing `src/app/[locale]/...`.
- **Motion & Scroll:** Framer Motion (`<MotionConfig reducedMotion="user">`) + Lenis (smooth scroll ringan).
- **Icons:** `lucide-react` (garis tipis, selaras dengan estetika editorial).
- **Data Eksternal:** GitHub REST API publik (`https://api.github.com/users/theaeltra/repos`) diambil di **Server Component** dengan ISR caching (`revalidate`).

## 3. Aturan Multi-Bahasa (`next-intl`)
- **Bahasa yang didukung:**
  - `id` — Bahasa Indonesia (**Default**)
  - `en` — English
  - `zh` — 中文 (Mandarin Sederhana / `zh-CN` sebagai standar awal)
  - `ja` — 日本語 (Jepang)
- **Routing:** Gunakan `localePrefix: 'as-needed'` agar URL root (`/`) langsung menampilkan Bahasa Indonesia (`id`), sementara bahasa lain diakses melalui `/en`, `/zh`, dan `/ja`.
- **Larangan Hardcode Teks:** Seluruh teks antarmuka, judul bagian, label tombol, aria-label, metadata SEO, dan narasi profil wajib disimpan di `messages/id.json`, `messages/en.json`, `messages/zh.json`, dan `messages/ja.json`.
- **Sinkronisasi Key:** Setiap penambahan key pada `messages/id.json` wajib langsung ditambahkan dengan key identik ke `en.json`, `zh.json`, dan `ja.json`.
- **Pengecualian Proper Noun:** Nama orang, instansi, gelar sertifikasi resmi, judul asli publikasi/skripsi (boleh diberi subtitle terjemahan), dan nama repositori GitHub tidak diterjemahkan sembarangan.

## 4. Aturan Tema & Palet Warna
- **Default Theme:** Light Mode (*Warm Parchment* `#FAF9F5`) sesuai karakter *Warm Editorial Minimalism*.
- **Secondary Theme:** Dark Mode (*Obsidian Charcoal* `#141413`) dengan toggle manual yang tersimpan (tanpa *flash of unstyled theme* / FOUC saat reload).
- **Token Warna Wajib:** Selalu gunakan CSS variables/semantic tokens (mis. `bg-surface`, `text-ink`, `border-hairline`, `text-accent`). Jangan menyebarkan kode hex acak di komponen.

## 5. Aturan Integrasi GitHub (`theaeltra`)
- Semua pemanggilan GitHub API dilakukan **server-side** (`src/lib/github.ts`), bukan langsung dari browser klien, guna menghindari kebocoran token dan menghemat rate limit.
- Gunakan `GITHUB_TOKEN` opsional dari environment variable (`process.env.GITHUB_TOKEN`, **tanpa** prefix `NEXT_PUBLIC_`).
- Sertakan timeout/error handling serta **fallback snapshot JSON** (`src/data/github-fallback.json`) agar halaman tetap tampil utuh saat API rate-limited atau offline.
- Gunakan `revalidate: 3600` (1 jam) sebagai default cache.
- Filter repo hasil fork/archived secara cerdas (sembunyikan dari grid utama atau tampilkan pada tab *All / Archived*).
- Izinkan *override* metadata (deskripsi terjemahan 4 bahasa, kategori, tag unggulan) di `src/data/featured-projects.ts` yang dicocokkan berdasarkan nama repositori.

## 6. Struktur Direktori yang Disarankan
```text
├── messages/
│   ├── id.json
│   ├── en.json
│   ├── zh.json
│   └── ja.json
├── public/
│   └── cv/                      # File CV opsional (ID / EN)
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx       # Font loading, next-intl provider, theme provider
│   │   │   ├── page.tsx         # Halaman utama portofolio
│   │   │   ├── projects/[slug]/ # Opsional: detail studi kasus / repo
│   │   │   └── not-found.tsx
│   │   ├── sitemap.ts           # Sitemap multi-bahasa
│   │   ├── robots.ts
│   │   └── globals.css          # Design tokens Warm Editorial Minimalism
│   ├── components/
│   │   ├── layout/              # Navbar, Footer, LanguageSwitcher, ThemeToggle
│   │   ├── motion/              # LenisProvider, Reveal, HairlineRule, ScrollRail
│   │   ├── sections/            # Hero, About, Experience, Research, Projects, Certifications, Contact
│   │   ├── interactive/         # CommandPalette, RagPipelineDiagram, RepoModal
│   │   └── ui/                  # Button, Badge, SectionHeader, MonoIndex
│   ├── data/
│   │   ├── profile.ts           # Data terstruktur non-translatable (tahun, link, metrik)
│   │   ├── featured-projects.ts # Override proyek unggulan
│   │   └── github-fallback.json # Fallback offline / rate limit
│   ├── i18n/
│   │   ├── routing.ts
│   │   └── request.ts
│

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
