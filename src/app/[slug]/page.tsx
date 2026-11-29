import { Suspense } from "react";
import { notFound } from "next/navigation";
import { StoreConfigurator } from "@/components/StoreConfigurator";
import { getProductsByTenant, getTenantBySlug } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";

async function StoreContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tenant = await getTenantBySlug(slug);
  if (!tenant) {
    notFound();
  }

  const products = await getProductsByTenant(tenant.id);
  return (
    <StoreConfigurator
      tenant={tenant}
      products={products}
      isDemoMode={!isSupabaseConfigured}
    />
  );
}

export default function TenantStorePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-sm text-stone-600">
          Memuat konfigurator...
        </div>
      }
    >
      <StoreContent params={params} />
    </Suspense>
  );
}
