# Sirkula

Sirkula adalah website responsif (mobile-first) yang membantu masyarakat memilah sampah rumah tangga dengan benar dan menyalurkannya ke TPS atau bank sampah terdekat. Edukasi, panduan instan, peta lokasi, dan tutorial daur ulang disatukan dalam satu tempat.

Dibangun untuk tugas mata kuliah Pemrograman Mobile sebagai website.

## Fitur

- **Beranda** — hero beranimasi dengan maskot, 4 kartu fitur, dan statistik singkat.
- **Edukasi** (`/edukasi`) — kartu fakta interaktif, filter artikel Organik/Anorganik/B3, detail artikel, dan kalkulator timbulan sampah.
- **Peta** (`/peta`) — Leaflet + OpenStreetMap, filter tipe lokasi dan jenis sampah, geolocation dengan fallback Jakarta, urutan jarak Haversine, dan tombol rute Google Maps.
- **Tanya Sirkula** (`/chat`) — chatbot pemilah sampah dengan pertanyaan cepat, riwayat di localStorage, indikator mengetik, dan tombol ulang saat error.
- **Galeri** (`/galeri`) — 8 tutorial daur ulang, filter jenis sampah, pencarian, halaman langkah demi langkah, dan progres lokal per tutorial.
- **Tentang** (`/tentang`) — latar belakang, SDGs, dan rencana pengembangan selanjutnya.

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

Jangan pernah menaruh `service_role` key Supabase atau API key LLM di kode frontend maupun commit ke Git.

## Integrasi Supabase

Jika `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` diisi, halaman Edukasi, Peta, dan Galeri otomatis membaca data dari Supabase. Jika belum diisi, aplikasi memakai data seed lokal di `lib/seed-data.ts`.

1. Buat project baru di [Supabase](https://supabase.com).
2. Buka SQL Editor, lalu jalankan isi `supabase/schema.sql`.
3. Jalankan isi `supabase/seed.sql` untuk mengisi data contoh.
4. Salin Project URL dan anon key ke `.env.local`.
5. Restart development server.

Skema memakai Row Level Security dengan satu policy `SELECT` untuk role `anon` pada tabel `locations`, `articles`, dan `tutorials`. Tidak ada policy insert, update, atau delete dari klien.

## Chatbot

Endpoint `POST /api/chat` menerima body:

```json
{ "messages": [{ "role": "user", "content": "Kulit telur masuk sampah apa?" }] }
```

dan mengembalikan `{ "reply": "..." }`. Riwayat dibatasi 10 pesan terakhir dan tiap pesan maksimal 500 karakter.

- Jika `LLM_API_KEY` dan `LLM_MODEL` diisi, server memanggil endpoint OpenAI-compatible (`api.openai.com`; otomatis memakai endpoint OpenAI-compatible Gemini jika nama model diawali `gemini`).
- Jika key belum diisi atau panggilan LLM gagal, server memakai jawaban lokal berbasis aturan agar chatbot tetap bisa didemokan.
- API key hanya dipakai di server Route Handler dan tidak pernah dikirim ke browser.

## Catatan Data

- Semua 19 lokasi seed di area Jabodetabek memiliki `is_sample = true` dan ditandai "Data contoh" di antarmuka. Ganti dengan data riil sebelum demo.
- Klaim statistik (misalnya 60% sampah rumah tangga tidak dipilah dari KLHK) ditandai sebagai klaim yang perlu diverifikasi sebelum ditampilkan sebagai fakta final.
- Progres tutorial dan riwayat chat disimpan di `localStorage` browser, tanpa login.

## Deploy ke Vercel

1. Push repository ke GitHub.
2. Import project di [Vercel](https://vercel.com/new).
3. Tambahkan environment variable yang dibutuhkan di **Project Settings → Environment Variables**.
4. Deploy. Framework preset Next.js terdeteksi otomatis.
