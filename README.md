# Sirkula

Sirkula adalah website responsif (mobile-first) yang membantu masyarakat memilah sampah rumah tangga dengan benar dan menyalurkannya ke TPS atau bank sampah terdekat. Edukasi, panduan instan, peta lokasi, dan tutorial daur ulang disatukan dalam satu tempat.

Dibangun untuk tugas mata kuliah Pemrograman Mobile sebagai website.

## Fitur

- **Beranda** — hero video drone TPA sampah yang loop dengan overlay hijau gelap, 4 kartu fitur, dan statistik singkat.
- **Edukasi** (`/edukasi`) — kartu fakta interaktif, filter artikel Organik/Anorganik/B3, detail artikel, dan kalkulator timbulan sampah.
- **Peta** (`/peta`) — Leaflet + OpenStreetMap, filter tipe lokasi dan jenis sampah, geolocation dengan fallback Jakarta, urutan jarak Haversine, dan tombol rute Google Maps.
- **Tanya Sirkula** (`/chat`) — chatbot pemilah sampah dengan pertanyaan cepat, riwayat tersimpan (lokal atau akun), indikator mengetik, dan tombol ulang saat error.
- **Galeri** (`/galeri`) — 8 tutorial daur ulang, filter jenis sampah, pencarian, halaman langkah demi langkah, dan progres per tutorial (lokal atau akun).
- **Akun** (`/masuk`, `/daftar`, `/akun`) — login email/password dengan Supabase Auth; progres tutorial dan riwayat chat ikut tersimpan ke akun.
- **Tentang** (`/tentang`) — latar belakang, SDGs, dan rencana pengembangan selanjutnya.

## Struktur Proyek

File dikelompokkan berdasarkan perannya: halaman (`app`), tampilan (`components`), logika dan data (`lib`), hooks (`hooks`), dan aset (`public`).

```text
sirkula/
├── app/                      # Routing & halaman (Next.js App Router)
│   ├── layout.tsx            # Layout utama: Navbar, konten, Footer, metadata
│   ├── page.tsx              # Halaman Beranda
│   ├── error.tsx             # Halaman error global
│   ├── not-found.tsx         # Halaman 404
│   ├── globals.css           # Gaya global Tailwind
│   ├── api/chat/route.ts     # Endpoint chatbot (LLM atau jawaban lokal)
│   ├── edukasi/              # /edukasi dan /edukasi/[id]
│   ├── peta/                 # /peta
│   ├── chat/                 # /chat
│   ├── galeri/               # /galeri dan /galeri/[id]
│   ├── tentang/              # /tentang
│   ├── masuk/                # /masuk
│   ├── daftar/               # /daftar
│   ├── akun/                 # /akun
│   └── auth/callback/        # Callback konfirmasi email Supabase Auth
├── components/
│   ├── layout/               # Navbar, Footer, Brand
│   ├── ui/                   # Komponen kecil reusable: AppIcon, GlassPanel, NavIcon, CategoryBadge
│   ├── auth/                 # AuthProvider, AuthForm, AkunClient
│   ├── home/                 # HeroSection
│   ├── edukasi/              # EdukasiClient, WasteCalculator
│   ├── peta/                 # PetaClient, MapView
│   ├── chat/                 # ChatClient
│   └── galeri/               # GaleriClient, TutorialDetail
├── lib/
│   ├── config/               # navigation.ts (daftar menu navigasi)
│   ├── data/                 # index.ts (query data), seed-data.ts, supabase.ts, types.ts
│   ├── supabase/             # client.ts & server.ts (Supabase Auth via @supabase/ssr)
│   ├── chat/                 # chat-prompt.ts, local-chat.ts
│   └── utils/                # calculator.ts, haversine.ts
├── hooks/                    # use-local-storage-string.ts, use-tutorial-progress.ts, use-chat-history.ts
├── public/                   # Aset statis: logo, maskot, gambar tutorial, video hero
├── proxy.ts                  # Refresh sesi Supabase Auth (pengganti middleware di Next.js 16)
├── supabase/                 # schema.sql dan seed.sql
├── .env.example              # Contoh variabel environment
├── next.config.ts            # Konfigurasi Next.js
├── tsconfig.json             # Konfigurasi TypeScript (alias @/* ke root)
├── eslint.config.mjs         # Konfigurasi ESLint
└── package.json              # Dependensi dan script npm
```

Alur kerjanya: halaman di `app/` memanggil fungsi data di `lib/data/`, lalu menampilkan komponen dari `components/` sesuai fiturnya. Komponen kecil yang dipakai lintas fitur ada di `components/ui/`, sedangkan logika murni (kalkulator, jarak Haversine) ada di `lib/utils/`.

## Teknologi

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Supabase (Postgres, read-only via RLS anon)
- Leaflet + OpenStreetMap
- Deploy siap untuk Vercel

## Cara Menjalankan

1. Pastikan Node.js 20+ dan npm sudah terpasang.
2. Masuk ke folder proyek:

   ```bash
   cd sirkula
   ```

3. Install dependensi (jika belum):

   ```bash
   npm install
   ```

4. Salin `.env.example` menjadi `.env.local`, lalu isi nilainya bila sudah punya layanan Supabase/LLM. Tanpa nilai pun aplikasi tetap berjalan memakai data seed lokal dan jawaban chatbot lokal.

5. Jalankan development server:

   ```bash
   npm run dev
   ```

   Jika PowerShell memblokir `npm` karena execution policy, gunakan:

   ```powershell
   npm.cmd run dev
   ```

6. Buka [http://localhost:3000](http://localhost:3000).

## Perintah Lain

```bash
npm run lint    # memeriksa kode
npm run build   # build produksi
npm run start   # menjalankan hasil build produksi
```

## Variabel Environment

| Variabel | Kegunaan |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL project Supabase (aman untuk frontend) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key Supabase (aman untuk frontend) |
| `LLM_API_KEY` | API key LLM untuk chatbot (hanya server) |
| `LLM_MODEL` | Nama model LLM untuk chatbot (hanya server) |
| `LLM_API_BASE` | Opsional, base URL endpoint OpenAI-compatible lain seperti OpenRouter (`https://openrouter.ai/api/v1`) atau Groq (`https://api.groq.com/openai/v1`) |

Jangan pernah menaruh `service_role` key Supabase atau API key LLM di kode frontend maupun commit ke Git.

## Integrasi Supabase

Jika `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` diisi, halaman Edukasi, Peta, dan Galeri otomatis membaca data dari Supabase. Jika belum diisi, aplikasi memakai data seed lokal di `lib/data/seed-data.ts`.

1. Buat project baru di [Supabase](https://supabase.com).
2. Buka SQL Editor, lalu jalankan isi `supabase/schema.sql`.
3. Jalankan isi `supabase/seed.sql` untuk mengisi data contoh.
4. Salin Project URL dan anon key ke `.env.local`.
5. Restart development server.

Skema memakai Row Level Security dengan satu policy `SELECT` untuk role `anon` pada tabel `locations`, `articles`, dan `tutorials`. Untuk fitur akun, tabel `profiles`, `tutorial_progress`, dan `chat_messages` hanya bisa diakses pemiliknya (role `authenticated`, `auth.uid() = user_id`). Profil user dibuat otomatis oleh trigger `on_auth_user_created` saat pendaftaran.

### Mengaktifkan Login

1. Jalankan ulang `supabase/schema.sql` di SQL Editor Supabase (menambahkan tabel `tutorial_progress` dan `chat_messages`).
2. Di dashboard Supabase, buka **Authentication → Providers → Email** dan pastikan aktif. Matikan **Confirm email** bila ingin langsung masuk setelah daftar (opsional untuk demo).
3. Buka **Authentication → URL Configuration**, tambahkan `http://localhost:3000/auth/callback` (dan URL domain saat deploy) ke **Redirect URLs**.
4. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di `.env.local`, lalu restart server.

Tanpa env Supabase, halaman `/masuk` dan `/akun` menampilkan pemberitahuan konfigurasi, dan progres tutorial serta riwayat chat tetap disimpan di `localStorage` seperti sebelumnya.

## Chatbot

Endpoint `POST /api/chat` menerima body:

```json
{ "messages": [{ "role": "user", "content": "Kulit telur masuk sampah apa?" }] }
```

dan mengembalikan `{ "reply": "..." }`. Riwayat dibatasi 10 pesan terakhir dan tiap pesan maksimal 500 karakter.

- Jika `LLM_API_KEY` dan `LLM_MODEL` diisi, server memanggil endpoint OpenAI-compatible (`api.openai.com`; otomatis memakai endpoint OpenAI-compatible Gemini jika nama model diawali `gemini`). Set `LLM_API_BASE` untuk provider lain yang OpenAI-compatible, seperti OpenRouter atau Groq.
- Jika key belum diisi atau panggilan LLM gagal, server memakai jawaban lokal berbasis aturan agar chatbot tetap bisa didemokan.
- API key hanya dipakai di server Route Handler dan tidak pernah dikirim ke browser.

## Catatan Data

- Semua 19 lokasi seed di area Jabodetabek memiliki `is_sample = true` dan ditandai "Data contoh" di antarmuka. Ganti dengan data riil sebelum demo.
- Klaim statistik (misalnya 60% sampah rumah tangga tidak dipilah dari KLHK) ditandai sebagai klaim yang perlu diverifikasi sebelum ditampilkan sebagai fakta final.
- Progres tutorial dan riwayat chat disimpan di `localStorage` browser saat belum login, lalu otomatis tersimpan ke akun Supabase setelah login.

## Deploy ke Vercel

1. Push repository ke GitHub.
2. Import project di [Vercel](https://vercel.com/new).
3. Tambahkan environment variable yang dibutuhkan di **Project Settings → Environment Variables**.
4. Deploy. Framework preset Next.js terdeteksi otomatis.
