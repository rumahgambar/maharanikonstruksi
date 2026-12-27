-- =============================================================================
-- CV MAHARANI KONSTRUKSI — SUPABASE POSTGRESQL SCHEMA & RLS POLICIES
-- Jalankan script ini di Supabase Dashboard -> SQL Editor
-- =============================================================================

create extension if not exists "pgcrypto";

-- 0. ADMIN USERS
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null,
  role text not null default 'admin' check (role in ('superadmin', 'admin', 'estimator')),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Helper function: cek apakah user saat ini adalah admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1
    from public.admin_users
    where id = auth.uid() and is_active = true
  );
$$;

-- 1. PROJECTS (Portofolio Proyek)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in ('gedung', 'jalan_jembatan', 'infrastruktur', 'renovasi')),
  client_name text not null,
  location text not null,
  year integer not null,
  contract_value numeric(18, 2) not null default 0,
  scale_label text not null,
  status text not null default 'selesai' check (status in ('selesai', 'berjalan', 'tender')),
  summary text not null,
  specs jsonb not null default '[]'::jsonb,
  image_url text not null,
  before_image_url text,
  after_image_url text,
  duration_months integer not null default 6,
  is_featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. SERVICES (Layanan Teknik Sipil)
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category_code text not null,
  short_description text not null,
  full_description text not null,
  deliverables jsonb not null default '[]'::jsonb,
  sbu_code text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 3. TEAM MEMBERS (Struktur Organisasi & Tenaga Ahli SKA/SKT)
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  position text not null,
  department text not null,
  certification_type text not null, -- e.g. SKA Madya, SKA Muda, SKT
  certification_no text not null,
  experience_years integer not null default 5,
  specialization text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. CERTIFICATIONS (Legalitas & Sertifikasi: NIB, SBU, ISO, K3)
create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  name text not null,
  issuer text not null,
  certificate_number text not null,
  valid_until date,
  category text not null check (category in ('legalitas', 'sbu', 'iso', 'k3', 'bank')),
  is_verified boolean not null default true,
  document_url text,
  created_at timestamptz not null default now()
);

-- 5. TESTIMONIALS (Testimoni Klien & Mitra)
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_role text not null,
  company_name text not null,
  project_name text not null,
  quote text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  is_featured boolean not null default true,
  created_at timestamptz not null default now()
);

-- 6. RFQ INQUIRIES (Permintaan Penawaran / Tender)
create table if not exists public.rfq_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null default ('RFQ-' || upper(substring(gen_random_uuid()::text, 1, 8))),
  full_name text not null,
  company_name text not null,
  email text not null,
  phone text not null,
  project_category text not null check (project_category in ('gedung', 'jalan_jembatan', 'infrastruktur', 'renovasi', 'konsultasi')),
  location text not null,
  estimated_budget text not null,
  target_timeline text not null,
  description text not null,
  estimated_rab_value numeric(18, 2),
  status text not null default 'baru' check (status in ('baru', 'direview', 'penawaran_dikirim', 'menang', 'ditutup')),
  source text not null default 'website',
  created_at timestamptz not null default now()
);

-- 7. BLOG POSTS (Artikel Edukasi Konstruksi)
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null,
  content text not null,
  category text not null,
  author_name text not null,
  read_time_minutes integer not null default 5,
  image_url text,
  is_published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- 8. PDF LEADS (Tracking Unduhan Company Profile PDF)
create table if not exists public.pdf_leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  company_name text not null,
  email text not null,
  phone text not null,
  purpose text not null check (purpose in ('tender', 'vendor_list', 'penawaran_langsung', 'referensi')),
  downloaded_at timestamptz not null default now()
);

-- 9. EQUIPMENT (Daftar Peralatan & Armada Berat)
create table if not exists public.equipment (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  capacity text not null,
  quantity integer not null default 1,
  condition text not null default 'Laik Operasi',
  ownership text not null default 'Milik Sendiri',
  year_acquired integer not null default 2022,
  created_at timestamptz not null default now()
);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================================
alter table public.admin_users enable row level security;
alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.team_members enable row level security;
alter table public.certifications enable row level security;
alter table public.testimonials enable row level security;
alter table public.rfq_inquiries enable row level security;
alter table public.blog_posts enable row level security;
alter table public.pdf_leads enable row level security;
alter table public.equipment enable row level security;

-- Public READ-ONLY untuk konten profil & portofolio
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read services" on public.services for select using (is_active = true);
create policy "Public read team_members" on public.team_members for select using (true);
create policy "Public read certifications" on public.certifications for select using (true);
create policy "Public read testimonials" on public.testimonials for select using (true);
create policy "Public read blog_posts" on public.blog_posts for select using (is_published = true);
create policy "Public read equipment" on public.equipment for select using (true);

-- Public INSERT-ONLY untuk RFQ & Lead PDF
create policy "Public insert rfq_inquiries" on public.rfq_inquiries for insert with check (true);
create policy "Public insert pdf_leads" on public.pdf_leads for insert with check (true);

-- Admin FULL ACCESS untuk seluruh tabel
create policy "Admin full access admin_users" on public.admin_users for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin full access projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin full access services" on public.services for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin full access team_members" on public.team_members for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin full access certifications" on public.certifications for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin full access testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin full access rfq_inquiries" on public.rfq_inquiries for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin full access blog_posts" on public.blog_posts for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin full access pdf_leads" on public.pdf_leads for all using (public.is_admin()) with check (public.is_admin());
create policy "Admin full access equipment" on public.equipment for all using (public.is_admin()) with check (public.is_admin());

-- =============================================================================
-- STORAGE BUCKETS (Opsional — jalankan jika ingin upload gambar via Admin)
-- =============================================================================
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('company-docs', 'company-docs', true)
on conflict (id) do nothing;

-- Storage Policies
create policy "Public read project-images" on storage.objects for select using (bucket_id = 'project-images');
create policy "Admin upload project-images" on storage.objects for insert with check (bucket_id = 'project-images' and public.is_admin());
create policy "Admin delete project-images" on storage.objects for delete using (bucket_id = 'project-images' and public.is_admin());

create policy "Public read company-docs" on storage.objects for select using (bucket_id = 'company-docs');
create policy "Admin upload company-docs" on storage.objects for insert with check (bucket_id = 'company-docs' and public.is_admin());
