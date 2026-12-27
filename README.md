# CV Maharani Konstruksi — Company Profile & Portal Tender

Aplikasi **Company Profile & Portal Tender** modern untuk perusahaan jasa konstruksi CV di Indonesia, dibangun menggunakan **Next.js 15 (App Router, TypeScript)**, **Tailwind CSS v4**, **Framer Motion**, **Zod**, dan **Supabase (PostgreSQL, Auth, Storage, RLS)**.

## Fitur Utama

- **Beranda & Positioning**: Hero berkarakter teknik sipil (navy/slate gelap, safety amber, grid blueprint), badge legalitas (SBU, NIB/SIUJK, ISO 9001, K3 ISO 45001), statistik proyek, dan CTA WhatsApp cepat.
- **Portofolio Proyek Interaktif (`/proyek`)**: Filter kategori (`Gedung`, `Jalan & Jembatan`, `Infrastruktur`, `Renovasi`), modal detail teknis, dan **slider Before/After** pada proyek renovasi.
- **Profil, Layanan & Tenaga Ahli (`/profil`, `/layanan`)**: Visi-misi, struktur organisasi bersertifikat SKA/SKT, daftar legalitas lengkap, klasifikasi SBU, dan daftar peralatan/armada.
- **Kalkulator Estimasi Biaya / RAB Kasar (`/kalkulator`)**: Simulasi anggaran awal berdasarkan jenis pekerjaan, luas/lantai, zona IKK Indonesia, dan mutu bangunan dengan proporsi Material, Upah, Peralatan, Overhead & K3, serta PPN 11%.
- **Portal Tender & PDF Marketing Siap Cetak (`/tender`, `/company-profile-pdf`)**: Form lead gate (`pdf_leads`) yang membuka versi A4 print-ready 5 halaman lengkap dengan **QR Code website resmi**, legalitas, armada, portofolio, dan testimoni.
- **Form RFQ (`/rfq`)**: Validasi Zod, API route `/api/rfq`, terintegrasi dengan Supabase `rfq_inquiries`, serta konfirmasi cepat via WhatsApp.
- **Artikel Edukasi Konstruksi (`/artikel`)**: Blog teknis ramah SEO.
- **Panel Admin CRUD (`/admin`)**: Kelola proyek, ubah status RFQ, tinjau lead unduhan PDF, dan export CSV.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

> Aplikasi tetap berjalan mulus dalam **Demo Mode** meskipun kredensial Supabase belum diisi.

## Menghubungkan ke Supabase

1. Buat proyek baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor**, lalu jalankan isi file `supabase/schema.sql`.
3. Salin `.env.example` menjadi `.env.local` dan isi:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. Restart server Next.js.
