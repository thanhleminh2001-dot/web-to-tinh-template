-- Chạy toàn bộ file này trong Supabase > SQL Editor (một lần)

create extension if not exists pgcrypto;

create table if not exists public.responses (
  id uuid primary key default gen_random_uuid(),
  response_code text not null unique,
  client_key text not null unique,          -- chống gửi trùng từ cùng một lần bấm
  name text not null,
  choice text not null check (choice in ('yes','time','friend')),
  message text,
  is_test boolean not null default false,
  ip_hash text,
  created_at timestamptz not null default now(),
  email_status text not null default 'pending' check (email_status in ('pending','sent','failed')),
  email_attempts int not null default 0,
  email_error text,
  email_id text
);
create index if not exists responses_ip_time on public.responses (ip_hash, created_at desc);

create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.site_settings (id) values (1) on conflict do nothing;

-- Bật RLS và KHÔNG tạo policy nào: chỉ server (service role key) đọc/ghi được.
alter table public.responses enable row level security;
alter table public.site_settings enable row level security;

-- Bucket ảnh PRIVATE (ảnh chỉ xem được qua link ký tạm thời do server tạo)
insert into storage.buckets (id, name, public) values ('photos', 'photos', false)
on conflict (id) do update set public = false;

-- Cấp quyền cho server (service_role) đọc/ghi hai bảng
grant usage on schema public to service_role;
grant all on table public.responses, public.site_settings to service_role;
