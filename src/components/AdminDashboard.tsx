"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Copy } from "lucide-react";
import { WORKSHOP_STAGES, formatRupiah } from "@/lib/demo-data";
import type { Order, Tenant } from "@/types";

interface AdminDashboardProps {
  tenant: Tenant;
  initialOrders: Order[];
  supabaseReady: boolean;
  adminWriteReady: boolean;
}

export function AdminDashboard({
  tenant,
  initialOrders,
  supabaseReady,
  adminWriteReady,
}: AdminDashboardProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [itemSummary, setItemSummary] = useState("");
  const [totalAmount, setTotalAmount] = useState("3500000");
  const [dpAmount, setDpAmount] = useState("1500000");

  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    initialOrders[0]?.id ?? ""
  );
  const [newStage, setNewStage] = useState<string>(WORKSHOP_STAGES[1]);
  const [stageNote, setStageNote] = useState("");

  const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A27]";

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFeedback(null);

    if (!customerName.trim() || !itemSummary.trim()) {
      setFormError("Nama customer dan detail pesanan wajib diisi.");
      return;
    }

    const total = Number(totalAmount) || 0;
    const dp = Number(dpAmount) || 0;
    if (total <= 0) {
      setFormError("Total harga harus lebih dari 0.");
      return;
    }

    if (supabaseReady) {
      setIsCreating(true);
      try {
        const res = await fetch("/api/admin/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tenantId: tenant.id,
            customerName: customerName.trim(),
            customerPhone: customerPhone.trim(),
            itemSummary: itemSummary.trim(),
            totalAmount: total,
            dpAmount: dp,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Gagal menyimpan invoice ke server.");
        }
        const created = data.order as Order;
        setOrders((prev) => [created, ...prev]);
        setSelectedOrderId(created.id);
        setCustomerName("");
        setCustomerPhone("");
        setItemSummary("");
        setFeedback(
          `Invoice ${created.invoice_code} berhasil disimpan ke Supabase.`
        );
      } catch (err) {
        setFormError(
          err instanceof Error ? err.message : "Gagal menyimpan invoice."
        );
      } finally {
        setIsCreating(false);
      }
      return;
    }

    // Demo fallback
    const now = new Date();
    const yy = String(now.getFullYear()).slice(-2);
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const seq = String(orders.length + 1).padStart(3, "0");
    const invoiceCode = `INV-${yy}${mm}-${seq}`;
    const orderId = `local-${Date.now()}`;

    const newOrder: Order = {
      id: orderId,
      tenant_id: tenant.id,
      invoice_code: invoiceCode,
      customer_name: customerName.trim(),
      customer_phone: customerPhone.trim(),
      item_summary: itemSummary.trim(),
      total_amount: total,
      dp_amount: dp,
      payment_status: dp >= total ? "paid" : dp > 0 ? "dp" : "unpaid",
      current_stage: WORKSHOP_STAGES[0],
      estimated_done: null,
      created_at: now.toISOString(),
      logs: [
        {
          id: `log-${Date.now()}`,
          order_id: orderId,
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
    setFeedback(`[DEMO] Invoice ${invoiceCode} dibuat di memori browser.`);
  };

  const handleUpdateStage = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFeedback(null);

    if (!selectedOrderId) {
      setFormError("Pilih invoice yang ingin diperbarui.");
      return;
    }

    if (supabaseReady) {
      setIsUpdating(true);
      try {
        const res = await fetch("/api/admin/orders", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderId: selectedOrderId,
            stage: newStage,
            note: stageNote.trim(),
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Gagal memperbarui status di server.");
        }

        setOrders((prev) =>
          prev.map((o) =>
            o.id === selectedOrderId
              ? {
                  ...o,
                  current_stage: newStage,
                  logs: data.log ? [data.log, ...(o.logs ?? [])] : o.logs,
                }
              : o
          )
        );
        setStageNote("");
        setFeedback(`Progres berhasil disimpan ke tahap "${newStage}".`);
      } catch (err) {
        setFormError(
          err instanceof Error ? err.message : "Gagal memperbarui progres."
        );
      } finally {
        setIsUpdating(false);
      }
      return;
    }

    // Demo fallback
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
    setFeedback(`[DEMO] Progres diperbarui ke tahap "${newStage}".`);
  };

  const handleCopyTrackLink = async (invoiceCode: string) => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    const url = `${origin}/${tenant.slug}/track?inv=${invoiceCode}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedCode(invoiceCode);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      setFormError("Gagal menyalin link ke clipboard.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1C1917]">
      <header className="border-b border-stone-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 min-h-16 py-2 flex items-center justify-between gap-4">
          <Link
            href={`/${tenant.slug}`}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 min-h-[44px] text-sm font-medium text-stone-700 hover:text-[#1C1917] hover:bg-stone-100 transition ${focusRing}`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Lihat Toko</span>
          </Link>
          <span className="text-sm font-semibold text-[#1C1917] truncate">
            Admin Workshop: {tenant.name}
          </span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        {!supabaseReady && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
            <strong>[DEMO] Mode Lokal:</strong> Data baru tersimpan sementara di
            browser. Isi <code>.env.local</code> dengan kredensial Supabase untuk
            penyimpanan permanen.
          </div>
        )}

        {supabaseReady && !adminWriteReady && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
            <strong>Perlu 1 Env Tambahan:</strong> Tambahkan{" "}
            <code>SUPABASE_SECRET_KEY</code> (Secret Key dari Supabase, tanpa
            awalan <code>NEXT_PUBLIC_</code>) di Netlify Environment Variables
            lalu redeploy agar form Admin bisa menyimpan ke database.
          </div>
        )}

        {feedback && (
          <div
            role="status"
            className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
          >
            {feedback}
          </div>
        )}

        {formError && (
          <div
            role="alert"
            className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
          >
            {formError}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Create Invoice Form */}
          <form
            onSubmit={handleCreateOrder}
            className="lg:col-span-5 rounded-xl border border-stone-200 bg-white p-5 space-y-4"
          >
            <h1 className="text-base font-bold text-[#1C1917]">
              Buat Invoice Baru (Setelah DP)
            </h1>

            <div className="space-y-3 text-sm">
              <div>
                <label
                  htmlFor="customer-name"
                  className="text-xs font-medium text-stone-700 block mb-1"
                >
                  Nama Customer
                </label>
                <input
                  id="customer-name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Ibu Dewi"
                  className={`w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 text-[#1C1917] ${focusRing}`}
                />
              </div>

              <div>
                <label
                  htmlFor="customer-phone"
                  className="text-xs font-medium text-stone-700 block mb-1"
                >
                  No. WhatsApp Customer
                </label>
                <input
                  id="customer-phone"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="62812..."
                  className={`w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 text-[#1C1917] ${focusRing}`}
                />
              </div>

              <div>
                <label
                  htmlFor="item-summary"
                  className="text-xs font-medium text-stone-700 block mb-1"
                >
                  Detail Pesanan
                </label>
                <input
                  id="item-summary"
                  required
                  value={itemSummary}
                  onChange={(e) => setItemSummary(e.target.value)}
                  placeholder="Sofa L-Shape 2.8m, Linen Sandstone"
                  className={`w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 text-[#1C1917] ${focusRing}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="total-amount"
                    className="text-xs font-medium text-stone-700 block mb-1"
                  >
                    Total Harga (Rp)
                  </label>
                  <input
                    id="total-amount"
                    type="number"
                    required
                    value={totalAmount}
                    onChange={(e) => setTotalAmount(e.target.value)}
                    className={`w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 text-[#1C1917] ${focusRing}`}
                  />
                </div>
                <div>
                  <label
                    htmlFor="dp-amount"
                    className="text-xs font-medium text-stone-700 block mb-1"
                  >
                    DP Diterima (Rp)
                  </label>
                  <input
                    id="dp-amount"
                    type="number"
                    required
                    value={dpAmount}
                    onChange={(e) => setDpAmount(e.target.value)}
                    className={`w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 text-[#1C1917] ${focusRing}`}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isCreating}
              className={`w-full min-h-[44px] rounded-lg bg-[#8C4A27] py-2.5 text-sm font-semibold text-white hover:bg-[#733C1F] disabled:opacity-50 transition ${focusRing}`}
            >
              {isCreating ? "Menyimpan..." : "Generate Invoice"}
            </button>
          </form>

          {/* Update Progress + Orders List */}
          <div className="lg:col-span-7 space-y-6">
            <form
              onSubmit={handleUpdateStage}
              className="rounded-xl border border-stone-200 bg-white p-5 space-y-4"
            >
              <h2 className="text-base font-bold text-[#1C1917]">
                Update Progres Pengerjaan
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <label
                    htmlFor="select-order"
                    className="text-xs font-medium text-stone-700 block mb-1"
                  >
                    Pilih Invoice
                  </label>
                  <select
                    id="select-order"
                    value={selectedOrderId}
                    onChange={(e) => setSelectedOrderId(e.target.value)}
                    className={`w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 bg-white text-[#1C1917] ${focusRing}`}
                  >
                    {orders.length === 0 ? (
                      <option value="">Belum ada invoice</option>
                    ) : (
                      orders.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.invoice_code} - {o.customer_name}
                        </option>
                      ))
                    )}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="select-stage"
                    className="text-xs font-medium text-stone-700 block mb-1"
                  >
                    Tahap Terbaru
                  </label>
                  <select
                    id="select-stage"
                    value={newStage}
                    onChange={(e) => setNewStage(e.target.value)}
                    className={`w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 bg-white text-[#1C1917] ${focusRing}`}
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
                <label
                  htmlFor="stage-note"
                  className="text-xs font-medium text-stone-700 block mb-1"
                >
                  Catatan untuk Customer
                </label>
                <input
                  id="stage-note"
                  value={stageNote}
                  onChange={(e) => setStageNote(e.target.value)}
                  placeholder="Contoh: Rangka sudah selesai, lanjut pasang busa."
                  className={`w-full min-h-[44px] rounded-lg border border-stone-300 px-3 py-2 text-sm text-[#1C1917] ${focusRing}`}
                />
              </div>

              <button
                type="submit"
                disabled={isUpdating || orders.length === 0}
                className={`min-h-[44px] rounded-lg border border-[#8C4A27] bg-white px-4 py-2 text-sm font-semibold text-[#8C4A27] hover:bg-[#8C4A27] hover:text-white disabled:opacity-50 transition ${focusRing}`}
              >
                {isUpdating ? "Menyimpan..." : "Simpan Update Progres"}
              </button>
            </form>

            {/* Active Orders */}
            <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#1C1917]">
                Daftar Pesanan ({orders.length})
              </h3>
              {orders.length === 0 ? (
                <p className="text-sm text-stone-600 py-4 text-center">
                  Belum ada pesanan terdaftar.
                </p>
              ) : (
                <div className="divide-y divide-stone-200">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[#1C1917]">
                            {order.invoice_code}
                          </span>
                          <span className="text-xs rounded-lg bg-[#F7F5F0] border border-stone-200 px-2 py-0.5 text-stone-700 font-medium">
                            {order.current_stage}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-[#1C1917]">
                          {order.customer_name}
                        </p>
                        <p className="text-xs text-stone-600">
                          {order.item_summary} | DP{" "}
                          {formatRupiah(order.dp_amount)} /{" "}
                          {formatRupiah(order.total_amount)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyTrackLink(order.invoice_code)}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 px-3.5 min-h-[44px] text-xs font-medium text-[#1C1917] hover:bg-stone-50 shrink-0 self-start sm:self-center transition ${focusRing}`}
                      >
                        {copiedCode === order.invoice_code ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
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
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
