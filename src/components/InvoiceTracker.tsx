"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Search,
} from "lucide-react";
import { WORKSHOP_STAGES, formatRupiah } from "@/lib/demo-data";
import type { Order, Tenant } from "@/types";

interface InvoiceTrackerProps {
  tenant: Tenant;
  initialInvoice?: string;
  initialOrder: Order | null;
  sampleInvoices: string[];
}

export function InvoiceTracker({
  tenant,
  initialInvoice = "",
  initialOrder,
  sampleInvoices,
}: InvoiceTrackerProps) {
  const [query, setQuery] = useState(initialInvoice);
  const [order, setOrder] = useState<Order | null>(initialOrder);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(Boolean(initialInvoice));

  const handleSearch = async (codeToSearch?: string) => {
    const code = (codeToSearch ?? query).trim().toUpperCase();
    if (!code) return;

    setQuery(code);
    setLoading(true);
    setSearched(true);

    try {
      const res = await fetch(
        `/api/orders/track?tenantId=${encodeURIComponent(
          tenant.id
        )}&invoice=${encodeURIComponent(code)}`
      );
      if (res.ok) {
        const data = await res.json();
        setOrder(data.order ?? null);
      } else {
        setOrder(null);
      }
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
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="border-b border-neutral-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href={`/${tenant.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke {tenant.name}</span>
          </Link>
          <span className="text-xs font-medium text-neutral-400">
            Tracking Pesanan
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10 space-y-8">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
            Cek Status Pengerjaan & Invoice
          </h1>
          <p className="text-sm text-neutral-600">
            Masukkan nomor invoice yang diberikan admin workshop setelah DP.
          </p>
        </div>

        {/* Search Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="flex gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: INV-2611-001"
              className="w-full rounded-xl border border-neutral-300 bg-white pl-10 pr-4 py-3 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50 transition"
          >
            {loading ? "Mencari..." : "Cek Status"}
          </button>
        </form>

        {/* Demo Quick Chips */}
        {sampleInvoices.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <span>Coba contoh invoice:</span>
            {sampleInvoices.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleSearch(code)}
                className="font-mono rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-neutral-700 hover:bg-neutral-100"
              >
                {code}
              </button>
            ))}
          </div>
        )}

        {/* Result */}
        {searched && !loading && !order && (
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8 text-center space-y-2">
            <p className="font-semibold text-neutral-900">
              Invoice &ldquo;{query}&rdquo; tidak ditemukan
            </p>
            <p className="text-sm text-neutral-500">
              Pastikan kode invoice sesuai dengan yang dikirim admin workshop.
            </p>
          </div>
        )}

        {order && (
          <div className="space-y-6">
            {/* Summary Card */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-100 pb-4">
                <div>
                  <span className="text-xs font-mono text-neutral-500">
                    {order.invoice_code}
                  </span>
                  <h2 className="text-lg font-bold text-neutral-900 mt-0.5">
                    {order.customer_name}
                  </h2>
                  <p className="text-sm text-neutral-600 mt-1">
                    {order.item_summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 text-white px-3 py-1 text-xs font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{order.current_stage}</span>
                </span>
              </div>

              {/* Payment Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#FAFAFA] border border-neutral-200 p-3.5">
                  <p className="text-xs text-neutral-500">Total Pesanan</p>
                  <p className="text-base font-bold text-neutral-900 mt-0.5">
                    {formatRupiah(order.total_amount)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAFAFA] border border-neutral-200 p-3.5">
                  <p className="text-xs text-neutral-500">DP Diterima</p>
                  <p className="text-base font-bold text-emerald-700 mt-0.5">
                    {formatRupiah(order.dp_amount)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#FAFAFA] border border-neutral-200 p-3.5">
                  <p className="text-xs text-neutral-500">Sisa Pelunasan</p>
                  <p className="text-base font-bold text-neutral-900 mt-0.5">
                    {formatRupiah(remainingAmount)}
                  </p>
                </div>
              </div>

              {order.estimated_done && (
                <div className="flex items-center gap-2 text-xs text-neutral-600">
                  <Calendar className="w-4 h-4 text-neutral-400" />
                  <span>
                    Estimasi selesai:{" "}
                    <strong className="text-neutral-900">
                      {order.estimated_done}
                    </strong>
                  </span>
                </div>
              )}
            </div>

            {/* Stage Progress Stepper */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-900">
                Tahapan Pengerjaan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {WORKSHOP_STAGES.map((stage, idx) => {
                  const isDone =
                    activeStageIndex >= 0 && idx <= activeStageIndex;
                  return (
                    <div
                      key={stage}
                      className={`rounded-xl border p-3 text-xs ${
                        isDone
                          ? "border-neutral-900 bg-neutral-900 text-white"
                          : "border-neutral-200 bg-neutral-50 text-neutral-400"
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
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
              <h3 className="text-sm font-semibold text-neutral-900">
                Catatan Progres Workshop
              </h3>
              {order.logs && order.logs.length > 0 ? (
                <div className="space-y-4 border-l-2 border-neutral-200 pl-4 ml-1.5">
                  {order.logs.map((log) => (
                    <div key={log.id} className="relative space-y-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-900 absolute -left-[21px] top-1.5" />
                      <p className="text-xs font-mono text-neutral-400">
                        {new Date(log.created_at).toLocaleString("id-ID", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                      <p className="text-sm font-semibold text-neutral-900">
                        {log.stage}
                      </p>
                      {log.note && (
                        <p className="text-sm text-neutral-600">{log.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-500">
                  Belum ada catatan progres tambahan.
                </p>
              )}
            </div>

            {/* Phase 2 Payment Gateway Hook */}
            {remainingAmount > 0 && (
              <div className="rounded-2xl border border-dashed border-neutral-300 bg-[#FAFAFA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-neutral-900 flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4" />
                    <span>Siap Melunasi Sisa Tagihan?</span>
                  </p>
                  <p className="text-xs text-neutral-500">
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
                  className="shrink-0 rounded-xl border border-neutral-900 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-900 hover:bg-neutral-900 hover:text-white transition text-center"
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
