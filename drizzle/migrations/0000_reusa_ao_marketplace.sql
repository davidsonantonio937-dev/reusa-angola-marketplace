create table public.profiles (id uuid primary key references auth.users(id) on delete cascade, full_name text not null, phone text not null, province text not null, municipality text not null default '', account_type text not null default 'buyer' check (account_type in ('buyer','seller')), seller_kind text check (seller_kind is null or seller_kind in ('individual','shop')), identity_verified boolean not null default false, created_at timestamptz not null default now());
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "Profiles readable by their owner" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "Profiles inserted by their owner" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "Profiles updated by their owner" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create table public.listings (id uuid primary key default gen_random_uuid(), seller_id uuid not null references public.profiles(id) on delete cascade, title text not null check (char_length(title)>=10), category text not null, description text not null check (char_length(description)>=20), price_kz bigint not null check (price_kz>0), province text not null, municipality text not null default '', item_condition text not null, image_urls text[] not null default '{}', video_url text, status text not null default 'active' check (status in ('active','paused','sold','removed','pending')), passport_code text unique, risk_level text not null default 'low' check (risk_level in ('low','medium','high')), views integer not null default 0, created_at timestamptz not null default now());
grant select, insert, update, delete on public.listings to authenticated;
grant all on public.listings to service_role;
alter table public.listings enable row level security;
create policy "Active listing and seller read access" on public.listings for select to authenticated using (status='active' or auth.uid()=seller_id);
create policy "Seller inserts own listing" on public.listings for insert to authenticated with check (auth.uid()=seller_id);
create policy "Seller updates own listing" on public.listings for update to authenticated using (auth.uid()=seller_id) with check (auth.uid()=seller_id);
create policy "Seller deletes own listing" on public.listings for delete to authenticated using (auth.uid()=seller_id);
create index listings_search_idx on public.listings (status,category,province);

create table public.passports (id uuid primary key default gen_random_uuid(), listing_id uuid not null references public.listings(id) on delete cascade, passport_code text not null unique, submitted_by uuid not null references public.profiles(id) on delete cascade, photo_url text not null, video_url text not null, owner_history jsonb not null default '[]'::jsonb, complaint_count integer not null default 0, created_at timestamptz not null default now());
grant select, insert, update on public.passports to authenticated;
grant all on public.passports to service_role;
alter table public.passports enable row level security;
create policy "Passport owner read" on public.passports for select to authenticated using (auth.uid()=submitted_by);
create policy "Passport owner create" on public.passports for insert to authenticated with check (auth.uid()=submitted_by);
create policy "Passport owner update" on public.passports for update to authenticated using (auth.uid()=submitted_by) with check (auth.uid()=submitted_by);

create table public.conversations (id uuid primary key default gen_random_uuid(), listing_id uuid not null references public.listings(id) on delete cascade, buyer_id uuid not null references public.profiles(id) on delete cascade, seller_id uuid not null references public.profiles(id) on delete cascade, offered_price_kz bigint, status text not null default 'active' check (status in ('active','closed','ordered')), created_at timestamptz not null default now(), unique (listing_id,buyer_id));
grant select, insert, update on public.conversations to authenticated;
grant all on public.conversations to service_role;
alter table public.conversations enable row level security;
create policy "Only participants read conversations" on public.conversations for select to authenticated using (auth.uid()=buyer_id or auth.uid()=seller_id);
create policy "Buyer starts a conversation" on public.conversations for insert to authenticated with check (auth.uid()=buyer_id);
create policy "Only participants update conversations" on public.conversations for update to authenticated using (auth.uid()=buyer_id or auth.uid()=seller_id) with check (auth.uid()=buyer_id or auth.uid()=seller_id);

create table public.messages (id uuid primary key default gen_random_uuid(), conversation_id uuid not null references public.conversations(id) on delete cascade, sender_id uuid not null references public.profiles(id) on delete cascade, body text not null check (char_length(body) between 1 and 2000), attachment_url text, created_at timestamptz not null default now());
grant select, insert on public.messages to authenticated;
grant all on public.messages to service_role;
alter table public.messages enable row level security;
create policy "Participants read messages" on public.messages for select to authenticated using (exists (select 1 from public.conversations c where c.id=conversation_id and (c.buyer_id=auth.uid() or c.seller_id=auth.uid())));
create policy "Participants send their own messages" on public.messages for insert to authenticated with check (auth.uid()=sender_id and exists (select 1 from public.conversations c where c.id=conversation_id and (c.buyer_id=auth.uid() or c.seller_id=auth.uid())));

create table public.orders (id uuid primary key default gen_random_uuid(), listing_id uuid not null references public.listings(id), buyer_id uuid not null references public.profiles(id), seller_id uuid not null references public.profiles(id), product_price_kz bigint not null check (product_price_kz>0), platform_fee_kz bigint not null default 0, payment_method text not null, status text not null default 'awaiting_payment' check (status in ('awaiting_payment','receipt_review','held_in_vault','delivered','awaiting_release_code','disputed','released','locked','cancelled')), receipt_url text, operation_reference text unique, release_code_hash text, release_code_expires_at timestamptz, failed_code_attempts integer not null default 0, dispute_reason text, delivered_at timestamptz, released_at timestamptz, created_at timestamptz not null default now());
grant select on public.orders to authenticated;
grant insert (listing_id,buyer_id,seller_id,product_price_kz,platform_fee_kz,payment_method) on public.orders to authenticated;
grant all on public.orders to service_role;
alter table public.orders enable row level security;
create policy "Only participants read their orders" on public.orders for select to authenticated using (auth.uid()=buyer_id or auth.uid()=seller_id);
create policy "Buyer creates order for self" on public.orders for insert to authenticated with check (auth.uid()=buyer_id);
create index orders_participants_status_idx on public.orders (buyer_id,seller_id,status);

create or replace function public.settle_vault_order(_order_id uuid, _action text, _code text default null, _release_hash text default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare o public.orders%rowtype;
begin
  select * into o from public.orders where id=_order_id for update;
  if not found or (auth.uid() is distinct from o.buyer_id and auth.uid() is distinct from o.seller_id) then raise exception 'Not authorized'; end if;
  if _action='confirm_delivery' then
    if auth.uid()<>o.buyer_id or o.status<>'held_in_vault' then raise exception 'Invalid delivery transition'; end if;
    update public.orders set status='awaiting_release_code',release_code_hash=_release_hash,release_code_expires_at=now()+interval '24 hours',delivered_at=now() where id=_order_id;
    return jsonb_build_object('status','awaiting_release_code');
  elsif _action='dispute' then
    if auth.uid()<>o.buyer_id or o.status<>'held_in_vault' then raise exception 'Invalid dispute transition'; end if;
    update public.orders set status='disputed' where id=_order_id;
    return jsonb_build_object('status','disputed');
  elsif _action='release' then
    if auth.uid()<>o.seller_id or o.status<>'awaiting_release_code' then raise exception 'Invalid release transition'; end if;
    if o.release_code_expires_at<now() then raise exception 'Release code expired'; end if;
    if _code !~ '^[0-9]{4}$' or encode(sha256(convert_to(_code,'UTF8')),'hex')<>o.release_code_hash then
      if o.failed_code_attempts+1>=3 then update public.orders set failed_code_attempts=failed_code_attempts+1,status='locked' where id=_order_id; return jsonb_build_object('status','locked','attempts',3); end if;
      update public.orders set failed_code_attempts=failed_code_attempts+1 where id=_order_id;
      return jsonb_build_object('status','incorrect','attempts',o.failed_code_attempts+1);
    end if;
    update public.orders set status='released',released_at=now(),release_code_hash=null where id=_order_id;
    return jsonb_build_object('status','released');
  elsif _action='renew_code' then
    if auth.uid()<>o.buyer_id or o.status<>'awaiting_release_code' or o.release_code_expires_at>=now() then raise exception 'Code cannot be renewed yet'; end if;
    update public.orders set release_code_hash=_release_hash,release_code_expires_at=now()+interval '24 hours',failed_code_attempts=0 where id=_order_id;
    return jsonb_build_object('status','awaiting_release_code');
  end if;
  raise exception 'Unsupported action';
end;
$$;
revoke all on function public.settle_vault_order(uuid,text,text,text) from public,anon;
grant execute on function public.settle_vault_order(uuid,text,text,text) to authenticated;

create table public.reports (id uuid primary key default gen_random_uuid(), reporter_id uuid not null references public.profiles(id) on delete cascade, listing_id uuid references public.listings(id) on delete set null, reported_user_id uuid references public.profiles(id) on delete set null, reason text not null, description text not null check (char_length(description) between 20 and 2000), evidence_url text, status text not null default 'pending' check (status in ('pending','reviewing','resolved','dismissed')), created_at timestamptz not null default now());
grant select, insert on public.reports to authenticated;
grant all on public.reports to service_role;
alter table public.reports enable row level security;
create policy "Reporter can view own reports" on public.reports for select to authenticated using (auth.uid()=reporter_id);
create policy "Signed-in users submit own reports" on public.reports for insert to authenticated with check (auth.uid()=reporter_id);

create table public.reviews (id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade, reviewer_id uuid not null references public.profiles(id), reviewee_id uuid not null references public.profiles(id), rating integer not null check (rating between 1 and 5), comment text not null check (char_length(comment) between 10 and 1200), created_at timestamptz not null default now(), unique (order_id,reviewer_id));
grant select, insert on public.reviews to authenticated;
grant all on public.reviews to service_role;
alter table public.reviews enable row level security;
create policy "Participants read reviews" on public.reviews for select to authenticated using (auth.uid()=reviewer_id or auth.uid()=reviewee_id);
create policy "Order participants review completed orders" on public.reviews for insert to authenticated with check (auth.uid()=reviewer_id and exists (select 1 from public.orders o where o.id=order_id and o.status='released' and (o.buyer_id=auth.uid() or o.seller_id=auth.uid()) and (o.buyer_id=reviewee_id or o.seller_id=reviewee_id) and auth.uid()<>reviewee_id));

create table public.notifications (id uuid primary key default gen_random_uuid(), user_id uuid not null references public.profiles(id) on delete cascade, type text not null, title text not null, body text not null, is_read boolean not null default false, created_at timestamptz not null default now());
grant select, insert, update on public.notifications to authenticated;
grant all on public.notifications to service_role;
alter table public.notifications enable row level security;
create policy "Users read own notifications" on public.notifications for select to authenticated using (auth.uid()=user_id);
create policy "Users mark own notifications read" on public.notifications for update to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);

create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade, role text not null check (role in ('admin','moderator','buyer','seller')), unique (user_id,role));
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users read own roles" on public.user_roles for select to authenticated using (auth.uid()=user_id);

create or replace function public.has_role(_user_id uuid,_role text) returns boolean language sql stable security definer set search_path = '' as $$ select exists (select 1 from public.user_roles where user_id=_user_id and role=_role); $$;
revoke all on function public.has_role(uuid,text) from public,anon;
grant execute on function public.has_role(uuid,text) to authenticated,service_role;

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
declare kind text;
begin
  kind := case when new.raw_user_meta_data->>'account_type'='seller' then 'seller' else 'buyer' end;
  insert into public.profiles(id,full_name,phone,province,municipality,account_type,seller_kind)
  values(new.id,coalesce(new.raw_user_meta_data->>'full_name','Utilizador'),coalesce(new.raw_user_meta_data->>'phone',''),coalesce(new.raw_user_meta_data->>'province','Luanda'),coalesce(new.raw_user_meta_data->>'municipality',''),kind,nullif(new.raw_user_meta_data->>'seller_kind',''));
  insert into public.user_roles(user_id,role) values(new.id,kind);
  return new;
end;
$$;
revoke all on function public.handle_new_user() from public,anon,authenticated;
create trigger on_auth_user_created_reusa after insert on auth.users for each row execute function public.handle_new_user();

create policy "Moderators read all reports" on public.reports for select to authenticated using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'moderator'));
create policy "Moderators update report status" on public.reports for update to authenticated using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'moderator')) with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'moderator'));
create policy "Moderators read all listings" on public.listings for select to authenticated using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'moderator'));
create policy "Moderators update listings" on public.listings for update to authenticated using (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'moderator')) with check (public.has_role(auth.uid(),'admin') or public.has_role(auth.uid(),'moderator'));