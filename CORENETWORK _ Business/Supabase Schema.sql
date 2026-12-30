-- =====================================================================
-- CV. CORENETWORK | Business Suite — Supabase (PostgreSQL) Schema
-- Jalankan seluruh skrip ini di Supabase Dashboard > SQL Editor
-- =====================================================================

-- 1. Helper function untuk memperbarui kolom updated_at otomatis
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Tabel Company Profile (1 baris utama per workspace)
create table if not exists public.company_profile (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text default '',
  sector text default '',
  description text default '',
  vision text default '',
  mission text default '',
  address text default '',
  phone text default '',
  email text default '',
  website text default '',
  npwp text default '',
  established text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Tabel Workspace Settings
create table if not exists public.workspace_settings (
  id uuid primary key default gen_random_uuid(),
  owner_name text not null default 'Owner',
  owner_role text not null default 'Administrator',
  owner_initials text not null default 'OW' check (char_length(owner_initials) between 1 and 2),
  quote_prefix text not null default 'CN-QT',
  default_tax_pct numeric(5,2) not null default 11 check (default_tax_pct between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Tabel Layanan (Services)
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Jaringan',
  price numeric(15,2) not null default 0 check (price >= 0),
  unit text not null default 'paket',
  description text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Tabel Portfolio
create table if not exists public.portfolio (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  client text not null,
  category text not null default 'Jaringan',
  year text not null,
  summary text default '',
  impact text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Tabel Pelanggan (Clients)
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  pic text default '',
  phone text default '',
  email text default '',
  address text default '',
  status text not null default 'Prospek' check (status in ('Aktif', 'Prospek', 'Nonaktif')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Tabel Proyek (Projects)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  client_id uuid references public.clients(id) on delete set null,
  client_name text not null default '',
  value numeric(15,2) not null default 0 check (value >= 0),
  deadline date,
  progress integer not null default 0 check (progress between 0 and 100),
  status text not null default 'Perencanaan' check (status in ('Perencanaan', 'Berjalan', 'Selesai', 'Tertunda')),
  notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Tabel Penawaran (Quotes) & Detail Item (Quote Items)
create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,
  date date not null default current_date,
  client_id uuid references public.clients(id) on delete set null,
  client_name text not null,
  tax_pct numeric(5,2) not null default 11 check (tax_pct between 0 and 100),
  status text not null default 'Draft' check (status in ('Draft', 'Terkirim', 'Disetujui', 'Ditolak')),
  notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.quote_items (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.quotes(id) on delete cascade,
  name text not null,
  qty integer not null default 1 check (qty >= 1),
  price numeric(15,2) not null default 0 check (price >= 0),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 9. Tabel Inventaris (Inventory)
create table if not exists public.inventory (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  category text not null default 'Jaringan',
  stock integer not null default 0 check (stock >= 0),
  min_stock integer not null default 2 check (min_stock >= 0),
  price numeric(15,2) not null default 0 check (price >= 0),
  location text default 'Rak A-1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. Tabel Keuangan (Finance Transactions)
create table if not exists public.finance_transactions (
  id uuid primary key default gen_random_uuid(),
  date date not null default current_date,
  type text not null check (type in ('income', 'expense')),
  category text not null,
  description text not null,
  reference text default '',
  amount numeric(15,2) not null check (amount >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =====================================================================
-- INDEXES (untuk performa filter & dashboard)
-- =====================================================================
create index if not exists idx_clients_status on public.clients(status);
create index if not exists idx_projects_status on public.projects(status);
create index if not exists idx_projects_client_id on public.projects(client_id);
create index if not exists idx_quotes_date on public.quotes(date desc);
create index if not exists idx_quotes_status on public.quotes(status);
create index if not exists idx_quote_items_quote_id on public.quote_items(quote_id);
create index if not exists idx_inventory_category on public.inventory(category);
create index if not exists idx_finance_date on public.finance_transactions(date desc);
create index if not exists idx_finance_type on public.finance_transactions(type);

-- =====================================================================
-- TRIGGERS updated_at
-- =====================================================================
drop trigger if exists trg_company_profile_updated_at on public.company_profile;
create trigger trg_company_profile_updated_at
  before update on public.company_profile
  for each row execute function public.set_updated_at();

drop trigger if exists trg_workspace_settings_updated_at on public.workspace_settings;
create trigger trg_workspace_settings_updated_at
  before update on public.workspace_settings
  for each row execute function public.set_updated_at();

drop trigger if exists trg_services_updated_at on public.services;
create trigger trg_services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

drop trigger if exists trg_portfolio_updated_at on public.portfolio;
create trigger trg_portfolio_updated_at
  before update on public.portfolio
  for each row execute function public.set_updated_at();

drop trigger if exists trg_clients_updated_at on public.clients;
create trigger trg_clients_updated_at
  before update on public.clients
  for each row execute function public.set_updated_at();

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists trg_quotes_updated_at on public.quotes;
create trigger trg_quotes_updated_at
  before update on public.quotes
  for each row execute function public.set_updated_at();

drop trigger if exists trg_inventory_updated_at on public.inventory;
create trigger trg_inventory_updated_at
  before update on public.inventory
  for each row execute function public.set_updated_at();

drop trigger if exists trg_finance_transactions_updated_at on public.finance_transactions;
create trigger trg_finance_transactions_updated_at
  before update on public.finance_transactions
  for each row execute function public.set_updated_at();

-- =====================================================================
-- VIEW RINGKASAN (Opsional, mempermudah Dashboard & Laporan)
-- =====================================================================
create or replace view public.v_quote_totals as
select
  q.id,
  q.number,
  q.date,
  q.client_name,
  q.status,
  q.tax_pct,
  coalesce(sum(qi.qty * qi.price), 0) as subtotal,
  round(coalesce(sum(qi.qty * qi.price), 0) * (q.tax_pct / 100.0)) as tax_amount,
  coalesce(sum(qi.qty * qi.price), 0) + round(coalesce(sum(qi.qty * qi.price), 0) * (q.tax_pct / 100.0)) as grand_total
from public.quotes q
left join public.quote_items qi on qi.quote_id = q.id
group by q.id;

-- =====================================================================
-- ROW LEVEL SECURITY (RLS)
-- Default aman: hanya pengguna yang login (authenticated) via Supabase Auth
-- yang dapat membaca dan mengubah data.
-- =====================================================================
alter table public.company_profile enable row level security;
alter table public.workspace_settings enable row level security;
alter table public.services enable row level security;
alter table public.portfolio enable row level security;
alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.quotes enable row level security;
alter table public.quote_items enable row level security;
alter table public.inventory enable row level security;
alter table public.finance_transactions enable row level security;

do $$
declare
  t text;
  tables text[] := array[
    'company_profile',
    'workspace_settings',
    'services',
    'portfolio',
    'clients',
    'projects',
    'quotes',
    'quote_items',
    'inventory',
    'finance_transactions'
  ];
begin
  foreach t in array tables loop
    execute format('drop policy if exists "authenticated_full_access" on public.%I', t);
    execute format(
      'create policy "authenticated_full_access" on public.%I for all to authenticated using (true) with check (true)',
      t
    );
  end loop;
end $$;

-- =====================================================================
-- DATA AWAL / SEED (selaras dengan contoh di app.js)
-- Hapus bagian ini jika ingin memulai dari tabel kosong.
-- =====================================================================
insert into public.company_profile (name, tagline, sector, description, vision, mission, address, phone, email, website, npwp, established)
select
  'CV. CORENETWORK',
  'Connecting Technology, Building the Future.',
  'IT Infrastructure, Networking, CCTV & Software Solutions',
  'Mitra teknologi terpercaya untuk instalasi jaringan fiber optik, sistem keamanan CCTV, pengembangan aplikasi bisnis, serta pemeliharaan infrastruktur IT bagi perusahaan, sekolah, dan instansi.',
  'Menjadi perusahaan solusi teknologi dan jaringan terdepan yang andal, efisien, dan berdampak nyata di Indonesia.',
  'Menyediakan layanan instalasi dan pengembangan sistem berkualitas tinggi, respons cepat, serta dukungan purna jual berkelanjutan.',
  'Jl. Teknologi Raya No. 18, Surabaya, Jawa Timur',
  '+62 812-3456-7890',
  'halo@corenetwork.id',
  'https://corenetwork.id',
  '01.234.567.8-601.000',
  '2021'
where not exists (select 1 from public.company_profile);

insert into public.workspace_settings (owner_name, owner_role, owner_initials, quote_prefix, default_tax_pct)
select 'Owner', 'Administrator', 'OW', 'CN-QT', 11
where not exists (select 1 from public.workspace_settings);

insert into public.services (name, category, price, unit, description)
select * from (values
  ('Instalasi Jaringan LAN & Fiber Optik', 'Jaringan', 4500000, 'paket', 'Perencanaan topologi, penarikan kabel UTP/FO, terminasi rack server, dan pengujian kecepatan jaringan.'),
  ('Paket CCTV IP Camera 8 Channel', 'Keamanan', 8500000, 'paket', 'Pemasangan 8 kamera IP outdoor/indoor, NVR, konfigurasi monitoring jarak jauh via smartphone.'),
  ('Pembuatan Website & Aplikasi Bisnis', 'Software', 12000000, 'proyek', 'Pengembangan web profil perusahaan, sistem kasir/inventory, atau dashboard manajemen sesuai kebutuhan.'),
  ('Maintenance IT & Mikrotik Bulanan', 'Managed Service', 2500000, 'bulan', 'Monitoring router Mikrotik, manajemen bandwidth, backup konfigurasi, dan kunjungan teknis berkala.')
) as v(name, category, price, unit, description)
where not exists (select 1 from public.services);

insert into public.portfolio (title, client, category, year, summary, impact)
select * from (values
  ('Upgrade Backbone Fiber Optik Kampus', 'Politeknik Harapan Bangsa', 'Jaringan', '2026', 'Integrasi 6 gedung menggunakan jalur fiber optik 10Gbps dan manajemen VLAN terpusat.', 'Downtime jaringan turun hingga 92% dalam 3 bulan pertama.'),
  ('Sistem CCTV & Akses Kontrol Gudang', 'PT. Sinar Logistik Nusantara', 'Keamanan', '2026', 'Pemasangan 24 titik kamera IP 4MP dengan perekaman NVR RAID dan akses pintu RFID.', 'Pengawasan 24/7 terintegrasi langsung ke ruang keamanan pusat.'),
  ('Aplikasi Inventory & Penawaran Web', 'CV. Mandiri Teknik', 'Software', '2025', 'Digitalisasi pencatatan stok sparepart, riwayat servis, dan cetak penawaran otomatis.', 'Waktu penyusunan laporan stok berkurang dari 2 hari menjadi 10 menit.')
) as v(title, client, category, year, summary, impact)
where not exists (select 1 from public.portfolio);

insert into public.inventory (sku, name, category, stock, min_stock, price, location) values
  ('NET-MK-4011', 'Mikrotik RB4011iGS+RM', 'Router', 3, 4, 3450000, 'Rak A-1'),
  ('NET-UTP-C6', 'Kabel UTP Cat6 305m', 'Kabel', 12, 5, 1550000, 'Rak B-2'),
  ('SEC-IPC-4M', 'IP Camera Outdoor 4MP PoE', 'CCTV', 6, 6, 890000, 'Rak C-1'),
  ('NET-SFP-10G', 'Transceiver SFP+ 10G Singlemode', 'Fiber Optik', 2, 5, 420000, 'Laci A-3'),
  ('NET-SW-24P', 'Switch Managed 24 Port PoE+', 'Switch', 5, 2, 4100000, 'Rak A-2')
on conflict (sku) do nothing;