import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getOrdersByTenant, getTenantBySlug } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";
import { isSupabaseAdminConfigured } from "@/lib/supabase-admin";

const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  "sofa-jaya": "/sofa-malang/admin",
  "gorden-indah": "/gorden-malang/admin",
};

async function AdminContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (LEGACY_SLUG_REDIRECTS[slug]) {
    redirect(LEGACY_SLUG_REDIRECTS[slug]);
  }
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
      adminWriteReady={isSupabaseAdminConfigured}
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
        <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center text-sm text-stone-600">
          Memuat dashboard admin...
        </div>
      }
    >
      <AdminContent params={params} />
    </Suspense>
  );
}
