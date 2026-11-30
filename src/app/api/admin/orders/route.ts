import { NextRequest, NextResponse } from "next/server";
import { WORKSHOP_STAGES } from "@/lib/demo-data";
import { getSupabaseAdminClient } from "@/lib/supabase-admin";

export async function POST(request: NextRequest) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "SUPABASE_SECRET_KEY belum diatur di environment server (Netlify / .env.local).",
      },
      { status: 503 }
    );
  }

  let body: {
    tenantId?: string;
    customerName?: string;
    customerPhone?: string;
    itemSummary?: string;
    totalAmount?: number;
    dpAmount?: number;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload JSON tidak valid." }, { status: 400 });
  }

  const tenantId = body.tenantId?.trim() ?? "";
  const customerName = body.customerName?.trim() ?? "";
  const customerPhone = body.customerPhone?.trim() ?? "";
  const itemSummary = body.itemSummary?.trim() ?? "";
  const totalAmount = Number(body.totalAmount) || 0;
  const dpAmount = Number(body.dpAmount) || 0;

  if (!tenantId || !customerName || !itemSummary || totalAmount <= 0) {
    return NextResponse.json(
      { error: "Data customer, detail pesanan, dan total harga wajib diisi." },
      { status: 400 }
    );
  }

  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");

  const { count } = await supabase
    .from("orders")
    .select("id", { count: "exact", head: true })
    .eq("tenant_id", tenantId);

  const seq = String((count ?? 0) + 1).padStart(3, "0");
  const suffix = Math.random().toString(36).slice(2, 4).toUpperCase();
  const invoiceCode = `INV-${yy}${mm}-${seq}${suffix}`;

  const paymentStatus =
    dpAmount >= totalAmount ? "paid" : dpAmount > 0 ? "dp" : "unpaid";

  const { data: order, error: insertError } = await supabase
    .from("orders")
    .insert({
      tenant_id: tenantId,
      invoice_code: invoiceCode,
      customer_name: customerName,
      customer_phone: customerPhone,
      item_summary: itemSummary,
      total_amount: totalAmount,
      dp_amount: dpAmount,
      payment_status: paymentStatus,
      current_stage: WORKSHOP_STAGES[0],
    })
    .select("*")
    .single();

  if (insertError || !order) {
    return NextResponse.json(
      { error: insertError?.message ?? "Gagal membuat invoice di Supabase." },
      { status: 500 }
    );
  }

  const { data: log } = await supabase
    .from("order_logs")
    .insert({
      order_id: order.id,
      stage: WORKSHOP_STAGES[0],
      note: "Order didaftarkan oleh admin workshop.",
    })
    .select("*")
    .single();

  return NextResponse.json({
    order: { ...order, logs: log ? [log] : [] },
  });
}

export async function PATCH(request: NextRequest) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "SUPABASE_SECRET_KEY belum diatur di environment server (Netlify / .env.local).",
      },
      { status: 503 }
    );
  }

  let body: {
    orderId?: string;
    stage?: string;
    note?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload JSON tidak valid." }, { status: 400 });
  }

  const orderId = body.orderId?.trim() ?? "";
  const stage = body.stage?.trim() ?? "";
  const note = body.note?.trim() || `Status diperbarui ke ${stage}`;

  if (!orderId || !stage) {
    return NextResponse.json(
      { error: "orderId dan stage wajib diisi." },
      { status: 400 }
    );
  }

  const { data: order, error: updateError } = await supabase
    .from("orders")
    .update({ current_stage: stage })
    .eq("id", orderId)
    .select("*")
    .single();

  if (updateError || !order) {
    return NextResponse.json(
      { error: updateError?.message ?? "Gagal memperbarui status pesanan." },
      { status: 500 }
    );
  }

  const { data: log, error: logError } = await supabase
    .from("order_logs")
    .insert({
      order_id: orderId,
      stage,
      note,
    })
    .select("*")
    .single();

  if (logError) {
    return NextResponse.json(
      { error: logError.message },
      { status: 500 }
    );
  }

  return NextResponse.json({ order, log });
}
