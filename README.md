# BelajarPas — Kuis Gaya Belajar

Aplikasi web mini *mobile-first* untuk membantu siswa SMA dan mahasiswa mengenali gaya belajar dominan mereka (**Visual**, **Auditori**, atau **Kinestetik**) melalui 8 pertanyaan singkat beserta tips belajar praktis.

> **Catatan:** Aplikasi ini bersifat *client-side* murni tanpa login dan tanpa penyimpanan database. Data nama dan email pada form hanya bersifat dummy untuk mempersonalisasi tampilan hasil kuis.

## Tech Stack
- **Vue 3** (`<script setup lang="ts">`)
- **TypeScript** (strict mode)
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vitest 3** (unit test domain logic)
- **Docker Compose** (`node:22-alpine`)

## Menjalankan Secara Lokal (Docker Compose)

```bash
docker compose up -d --build
```

Setelah container berjalan, buka: **http://localhost:5173**

## Perintah Verifikasi

Jalankan melalui container Docker:

```bash
# Type checking
docker compose exec app npm run typecheck

# Unit tests
docker compose exec app npm run test:run

# Build production (menghasilkan folder dist/)
docker compose exec app npm run build

# Preview hasil build production di port 4173
docker compose run --rm -p 4173:4173 app npm run preview
```

## Deployment ke Vercel
Seluruh file konfigurasi berada langsung di root repository (`package.json`, `vite.config.ts`, `index.html`, `src/`) sehingga Vercel dapat mendeteksi Vite secara otomatis tanpa memerlukan `vercel.json`.

- **Build command:** `vue-tsc --noEmit && vite build`
- **Output directory:** `dist`
