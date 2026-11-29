import type { Order, Product, Tenant } from "@/types";

export const WORKSHOP_STAGES = [
  "Survey & Pengukuran",
  "Potong Bahan & Rangka",
  "Jahit & Perakitan",
  "Finishing & Quality Check",
  "Siap Kirim / Pasang",
] as const;

export const DEMO_TENANTS: Tenant[] = [
  {
    id: "demo-sofa-jaya",
    slug: "sofa-jaya",
    name: "Sofa Jaya Workshop",
    tagline: "Custom Sofa & Service Ulang Berkualitas",
    business_type: "sofa",
    whatsapp_number: "6281234567890",
    address: "Jl. Workshop Raya No. 12",
  },
  {
    id: "demo-gorden-indah",
    slug: "gorden-indah",
    name: "Indah Interior & Gorden",
    tagline: "Gorden Blackout, Vitrase & Blinds Custom",
    business_type: "gorden",
    whatsapp_number: "6281298765432",
    address: "Jl. Interior Blok B No. 5",
  },
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "prod-sofa-3",
    tenant_id: "demo-sofa-jaya",
    name: "Sofa Minimalis 3 Seater",
    category: "Sofa Ruang Tamu",
    description:
      "Rangka kayu solid oven, busa high-density anti kempes, ukuran panjang bisa disesuaikan ruang tamu.",
    unit_label: "meter",
    price_per_unit: 1650000,
    min_unit: 1.5,
    max_unit: 4.0,
    default_unit: 2.2,
    preview_shape: "sofa-3",
    variants: [
      {
        id: "v-linen-sand",
        name: "Sandstone",
        material: "Linen Premium",
        hex: "#D6CFC2",
        price_delta_per_unit: 0,
      },
      {
        id: "v-velvet-sage",
        name: "Sage Olive",
        material: "Beludru Halus",
        hex: "#7D8B74",
        price_delta_per_unit: 150000,
      },
      {
        id: "v-oscar-espresso",
        name: "Espresso",
        material: "Kulit Sintetis Oscar",
        hex: "#4B3832",
        price_delta_per_unit: 200000,
      },
      {
        id: "v-canvas-slate",
        name: "Slate Charcoal",
        material: "Kanvas Waterproof",
        hex: "#334155",
        price_delta_per_unit: 250000,
      },
    ],
  },
  {
    id: "prod-sofa-l",
    tenant_id: "demo-sofa-jaya",
    name: "Sofa L-Shape Sudut Custom",
    category: "Sofa Keluarga",
    description:
      "Desain sudut L fleksibel (kiri/kanan), cocok untuk ruang keluarga modern dengan pilihan kain anti cakar.",
    unit_label: "meter",
    price_per_unit: 1850000,
    min_unit: 2.0,
    max_unit: 5.5,
    default_unit: 3.0,
    preview_shape: "sofa-l",
    variants: [
      {
        id: "v-linen-ivory",
        name: "Warm Ivory",
        material: "Linen Premium",
        hex: "#E8E2D5",
        price_delta_per_unit: 0,
      },
      {
        id: "v-velvet-navy",
        name: "Midnight Navy",
        material: "Beludru Halus",
        hex: "#1E3A5F",
        price_delta_per_unit: 150000,
      },
      {
        id: "v-terracotta",
        name: "Terracotta",
        material: "Suede Lembut",
        hex: "#B4533C",
        price_delta_per_unit: 220000,
      },
      {
        id: "v-taupe",
        name: "Warm Taupe",
        material: "Kanvas Waterproof",
        hex: "#8B8178",
        price_delta_per_unit: 250000,
      },
    ],
  },
  {
    id: "prod-gorden-blackout",
    tenant_id: "demo-gorden-indah",
    name: "Gorden Blackout 95% Custom",
    category: "Gorden Jendela",
    description:
      "Menahan panas matahari dan menjaga privasi total. Harga sudah termasuk jahit rapi dan uap lipatan.",
    unit_label: "meter",
    price_per_unit: 285000,
    min_unit: 1.0,
    max_unit: 8.0,
    default_unit: 2.5,
    preview_shape: "gorden-blackout",
    variants: [
      {
        id: "g-cream",
        name: "Cream Pearl",
        material: "Blackout Doff",
        hex: "#E7E0D3",
        price_delta_per_unit: 0,
      },
      {
        id: "g-grey",
        name: "Stone Grey",
        material: "Blackout Textured",
        hex: "#6B7280",
        price_delta_per_unit: 25000,
      },
      {
        id: "g-mocha",
        name: "Mocha Latte",
        material: "Blackout Linen Look",
        hex: "#8C735B",
        price_delta_per_unit: 40000,
      },
      {
        id: "g-emerald",
        name: "Deep Forest",
        material: "Blackout Velvet",
        hex: "#274E46",
        price_delta_per_unit: 55000,
      },
    ],
  },
  {
    id: "prod-gorden-vitrase",
    tenant_id: "demo-gorden-indah",
    name: "Vitrase Tipis + Rel Minimalis",
    category: "Gorden Siang",
    description:
      "Cahaya alami tetap masuk dengan lembut sambil menjaga privasi dari luar rumah.",
    unit_label: "meter",
    price_per_unit: 165000,
    min_unit: 1.0,
    max_unit: 8.0,
    default_unit: 2.5,
    preview_shape: "gorden-vitrase",
    variants: [
      {
        id: "gv-white",
        name: "Pure White",
        material: "Voile Polos",
        hex: "#F8FAFC",
        price_delta_per_unit: 0,
      },
      {
        id: "gv-ivory",
        name: "Soft Ivory",
        material: "Voile Serat Linen",
        hex: "#F3EFE6",
        price_delta_per_unit: 20000,
      },
      {
        id: "gv-silver",
        name: "Silver Mist",
        material: "Voile Sheer",
        hex: "#CBD5E1",
        price_delta_per_unit: 25000,
      },
    ],
  },
];

export const DEMO_ORDERS: Order[] = [
  {
    id: "ord-1",
    tenant_id: "demo-sofa-jaya",
    invoice_code: "INV-2611-001",
    customer_name: "Bapak Hendra Wijaya",
    customer_phone: "628123450001",
    item_summary: "Sofa L-Shape Sudut Custom • 3.0 meter • Midnight Navy (Beludru Halus)",
    total_amount: 6000000,
    dp_amount: 2500000,
    payment_status: "dp",
    current_stage: "Jahit & Perakitan",
    estimated_done: "2026-12-06",
    created_at: "2026-11-26T09:30:00Z",
    logs: [
      {
        id: "log-1",
        order_id: "ord-1",
        stage: "Survey & Pengukuran",
        note: "Pengukuran ruang tamu selesai (3.0m x 1.8m), DP Rp 2.500.000 diterima di workshop.",
        created_at: "2026-11-26T10:15:00Z",
      },
      {
        id: "log-2",
        order_id: "ord-1",
        stage: "Potong Bahan & Rangka",
        note: "Rangka kayu kamper oven sudah dirakit dan busa high-density terpasang.",
        created_at: "2026-11-28T14:20:00Z",
      },
      {
        id: "log-3",
        order_id: "ord-1",
        stage: "Jahit & Perakitan",
        note: "Proses jahit cover Beludru Midnight Navy sedang dikerjakan.",
        created_at: "2026-11-29T11:00:00Z",
      },
    ],
  },
  {
    id: "ord-2",
    tenant_id: "demo-gorden-indah",
    invoice_code: "INV-2611-002",
    customer_name: "Ibu Ratna Sari",
    customer_phone: "628129870002",
    item_summary: "Gorden Blackout 95% Custom • 3.5 meter • Mocha Latte",
    total_amount: 1137500,
    dp_amount: 500000,
    payment_status: "dp",
    current_stage: "Finishing & Quality Check",
    estimated_done: "2026-12-02",
    created_at: "2026-11-25T13:00:00Z",
    logs: [
      {
        id: "log-4",
        order_id: "ord-2",
        stage: "Survey & Pengukuran",
        note: "Survey jendela ruang keluarga selesai, DP Rp 500.000 diterima.",
        created_at: "2026-11-25T15:00:00Z",
      },
      {
        id: "log-5",
        order_id: "ord-2",
        stage: "Finishing & Quality Check",
        note: "Jahit dan uap lipatan selesai, siap dijadwalkan pemasangan.",
        created_at: "2026-11-29T09:45:00Z",
      },
    ],
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
