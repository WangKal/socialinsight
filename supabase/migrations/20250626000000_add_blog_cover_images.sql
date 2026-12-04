alter table public.blog_posts
  add column if not exists cover_image_url text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'blog-covers',
  'blog-covers',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Blog covers are publicly readable" on storage.objects;
create policy "Blog covers are publicly readable"
  on storage.objects for select
  using (bucket_id = 'blog-covers');

drop policy if exists "Admins can upload blog covers" on storage.objects;
create policy "Admins can upload blog covers"
  on storage.objects for insert
  with check (
    bucket_id = 'blog-covers'
    and exists (
      select 1 from public.profiles
      where profiles.user_id = auth.uid()
        and profiles.role in ('admin', 'super_admin', 'super-admin')
    )
  );

drop policy if exists "Admins can update blog covers" on storage.objects;
create policy "Admins can update blog covers"
  on storage.objects for update
  using (
    bucket_id = 'blog-covers'
    and exists (
      select 1 from public.profiles
      where profiles.user_id = auth.uid()
        and profiles.role in ('admin', 'super_admin', 'super-admin')
    )
  );

drop policy if exists "Admins can delete blog covers" on storage.objects;
create policy "Admins can delete blog covers"
  on storage.objects for delete
  using (
    bucket_id = 'blog-covers'
    and exists (
      select 1 from public.profiles
      where profiles.user_id = auth.uid()
        and profiles.role in ('admin', 'super_admin', 'super-admin')
    )
  );
