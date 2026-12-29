-- AETHERIS Next.js — schema for Neon Postgres
create table if not exists admin_users (
  id serial primary key,
  email text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);
create table if not exists resources (
  id text primary key,
  slug text not null unique,
  title text not null,
  field text not null default 'tech',
  category text not null default 'autre',
  kind text not null default 'guide',
  summary text not null default '',
  body text not null default '',
  contributor text not null default '',
  published boolean not null default false,
  published_on text not null default ''
);
create table if not exists posts (
  id text primary key,
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  kind text not null default 'note',
  published boolean not null default false,
  published_on text not null default ''
);
create table if not exists inquiries (
  id serial primary key,
  intent text not null default 'contact',
  name text not null,
  email text not null,
  organization text not null default '',
  message text not null,
  created_at timestamptz not null default now(),
  seen boolean not null default false
);
