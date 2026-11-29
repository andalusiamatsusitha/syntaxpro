import { NextRequest, NextResponse } from "next/server";
import { getOrderByInvoice } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tenantId = searchParams.get("tenantId") ?? "";
  const invoice = searchParams.get("invoice") ?? "";

  if (!tenantId || !invoice) {
    return NextResponse.json(
      { error: "tenantId and invoice are required" },
      { status: 400 }
    );
  }

  const order = await getOrderByInvoice(tenantId, invoice);
  return NextResponse.json({ order });
}
