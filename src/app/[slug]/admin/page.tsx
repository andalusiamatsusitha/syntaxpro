import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getOrdersByTenant, getTenantBySlug } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";

async function AdminContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tenant = await getTenantBySlug(slug);
  if (!tenant) {
    notFound();
  }

  const orders = await getOrdersByTenant(tenant.id);

  return (
    <AdminDashboard
      tenant={tenant}
      initialOrders={orders}
      supabaseReady={isSupabaseConfigured}
    />
  );
}

export default function TenantAdminPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center text-sm text-neutral-500">
          Memuat dashboard admin...
        </div>
      }
    >
      <AdminContent params={params} />
    </Suspense>
  );
}
