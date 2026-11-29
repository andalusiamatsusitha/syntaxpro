import { DEMO_ORDERS, DEMO_PRODUCTS, DEMO_TENANTS } from "@/lib/demo-data";
import { getSupabaseClient } from "@/lib/supabase";
import type { Order, Product, Tenant } from "@/types";

export async function getAllTenants(): Promise<Tenant[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return DEMO_TENANTS;

  const { data, error } = await supabase
    .from("tenants")
    .select("*")
    .order("created_at", { ascending: true });

  if (error || !data || data.length === 0) return DEMO_TENANTS;
  return data as Tenant[];
}

export async function getTenantBySlug(slug: string): Promise<Tenant | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return DEMO_TENANTS.find((t) => t.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("tenants")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    return DEMO_TENANTS.find((t) => t.slug === slug) ?? null;
  }
  return data as Tenant;
}

export async function getProductsByTenant(tenantId: string): Promise<Product[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return DEMO_PRODUCTS.filter((p) => p.tenant_id === tenantId);
  }

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("tenant_id", tenantId)
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error || !data || data.length === 0) {
    return DEMO_PRODUCTS.filter((p) => p.tenant_id === tenantId);
  }
  return data as Product[];
}

export async function getOrderByInvoice(
  tenantId: string,
  invoiceCode: string
): Promise<Order | null> {
  const cleanCode = invoiceCode.trim().toUpperCase();
  if (!cleanCode) return null;

  const supabase = getSupabaseClient();
  if (!supabase) {
    return (
      DEMO_ORDERS.find(
        (o) =>
          o.tenant_id === tenantId && o.invoice_code.toUpperCase() === cleanCode
      ) ?? null
    );
  }

  const { data: order, error } = await supabase
    .from("orders")
    .select("*")
    .eq("tenant_id", tenantId)
    .eq("invoice_code", cleanCode)
    .maybeSingle();

  if (error || !order) {
    return (
      DEMO_ORDERS.find(
        (o) =>
          o.tenant_id === tenantId && o.invoice_code.toUpperCase() === cleanCode
      ) ?? null
    );
  }

  const { data: logs } = await supabase
    .from("order_logs")
    .select("*")
    .eq("order_id", order.id)
    .order("created_at", { ascending: false });

  return {
    ...(order as Order),
    logs: (logs ?? []) as Order["logs"],
  };
}

export async function getOrdersByTenant(tenantId: string): Promise<Order[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return DEMO_ORDERS.filter((o) => o.tenant_id === tenantId);
  }

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("tenant_id", tenantId)
    .order("created_at", { ascending: false });

  if (error || !data) {
    return DEMO_ORDERS.filter((o) => o.tenant_id === tenantId);
  }

  return data as Order[];
}
