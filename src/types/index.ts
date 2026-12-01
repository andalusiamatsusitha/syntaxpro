export type BusinessType = "sofa" | "gorden" | "interior";

export interface ProductVariant {
  id: string;
  name: string;
  material: string;
  hex: string;
  price_delta_per_unit: number;
}

export interface Product {
  id: string;
  tenant_id: string;
  name: string;
  category: string;
  description: string;
  unit_label: string;
  price_per_unit: number;
  min_unit: number;
  max_unit: number;
  default_unit: number;
  preview_shape: "sofa-3" | "sofa-l" | "gorden-blackout" | "gorden-vitrase";
  variants: ProductVariant[];
  glb_url?: string | null;
  depth_cm?: number | null;
}

export interface Tenant {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  business_type: BusinessType;
  whatsapp_number: string;
  address: string;
}

export interface OrderLog {
  id: string;
  order_id: string;
  stage: string;
  note: string;
  photo_url?: string | null;
  created_at: string;
}

export interface Order {
  id: string;
  tenant_id: string;
  invoice_code: string;
  customer_name: string;
  customer_phone: string;
  item_summary: string;
  total_amount: number;
  dp_amount: number;
  payment_status: "unpaid" | "dp" | "paid";
  current_stage: string;
  estimated_done: string | null;
  created_at: string;
  logs?: OrderLog[];
}
