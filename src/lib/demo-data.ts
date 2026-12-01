import type { Order, Product, Tenant } from "@/types";

export const WORKSHOP_STAGES = [
  "Survey & Pengukuran",
  "Potong Bahan & Rangka",
  "Jahit & Perakitan",
  "Finishing & Quality Check",
  "Siap Kirim / Pasang",
] as const;

export const SOFA_GLB_MODELS = {
  nindiLuxe: "/models/nindi-luxe.glb",
  velvet:
    "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/GlamVelvetSofa/glTF-Binary/GlamVelvetSofa.glb",
  leather:
    "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/SheenWoodLeatherSofa/glTF-Binary/SheenWoodLeatherSofa.glb",
} as const;

export const SOFA_COMFORT_OPTIONS = [
  {
    id: "deluxe",
    name: "Deluxe Seat",
    description: "Busa high-density standar pabrik, empuk & tahan lama",
    price_add: 0,
  },
  {
    id: "memorix",
    name: "Memorix Seat",
    description: "Upgrade lapisan memory foam ekstra empuk & mengikuti postur",
    price_add: 450000,
  },
] as const;

export const DEMO_TENANTS: Tenant[] = [
  {
    id: "demo-sofa-malang",
    slug: "sofa-malang",
    name: "Sofa Malang (CV. Dekorasi Creative Interior)",
    tagline: "Pabrik Spesialis Sofa Minimalis • Part of @gordenmalangofficial",
    business_type: "sofa",
    whatsapp_number: "6281332332425",
    address: "Jl. Pelabuhan Ketapang II, Bakalankrajan, Malang",
  },
  {
    id: "demo-gorden-malang",
    slug: "gorden-malang",
    name: "Gorden Malang Official",
    tagline: "Gorden Blackout, Vitrase & Blinds Custom • Part of @sofa.malang",
    business_type: "gorden",
    whatsapp_number: "6281332332425",
    address: "Jl. Pelabuhan Ketapang II, Bakalankrajan, Malang",
  },
];

export const DEMO_PRODUCTS: Product[] = [
  {
    id: "prod-nindi-luxe",
    tenant_id: "demo-sofa-malang",
    name: "Nindi Luxe",
    category: "Sofa Minimalis",
    description:
      "Model minimalis modern dengan alas kayu solid, dudukan tebal, dan ukuran panjang fleksibel.",
    unit_label: "cm",
    price_per_unit: 19500,
    min_unit: 150,
    max_unit: 260,
    default_unit: 180,
    depth_cm: 80,
    preview_shape: "sofa-3",
    glb_url: SOFA_GLB_MODELS.nindiLuxe,
    variants: [
      {
        id: "nl-linen-cream",
        name: "Warm Cream",
        material: "Linen Woven",
        hex: "#DDD6C7",
        price_delta_per_unit: 0,
      },
      {
        id: "nl-velvet-navy",
        name: "Midnight Navy",
        material: "Beludru Halus",
        hex: "#1E3A5F",
        price_delta_per_unit: 1500,
      },
      {
        id: "nl-velvet-charcoal",
        name: "Charcoal Grey",
        material: "Beludru Halus",
        hex: "#4B5563",
        price_delta_per_unit: 1500,
      },
      {
        id: "nl-oscar-espresso",
        name: "Espresso",
        material: "Kulit Sintetis Oscar",
        hex: "#4B3832",
        price_delta_per_unit: 2000,
      },
    ],
  },
  {
    id: "prod-kelly",
    tenant_id: "demo-sofa-malang",
    name: "Sofa Kelly",
    category: "Sofa Keluarga + Puff",
    description:
      "Sandaran bantal kancing empuk dengan opsi puff/ottoman depan, cocok untuk ruang keluarga.",
    unit_label: "cm",
    price_per_unit: 21500,
    min_unit: 180,
    max_unit: 300,
    default_unit: 210,
    depth_cm: 85,
    preview_shape: "sofa-l",
    glb_url: SOFA_GLB_MODELS.velvet,
    variants: [
      {
        id: "kl-taupe",
        name: "Warm Taupe",
        material: "Beludru Halus",
        hex: "#9A9185",
        price_delta_per_unit: 0,
      },
      {
        id: "kl-sage",
        name: "Sage Olive",
        material: "Linen Woven",
        hex: "#7D8B74",
        price_delta_per_unit: 1000,
      },
      {
        id: "kl-navy",
        name: "Royal Navy",
        material: "Beludru Halus",
        hex: "#1E3A5F",
        price_delta_per_unit: 1500,
      },
      {
        id: "kl-terracotta",
        name: "Terracotta",
        material: "Suede Lembut",
        hex: "#A8543B",
        price_delta_per_unit: 2000,
      },
    ],
  },
  {
    id: "prod-retro-clasik",
    tenant_id: "demo-sofa-malang",
    name: "Retro Clasik",
    category: "Sofa Kulit & Piping",
    description:
      "Finishing jahitan piping rapi berkarakter klasik dengan rangka kayu kokoh dan dudukan tebal.",
    unit_label: "cm",
    price_per_unit: 22500,
    min_unit: 160,
    max_unit: 260,
    default_unit: 190,
    depth_cm: 85,
    preview_shape: "sofa-3",
    glb_url: SOFA_GLB_MODELS.leather,
    variants: [
      {
        id: "rc-oscar-sage",
        name: "Slate Olive",
        material: "Kulit Sintetis Oscar",
        hex: "#6B7068",
        price_delta_per_unit: 0,
      },
      {
        id: "rc-oscar-black",
        name: "Jet Charcoal",
        material: "Kulit Sintetis Oscar",
        hex: "#292524",
        price_delta_per_unit: 0,
      },
      {
        id: "rc-oscar-cognac",
        name: "Cognac Brown",
        material: "Kulit Sintetis Oscar",
        hex: "#7C4A2D",
        price_delta_per_unit: 1500,
      },
      {
        id: "rc-linen-sand",
        name: "Sandstone",
        material: "Linen Premium",
        hex: "#D6CFC2",
        price_delta_per_unit: 1000,
      },
    ],
  },
  {
    id: "prod-sofa-bed",
    tenant_id: "demo-sofa-malang",
    name: "Sofa Bed Multifungsi",
    category: "Ruang Terbatas",
    description:
      "Solusi ruang terbatas, mudah dilipat dan direbahkan menjadi tempat tidur tamu.",
    unit_label: "cm",
    price_per_unit: 17500,
    min_unit: 150,
    max_unit: 220,
    default_unit: 180,
    depth_cm: 90,
    preview_shape: "sofa-3",
    glb_url: SOFA_GLB_MODELS.nindiLuxe,
    variants: [
      {
        id: "sb-ice-blue",
        name: "Powder Blue",
        material: "Linen Halus",
        hex: "#A5B8C4",
        price_delta_per_unit: 0,
      },
      {
        id: "sb-cream",
        name: "Soft Cream",
        material: "Linen Halus",
        hex: "#E5DFD3",
        price_delta_per_unit: 0,
      },
      {
        id: "sb-grey",
        name: "Ash Grey",
        material: "Kanvas Halus",
        hex: "#6B7280",
        price_delta_per_unit: 1000,
      },
    ],
  },
  {
    id: "prod-gorden-blackout",
    tenant_id: "demo-gorden-malang",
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
    tenant_id: "demo-gorden-malang",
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
    tenant_id: "demo-sofa-malang",
    invoice_code: "INV-2611-001",
    customer_name: "Bapak Hendra Wijaya",
    customer_phone: "628123450001",
    item_summary: "Nindi Luxe • 180 cm x 80 cm • Midnight Navy • Memorix Seat",
    total_amount: 4230000,
    dp_amount: 2000000,
    payment_status: "dp",
    current_stage: "Jahit & Perakitan",
    estimated_done: "2026-12-06",
    created_at: "2026-11-26T09:30:00Z",
    logs: [
      {
        id: "log-1",
        order_id: "ord-1",
        stage: "Survey & Pengukuran",
        note: "Pengukuran ruang tamu selesai, DP Rp 2.000.000 diterima di workshop.",
        created_at: "2026-11-26T10:15:00Z",
      },
      {
        id: "log-2",
        order_id: "ord-1",
        stage: "Potong Bahan & Rangka",
        note: "Rangka kayu solid sudah dirakit dan busa Memorix Seat terpasang.",
        created_at: "2026-11-28T14:20:00Z",
      },
    ],
  },
  {
    id: "ord-2",
    tenant_id: "demo-gorden-malang",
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
