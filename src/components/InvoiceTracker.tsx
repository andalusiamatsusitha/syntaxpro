"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Search } from "lucide-react";
import { WORKSHOP_STAGES, formatRupiah } from "@/lib/demo-data";
import type { Order, Tenant } from "@/types";

interface InvoiceTrackerProps {
  tenant: Tenant;
  initialInvoice?: string;
  initialOrder: Order | null;
  sampleInvoices: string[];
  isDemoMode: boolean;
}

export function InvoiceTracker({
  tenant,
  initialInvoice = "",
  initialOrder,
  sampleInvoices,
  isDemoMode,
}: InvoiceTrackerProps) {
  const [query, setQuery] = useState(initialInvoice);
  const [order, setOrder] = useState<Order | null>(initialOrder);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searched, setSearched] = useState(Boolean(initialInvoice));

  const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A27]";

  const handleSearch = async (codeToSearch?: string) => {
    const code = (codeToSearch ?? query).trim().toUpperCase();
    if (!code) {
      setErrorMsg("Masukkan nomor invoice terlebih dahulu.");
      return;
    }

    setQuery(code);
    setLoading(true);
    setErrorMsg(null);
    setSearched(true);

    try {
      const res = await fetch(
        `/api/orders/track?tenantId=${encodeURIComponent(
          tenant.id
        )}&invoice=${encodeURIComponent(code)}`
      );
      if (!res.ok) {
        throw new Error(`Server merespons status ${res.status}`);
      }
      const data = await res.json();
      setOrder(data.order ?? null);
    } catch {
      setOrder(null);
      setErrorMsg(
        "Gagal menghubungi server tracking. Periksa koneksi Anda lalu coba lagi."
      );
    } finally {
      setLoading(false);
    }
  };

  const remainingAmount = order
    ? Math.max(0, order.total_amount - order.dp_amount)
    : 0;

  const activeStageIndex = order
    ? WORKSHOP_STAGES.findIndex(
        (s) => s.toLowerCase() === order.current_stage.toLowerCase()
      )
    : -1;

  return (
    <div className="min-h-screen bg-white text-[#1C1917]">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 min-h-16 py-2 flex items-center justify-between gap-4">
          <Link
            href={`/${tenant.slug}`}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 min-h-[44px] text-sm font-medium text-stone-700 hover:text-[#1C1917] hover:bg-stone-100 transition ${focusRing}`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke {tenant.name}</span>
          </Link>
          <span className="text-xs font-medium text-stone-600">
            Tracking Pesanan
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-[#1C1917]">
            Cek Status Pengerjaan & Invoice
          </h1>
          <p className="text-sm text-stone-600">
            Masukkan nomor invoice yang diberikan admin workshop setelah DP.
          </p>
        </div>

        {/* Search Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: INV-2611-001"
              aria-label="Nomor Invoice"
              className={`w-full min-h-[44px] rounded-lg border border-stone-300 bg-white pl-10 pr-4 py-2.5 text-sm font-mono uppercase text-[#1C1917] placeholder:text-stone-500 ${focusRing}`}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`min-h-[44px] rounded-lg bg-[#8C4A27] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#733C1F] disabled:opacity-50 transition ${focusRing}`}
          >
            {loading ? "Mencari..." : "Cek Status"}
          </button>
        </form>

        {/* Demo Quick Chips */}
        {sampleInvoices.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
            <span>{isDemoMode ? "[CONTOH] Coba invoice:" : "Coba invoice:"}</span>
            {sampleInvoices.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleSearch(code)}
                className={`font-mono rounded-lg border border-stone-300 bg-[#F7F5F0] px-3.5 min-h-[44px] text-xs font-medium text-[#1C1917] hover:bg-stone-200 transition ${focusRing}`}
              >
                {code}
              </button>
            ))}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div
            role="status"
            className="rounded-xl border border-stone-200 bg-[#F7F5F0] p-6 text-center text-sm text-stone-700"
          >
            Memeriksa status invoice...
          </div>
        )}

        {/* Error State */}
        {!loading && errorMsg && (
          <div
            role="alert"
            className="rounded-xl border border-red-300 bg-red-50 p-5 text-sm text-red-900 space-y-2"
          >
            <p className="font-semibold">Terjadi Kendala</p>
            <p>{errorMsg}</p>
          </div>
        )}

        {/* Empty / Not Found State */}
        {searched && !loading && !errorMsg && !order && (
          <div className="rounded-xl border border-stone-200 bg-[#F7F5F0] p-8 text-center space-y-2">
            <p className="font-semibold text-[#1C1917]">
              Invoice &ldquo;{query}&rdquo; tidak ditemukan
            </p>
            <p className="text-sm text-stone-600">
              Pastikan kode invoice sesuai dengan yang dikirim admin workshop.
            </p>
          </div>
        )}

        {/* Order Detail */}
        {!loading && !errorMsg && order && (
          <div className="space-y-6">
            <div className="rounded-xl border border-stone-200 bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-4">
                <div>
                  <span className="text-xs font-mono font-medium text-stone-600">
                    {order.invoice_code}
                  </span>
                  <h2 className="text-lg font-bold text-[#1C1917] mt-0.5">
                    {order.customer_name}
                  </h2>
                  <p className="text-sm text-stone-600 mt-1">
                    {order.item_summary}
                  </p>
                </div>
                <span className="inline-flex items-center rounded-lg bg-[#8C4A27] text-white px-3 py-1.5 text-xs font-semibold">
                  {order.current_stage}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#F7F5F0] border border-stone-200 p-3.5">
                  <p className="text-xs text-stone-600">Total Pesanan</p>
                  <p className="text-base font-bold text-[#1C1917] mt-0.5">
                    {formatRupiah(order.total_amount)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7F5F0] border border-stone-200 p-3.5">
                  <p className="text-xs text-stone-600">DP Diterima</p>
                  <p className="text-base font-bold text-emerald-800 mt-0.5">
                    {formatRupiah(order.dp_amount)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7F5F0] border border-stone-200 p-3.5">
                  <p className="text-xs text-stone-600">Sisa Pelunasan</p>
                  <p className="text-base font-bold text-[#1C1917] mt-0.5">
                    {formatRupiah(remainingAmount)}
                  </p>
                </div>
              </div>

              {order.estimated_done && (
                <p className="text-xs text-stone-600">
                  Estimasi selesai:{" "}
                  <strong className="text-[#1C1917]">
                    {order.estimated_done}
                  </strong>
                </p>
              )}
            </div>

            {/* Stage Progress Stepper */}
            <div className="rounded-xl border border-stone-200 bg-white p-6 space-y-4">
              <h3 className="text-sm font-semibold text-[#1C1917]">
                Tahapan Pengerjaan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {WORKSHOP_STAGES.map((stage, idx) => {
                  const isDone =
                    activeStageIndex >= 0 && idx <= activeStageIndex;
                  return (
                    <div
                      key={stage}
                      className={`rounded-lg border p-3 text-xs ${
                        isDone
                          ? "border-[#1C1917] bg-[#1C1917] text-white"
                          : "border-stone-200 bg-[#F7F5F0] text-stone-600"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono">0{idx + 1}</span>
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <p className="font-medium leading-snug">{stage}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detailed Logs */}
            <div className="rounded-xl border border-stone-200 bg-white p-6 space-y-4">
              <h3 className="text-sm font-semibold text-[#1C1917]">
                Catatan Progres Workshop
              </h3>
              {order.logs && order.logs.length > 0 ? (
                <div className="space-y-4 border-l-2 border-stone-200 pl-4 ml-1.5">
                  {order.logs.map((log) => (
                    <div key={log.id} className="relative space-y-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#8C4A27] absolute -left-[21px] top-1.5" />
                      <p className="text-xs font-mono text-stone-600">
                        {new Date(log.created_at).toLocaleString("id-ID", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                      <p className="text-sm font-semibold text-[#1C1917]">
                        {log.stage}
                      </p>
                      {log.note && (
                        <p className="text-sm text-stone-700">{log.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-stone-600">
                  Belum ada catatan progres tambahan.
                </p>
              )}
            </div>

            {/* Pelunasan CTA */}
            {remainingAmount > 0 && (
              <div className="rounded-xl border border-stone-300 bg-[#F7F5F0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#1C1917]">
                    Siap Melunasi Sisa Tagihan?
                  </p>
                  <p className="text-xs text-stone-600">
                    Pembayaran pelunasan dapat dilakukan saat barang siap kirim
                    atau langsung di workshop.
                  </p>
                </div>
                <a
                  href={`https://wa.me/${tenant.whatsapp_number}?text=${encodeURIComponent(
                    `Halo ${tenant.name}, saya ingin konfirmasi pelunasan untuk invoice ${order.invoice_code}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`shrink-0 inline-flex items-center justify-center rounded-lg border border-[#8C4A27] bg-white px-4 min-h-[44px] text-xs font-semibold text-[#8C4A27] hover:bg-[#8C4A27] hover:text-white transition ${focusRing}`}
                >
                  Konfirmasi Pelunasan via WA
                </a>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
