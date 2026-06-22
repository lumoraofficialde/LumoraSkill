create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('featured', 'standard')),
  badge text,
  title text not null,
  description text,
  author text,
  category text not null,
  category_color text not null,
  media_url text not null,
  display_order integer not null unique,
  created_at timestamptz not null default now()
);

alter table public.blog_posts enable row level security;

grant select on public.blog_posts to anon, authenticated;

drop policy if exists "Blog posts are publicly readable" on public.blog_posts;

create policy "Blog posts are publicly readable"
on public.blog_posts
for select
to anon, authenticated
using (true);

insert into public.blog_posts (
  type,
  badge,
  title,
  description,
  author,
  category,
  category_color,
  media_url,
  display_order
)
values
  (
    'featured',
    'Aktuell wichtig',
    'E-Passbild: digital ans Amt',
    'Wir fotografieren biometrisch, prüfen das Bild vor Ort und übertragen es digital an das Bürgeramt. Ausdrucke bekommen Sie direkt dazu.',
    'Fotoecke Rheine',
    'Passfotos',
    '#c20012',
    '/assets/site/fotoecke/feature-studio-setup.mp4',
    1
  ),
  (
    'standard',
    null,
    'Bewerbungsfotos mit ruhigem Licht',
    null,
    null,
    'Bewerbung',
    '#252b4c',
    '/assets/site/fotoecke/feature-print-counter.mp4',
    2
  ),
  (
    'standard',
    null,
    'Auswahl direkt am Bildschirm',
    null,
    null,
    'Beratung',
    '#6f7378',
    '/assets/site/fotoecke/feature-selection-screen.mp4',
    3
  ),
  (
    'standard',
    null,
    'Portraits, Alben und Rahmen',
    null,
    null,
    'Portrait',
    '#7d1a4a',
    '/assets/site/fotoecke/feature-albums-frames.mp4',
    4
  )
on conflict (display_order)
do update set
  type = excluded.type,
  badge = excluded.badge,
  title = excluded.title,
  description = excluded.description,
  author = excluded.author,
  category = excluded.category,
  category_color = excluded.category_color,
  media_url = excluded.media_url;
