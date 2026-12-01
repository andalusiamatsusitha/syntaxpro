import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { InvoiceTracker } from "@/components/InvoiceTracker";
import {
  getOrderByInvoice,
  getOrdersByTenant,
  getTenantBySlug,
} from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";

const LEGACY_SLUG_REDIRECTS: Record<string, string> = {
  "sofa-jaya": "/sofa-malang/track",
  "gorden-indah": "/gorden-malang/track",
};

async function TrackContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ inv?: string }>;
}) {
  const { slug } = await params;
  const { inv } = await searchParams;
  if (LEGACY_SLUG_REDIRECTS[slug]) {
    const query = inv ? `?inv=${encodeURIComponent(inv)}` : "";
    redirect(`${LEGACY_SLUG_REDIRECTS[slug]}${query}`);
  }

  const tenant = await getTenantBySlug(slug);
  if (!tenant) {
    notFound();
  }

  const [initialOrder, tenantOrders] = await Promise.all([
    inv ? getOrderByInvoice(tenant.id, inv) : Promise.resolve(null),
    getOrdersByTenant(tenant.id),
  ]);

  const sampleInvoices = tenantOrders.slice(0, 3).map((o) => o.invoice_code);

  return (
    <InvoiceTracker
      tenant={tenant}
      initialInvoice={inv ?? ""}
      initialOrder={initialOrder}
      sampleInvoices={sampleInvoices}
      isDemoMode={!isSupabaseConfigured}
    />
  );
}

export default function TenantTrackPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ inv?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-sm text-stone-600">
          Memuat halaman tracking...
        </div>
      }
    >
      <TrackContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
