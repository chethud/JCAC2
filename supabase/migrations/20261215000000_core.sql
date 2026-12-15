create table public.profiles(id uuid primary key references auth.users on delete cascade,admin boolean not null default false);
alter table profiles enable row level security;
create policy self on profiles for select to authenticated using(auth.uid()=id);
create function public.is_admin() returns boolean language sql stable security invoker set search_path='' as $$
 select exists(select 1 from public.profiles where id=auth.uid() and admin)
$$;
grant select on profiles to authenticated;
create table content(
 id uuid primary key default gen_random_uuid(),
 kind text not null check(kind in ('pages','slides','events','courses','spaces','gallery','festivals','workshops','exhibitions','journal','settings','announcements')),
 slug text not null check(slug ~ '^[a-z0-9-]+(/[a-z0-9-]+)*$'), title text not null check(length(trim(title))>0),
 image text not null default '',body text not null default '',category text not null default '',
 starts timestamptz, ends timestamptz,booking text, capacity integer check(capacity>0),
 published boolean not null default true,featured boolean not null default false,position int default 0,
 created_at timestamptz default now(),updated_at timestamptz default now(),
 unique(kind,slug),check(kind<>'events' or starts is not null),check(ends>starts),check(booking is distinct from 'internal' or (capacity is not null and kind='events'))
);
create index on content(published,position);
create table submissions(id uuid primary key default gen_random_uuid(),kind text not null check(kind in ('newsletter','contact','volunteer','events','courses','spaces','workshops')),subject uuid references content on delete restrict,email text not null,name text,phone text,message text,attendees int check(attendees between 1 and 10),consent boolean not null check(consent),created_at timestamptz default now());
create unique index registration_once on submissions(subject,email) where kind='events';
create unique index subscribe_once on submissions(email) where kind='newsletter';
create index on submissions(created_at);
create table rate_limits(bucket text primary key,hits int not null,started timestamptz default now());
create table audit_logs(id uuid primary key default gen_random_uuid(),actor uuid,action text,record_id uuid,created_at timestamptz default now());
alter table content enable row level security;
alter table submissions enable row level security;
alter table rate_limits enable row level security;
alter table audit_logs enable row level security;
grant select on content to anon, authenticated;
grant insert,update,delete on content to authenticated;
grant select on submissions,audit_logs to authenticated;
create policy read_live on content for select using(published);
create policy editorial on content for all to authenticated using(is_admin()) with check(is_admin());
create policy private_data on submissions for select to authenticated using(is_admin());
create policy history on audit_logs for select to authenticated using(is_admin());
create function track_content() returns trigger language plpgsql security definer set search_path='' as $$
begin
insert into public.audit_logs(actor,action,record_id) values(auth.uid(),tg_op,coalesce(new.id,old.id));
if tg_op='DELETE' then return old; end if;
new.updated_at=now();return new;
end $$;
create trigger content_history before insert or update or delete on content for each row execute function track_content();
create function receive(payload jsonb, client_hash text) returns void language plpgsql security invoker set search_path=public as $$
declare
 e content%rowtype;
 k text:=payload->>'kind';
 s uuid:=(payload->>'subject')::uuid;
 n int:=(payload->>'count')::int;
 h int;
begin
 insert into rate_limits(bucket,hits) values(client_hash,1) on conflict(bucket) do update set
 hits=case when rate_limits.started < now()-interval '10 minutes' then 1 else rate_limits.hits+1 end,
 started=case when rate_limits.started < now()-interval '10 minutes' then now() else rate_limits.started end returning hits into h;
 if h>6 then raise exception 'Limit'; end if;
 if k in ('events','courses','spaces','workshops') then
 select * into strict e from content where id=s and kind=k and published for update;
 if k='events' and (e.booking is distinct from 'internal' or e.starts<=now() or n is null or
 (select coalesce(sum(attendees),0) from submissions where subject=s and kind='events')+n>e.capacity) then raise exception 'Closed';end if;
 elsif s is not null then raise exception 'Invalid'; end if;
 insert into submissions(kind,subject,email,name,phone,message,attendees,consent)
 values(k,s,lower(trim(payload->>'email')),payload->>'name',payload->>'phone',payload->>'message',n,(payload->>'consent')::boolean);
end $$;
revoke all on function receive(jsonb,text) from public,anon,authenticated;
grant execute on function receive(jsonb,text) to service_role;
grant all on rate_limits,content,submissions to service_role;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('media','media',true,8388608,array['image/png','image/webp','image/jpeg','image/avif']);
create policy media_management on storage.objects for all to authenticated using(bucket_id='media' and public.is_admin()) with check(bucket_id='media' and public.is_admin());
