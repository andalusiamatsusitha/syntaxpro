import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { getAllTenants } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/supabase";

async function TenantList() {
  const tenants = await getAllTenants();
  const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A27]";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {tenants.map((tenant) => (
        <div
          key={tenant.id}
          className="rounded-xl border border-stone-200 bg-white p-6 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#8C4A27]">
                {tenant.business_type}
              </span>
              <span className="text-xs font-mono text-stone-600">
                /{tenant.slug}
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#1C1917]">{tenant.name}</h2>
            <p className="text-sm text-stone-600">{tenant.tagline}</p>
          </div>

          <div className="space-y-2.5 pt-2">
            <Link
              href={`/${tenant.slug}`}
              className={`w-full inline-flex items-center justify-between rounded-lg bg-[#8C4A27] px-4 min-h-[44px] text-sm font-semibold text-white hover:bg-[#733C1F] transition ${focusRing}`}
            >
              <span>Buka Configurator Interaktif</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href={`/${tenant.slug}/track`}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 px-3 min-h-[44px] text-xs font-medium text-[#1C1917] hover:bg-stone-50 transition ${focusRing}`}
              >
                <Search className="w-3.5 h-3.5" />
                <span>Cek Invoice</span>
              </Link>
              <Link
                href={`/${tenant.slug}/admin`}
                className={`inline-flex items-center justify-center rounded-lg border border-stone-300 px-3 min-h-[44px] text-xs font-medium text-[#1C1917] hover:bg-stone-50 transition ${focusRing}`}
              >
                <span>Admin Panel</span>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#1C1917] flex flex-col">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span className="font-bold tracking-tight text-[#1C1917]">
            Workshop Studio
          </span>
          <span className="text-xs text-stone-600 font-medium">
            {isSupabaseConfigured ? "Multi-Tenant" : "[DEMO] Data Contoh"}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-12 space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold text-[#8C4A27]">
            Configurator & Invoice Tracking
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917]">
            Simulasi Harga Custom & Pantau Progres Workshop
          </h1>
          <p className="text-stone-600 text-base leading-relaxed">
            Satu sistem untuk usaha custom sofa maupun interior & gorden. Pilih
            salah satu toko di bawah ini untuk melihat tampilan interaktif, cek
            status invoice, dan panel admin.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] p-6 text-sm text-stone-600">
              Memuat daftar toko...
            </div>
          }
        >
          <TenantList />
        </Suspense>
      </main>
    </div>
  );
}
