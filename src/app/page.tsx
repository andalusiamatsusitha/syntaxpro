import Link from "next/link";
import { ArrowRight, Search, Wrench } from "lucide-react";
import { getAllTenants } from "@/lib/data";

export default async function HomePage() {
  const tenants = await getAllTenants();

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col">
      <header className="border-b border-neutral-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span className="font-bold tracking-tight text-neutral-900">
            Workshop Studio
          </span>
          <span className="text-xs text-neutral-500 font-medium">
            Multi-Tenant Demo
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 py-14 space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="inline-block rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
            Clean Configurator + Invoice Tracking
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
            Simulasi Harga Custom & Pantau Progres Workshop
          </h1>
          <p className="text-neutral-600 text-base leading-relaxed">
            Satu sistem untuk usaha custom sofa maupun interior & gorden. Pilih
            salah satu demo toko di bawah ini untuk melihat tampilan interaktif,
            cek status invoice, dan panel admin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tenants.map((tenant) => (
            <div
              key={tenant.id}
              className="rounded-2xl border border-neutral-200 bg-white p-6 flex flex-col justify-between space-y-6 hover:border-neutral-300 transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-semibold text-neutral-400">
                    {tenant.business_type}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">
                    /{tenant.slug}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-neutral-900">
                  {tenant.name}
                </h2>
                <p className="text-sm text-neutral-600">{tenant.tagline}</p>
              </div>

              <div className="space-y-2.5 pt-2">
                <Link
                  href={`/${tenant.slug}`}
                  className="w-full inline-flex items-center justify-between rounded-xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition"
                >
                  <span>Buka Configurator Interaktif</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/${tenant.slug}/track`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 transition"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Cek Invoice</span>
                  </Link>
                  <Link
                    href={`/${tenant.slug}/admin`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 transition"
                  >
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Admin Panel</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
