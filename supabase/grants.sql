-- Grant API role access for Supabase PostgREST (safe to run multiple times)
grant usage on schema public to anon, authenticated, service_role;

grant select on public.tenants to anon, authenticated;
grant select on public.products to anon, authenticated;
grant select on public.orders to anon, authenticated;
grant select on public.order_logs to anon, authenticated;
grant insert on public.leads to anon, authenticated;

grant all on public.products to authenticated;
grant all on public.orders to authenticated;
grant all on public.order_logs to authenticated;

grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;
