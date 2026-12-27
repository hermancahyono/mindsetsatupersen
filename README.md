# Mindset Satu Persen — Static Funnel Website

Landing page & funnel statis (React + TypeScript + Vite + Tailwind CSS v4) untuk channel YouTube **Mindset Satu Persen** (@mindsetsatupersen05). Seluruh konversi pengunjung diarahkan ke **Bot/Komunitas Telegram** — tanpa login, tanpa CMS, tanpa backend.

## Alur Funnel

1. **Navbar** — satu CTA: *Gabung Telegram* → `community`
2. **Hero** — *Ambil Template Arus Kas Gratis (via Telegram)* → `freeTemplate` + *Coba Kalkulator 1%* → `#kalkulator`
3. **Lead Magnet Strip** — penawaran **Starter Kit Arus Kas Tani & Lahan Sempit (Gratis)** + alur 3 langkah
4. **TopicsSection** — galeri video YouTube; modal video punya CTA *Diskusikan topik ini di Telegram*
5. **CalculatorSection** — kalkulator 50/30/20 & dana darurat + **Box Hasil dinamis** dengan CTA *Simpan Ringkasan & Diskusikan Kondisi Lahan/Modal di Telegram* → `calcResult`
6. **ProductsSection** — Value Ladder 3 kartu + strip rekomendasi alat:
   - Gratis — Starter Kit Arus Kas Tani & Ternak (`freeTemplate`)
   - Rp29.000 — Playbook & Paket SOP Lahan Sempit PDF (`playbook`)
   - Rp49.000/sesi — Jasa Bedah Lahan & Hitung Modal (`bedahLahan`)
   - Strip **Rekomendasi Alat & Sarana Rumahan** — `afiliasiAlat`
7. **TestimonialSection → FaqSection → Footer** (link YouTube, Channel Telegram, navigasi section)

## Edit Konten

Semua konten terpusat di **`src/data/siteConfig.ts`**:

- `TELEGRAM_CONFIG` — `botUsername`, `channelUrl`, dan `deepLinks` (`freeTemplate`, `community`, `playbook`, `bedahLahan`, `afiliasiAlat`, `calcResult`)
- `YOUTUBE_CHANNEL_URL`, `CHANNEL_STATS`
- `FREE_VIDEOS` — daftar video pilihan
- `LEAD_MAGNET` — isi penawaran Starter Kit Arus Kas Tani & Lahan Sempit
- `PRODUCTS` — 3 produk digital (harga, fitur, CTA, deep link)
- `TOOLS_RECOMMENDATION` — strip rekomendasi alat & sarana rumahan
- `TESTIMONIALS`, `FAQS`

> Ganti `botUsername`/deep link placeholder dengan akun Bot Telegram asli sebelum live.

## Menjalankan Lokal

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # output ke dist/
npm run preview
npm run lint     # tsc --noEmit
```

## Deploy

- **Netlify:** sudah ada `netlify.toml` dan `public/_redirects` (SPA fallback). Build command `npm run build`, publish `dist`.
- **Static hosting / aaPanel:** upload hasil `dist/`, arahkan document root ke `dist`, tambahkan SPA fallback `try_files $uri $uri/ /index.html;`.

## Struktur Proyek

```text
├── index.html                  # SEO, Open Graph, favicon
├── netlify.toml / public/      # Konfigurasi deploy & aset statis (favicon, og-image, robots)
├── src/
│   ├── App.tsx                 # Susunan section funnel + state modal video
│   ├── main.tsx
│   ├── index.css               # Tailwind CSS v4, font & smooth scroll offset
│   ├── types.ts                # Interface konten
│   ├── data/siteConfig.ts      # SATU sumber konten & konfigurasi Telegram
│   └── components/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── AboutSection.tsx
│       ├── LeadMagnetStrip.tsx
│       ├── TopicsSection.tsx
│       ├── VideoModal.tsx
│       ├── CalculatorSection.tsx
│       ├── ProductsSection.tsx
│       ├── TestimonialSection.tsx
│       ├── FaqSection.tsx
│       └── Footer.tsx
```

Tidak ada autentikasi, data member, CMS, maupun penyimpanan `localStorage` di aplikasi.
