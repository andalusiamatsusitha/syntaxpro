"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy, PlusCircle } from "lucide-react";
import { WORKSHOP_STAGES, formatRupiah } from "@/lib/demo-data";
import type { Order, Tenant } from "@/types";

interface AdminDashboardProps {
  tenant: Tenant;
  initialOrders: Order[];
  supabaseReady: boolean;
}

export function AdminDashboard({
  tenant,
  initialOrders,
  supabaseReady,
}: AdminDashboardProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // New Order Form State
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [itemSummary, setItemSummary] = useState("");
  const [totalAmount, setTotalAmount] = useState("3500000");
  const [dpAmount, setDpAmount] = useState("1500000");

  // Update Stage Form State
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    initialOrders[0]?.id ?? ""
  );
  const [newStage, setNewStage] = useState<string>(WORKSHOP_STAGES[1]);
  const [stageNote, setStageNote] = useState("");

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !itemSummary.trim()) return;

    const now = new Date();
    const yy = String(now.getFullYear()).slice(-2);
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const seq = String(orders.length + 1).padStart(3, "0");
    const invoiceCode = `INV-${yy}${mm}-${seq}`;

    const newOrder: Order = {
      id: `local-${Date.now()}`,
      tenant_id: tenant.id,
      invoice_code: invoiceCode,
      customer_name: customerName.trim(),
      customer_phone: customerPhone.trim(),
      item_summary: itemSummary.trim(),
      total_amount: Number(totalAmount) || 0,
      dp_amount: Number(dpAmount) || 0,
      payment_status: "dp",
      current_stage: WORKSHOP_STAGES[0],
      estimated_done: null,
      created_at: now.toISOString(),
      logs: [
        {
          id: `log-${Date.now()}`,
          order_id: `local-${Date.now()}`,
          stage: WORKSHOP_STAGES[0],
          note: "Order didaftarkan oleh admin workshop.",
          created_at: now.toISOString(),
        },
      ],
    };

    setOrders([newOrder, ...orders]);
    setSelectedOrderId(newOrder.id);
    setCustomerName("");
    setCustomerPhone("");
    setItemSummary("");
  };

  const handleUpdateStage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderId) return;

    setOrders((prev) =>
      prev.map((o) =>
        o.id === selectedOrderId
          ? {
              ...o,
              current_stage: newStage,
              logs: [
                {
                  id: `log-${Date.now()}`,
                  order_id: o.id,
                  stage: newStage,
                  note: stageNote.trim() || `Status diperbarui ke ${newStage}`,
                  created_at: new Date().toISOString(),
                },
                ...(o.logs ?? []),
              ],
            }
          : o
      )
    );
    setStageNote("");
  };

  const handleCopyTrackLink = (invoiceCode: string) => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    const url = `${origin}/${tenant.slug}/track?inv=${invoiceCode}`;
    navigator.clipboard.writeText(url);
    setCopiedCode(invoiceCode);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900">
      <header className="border-b border-neutral-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href={`/${tenant.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Lihat Toko</span>
          </Link>
          <span className="text-sm font-semibold text-neutral-900">
            Admin Workshop • {tenant.name}
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {!supabaseReady && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
            <strong>Mode Demo Lokal:</strong> Data baru tersimpan sementara di
            browser. Isi <code>.env.local</code> dengan kredensial Supabase dan
            jalankan <code>supabase/schema.sql</code> untuk penyimpanan permanen.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Create Invoice Form */}
          <form
            onSubmit={handleCreateOrder}
            className="lg:col-span-5 rounded-2xl border border-neutral-200 bg-white p-5 space-y-4"
          >
            <h2 className="text-base font-bold text-neutral-900 flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              <span>Buat Invoice Baru (Setelah DP)</span>
            </h2>

            <div className="space-y-3 text-sm">
              <div>
                <label className="text-xs font-medium text-neutral-600 block mb-1">
                  Nama Customer
                </label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Ibu Dewi"
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-neutral-600 block mb-1">
                  No. WhatsApp Customer
                </label>
                <input
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="62812..."
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-neutral-600 block mb-1">
                  Detail Pesanan
                </label>
                <input
                  required
                  value={itemSummary}
                  onChange={(e) => setItemSummary(e.target.value)}
                  placeholder="Sofa L-Shape 2.8m • Linen Sandstone"
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-neutral-600 block mb-1">
                    Total Harga (Rp)
                  </label>
                  <input
                    type="number"
                    required
                    value={totalAmount}
                    onChange={(e) => setTotalAmount(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-neutral-600 block mb-1">
                    DP Diterima (Rp)
                  </label>
                  <input
                    type="number"
                    required
                    value={dpAmount}
                    onChange={(e) => setDpAmount(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-neutral-900 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800 transition"
            >
              Generate Invoice
            </button>
          </form>

          {/* Update Progress + Orders List */}
          <div className="lg:col-span-7 space-y-6">
            <form
              onSubmit={handleUpdateStage}
              className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-4"
            >
              <h2 className="text-base font-bold text-neutral-900">
                Update Progres Pengerjaan
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <label className="text-xs font-medium text-neutral-600 block mb-1">
                    Pilih Invoice
                  </label>
                  <select
                    value={selectedOrderId}
                    onChange={(e) => setSelectedOrderId(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 bg-white"
                  >
                    {orders.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.invoice_code} — {o.customer_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-neutral-600 block mb-1">
                    Tahap Terbaru
                  </label>
                  <select
                    value={newStage}
                    onChange={(e) => setNewStage(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-3 py-2 bg-white"
                  >
                    {WORKSHOP_STAGES.map((stage) => (
                      <option key={stage} value={stage}>
                        {stage}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-neutral-600 block mb-1">
                  Catatan untuk Customer
                </label>
                <input
                  value={stageNote}
                  onChange={(e) => setStageNote(e.target.value)}
                  placeholder="Contoh: Rangka sudah selesai, lanjut pasang busa."
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl border border-neutral-900 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 hover:bg-neutral-900 hover:text-white transition"
              >
                Simpan Update Progres
              </button>
            </form>

            {/* Active Orders */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3">
              <h3 className="text-sm font-bold text-neutral-900">
                Daftar Pesanan ({orders.length})
              </h3>
              <div className="divide-y divide-neutral-100">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-neutral-900">
                          {order.invoice_code}
                        </span>
                        <span className="text-[11px] rounded-full bg-neutral-100 px-2 py-0.5 text-neutral-700 font-medium">
                          {order.current_stage}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-neutral-900">
                        {order.customer_name}
                      </p>
                      <p className="text-xs text-neutral-500">
                        {order.item_summary} • DP {formatRupiah(order.dp_amount)} /{" "}
                        {formatRupiah(order.total_amount)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyTrackLink(order.invoice_code)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 shrink-0 self-start sm:self-center"
                    >
                      {copiedCode === order.invoice_code ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Link Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Link Tracking</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
