"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, Minus, Plus, Search } from "lucide-react";
import { ProductPreview3D } from "@/components/ProductPreview3D";
import { ProductPreviewSvg } from "@/components/ProductPreviewSvg";
import {
  SOFA_COMFORT_OPTIONS,
  SOFA_GLB_MODELS,
  formatRupiah,
} from "@/lib/demo-data";
import type { Product, Tenant } from "@/types";

interface StoreConfiguratorProps {
  tenant: Tenant;
  products: Product[];
  isDemoMode: boolean;
}

export function StoreConfigurator({
  tenant,
  products,
  isDemoMode,
}: StoreConfiguratorProps) {
  const isSofaTenant = tenant.business_type === "sofa";

  const [selectedProductId, setSelectedProductId] = useState<string>(
    products[0]?.id ?? ""
  );
  const [previewMode, setPreviewMode] = useState<"3d" | "2d">(
    isSofaTenant ? "3d" : "2d"
  );
  const [selectedComfortId, setSelectedComfortId] = useState<string>(
    SOFA_COMFORT_OPTIONS[0].id
  );

  const activeProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) ?? products[0],
    [products, selectedProductId]
  );

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    activeProduct?.variants[0]?.id ?? ""
  );

  const activeVariant = useMemo(
    () =>
      activeProduct?.variants.find((v) => v.id === selectedVariantId) ??
      activeProduct?.variants[0],
    [activeProduct, selectedVariantId]
  );

  const [lengthValue, setLengthValue] = useState<number>(
    activeProduct?.default_unit ?? (isSofaTenant ? 180 : 2.0)
  );

  const activeComfort = useMemo(
    () =>
      SOFA_COMFORT_OPTIONS.find((c) => c.id === selectedComfortId) ??
      SOFA_COMFORT_OPTIONS[0],
    [selectedComfortId]
  );

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setSelectedVariantId(product.variants[0]?.id ?? "");
    setLengthValue(product.default_unit);
  };

  if (!activeProduct || !activeVariant) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center text-stone-600">
        Belum ada produk aktif untuk toko ini.
      </div>
    );
  }

  const isCm = activeProduct.unit_label === "cm";
  const stepSize = isCm ? 10 : 0.5;
  const sliderStep = isCm ? 5 : 0.1;

  const unitPrice =
    activeProduct.price_per_unit + activeVariant.price_delta_per_unit;
  const comfortAdd = isSofaTenant ? activeComfort.price_add : 0;
  const totalEstimate = Math.round(unitPrice * lengthValue + comfortAdd);

  const glbUrl =
    activeProduct.glb_url ||
    (activeProduct.name.toLowerCase().includes("retro")
      ? SOFA_GLB_MODELS.leather
      : SOFA_GLB_MODELS.velvet);

  const adjustLength = (delta: number) => {
    const next = Math.min(
      activeProduct.max_unit,
      Math.max(
        activeProduct.min_unit,
        Number((lengthValue + delta).toFixed(isCm ? 0 : 1))
      )
    );
    setLengthValue(next);
  };

  const dimensionDisplay = isCm
    ? `${lengthValue} cm${activeProduct.depth_cm ? ` x ${activeProduct.depth_cm} cm` : ""}`
    : `${lengthValue.toFixed(1)} ${activeProduct.unit_label}`;

  const whatsappText = encodeURIComponent(
    `Halo ${tenant.name}, saya tertarik konsultasi / jadwalkan survey:\n` +
      `- Model: ${activeProduct.name}\n` +
      `- Bahan & Warna: ${activeVariant.name} (${activeVariant.material})\n` +
      (isSofaTenant ? `- Tipe Busa: ${activeComfort.name}\n` : "") +
      `- Perkiraan Ukuran: ${dimensionDisplay}\n` +
      `- Estimasi Web: ${formatRupiah(totalEstimate)}\n\n` +
      `Boleh info jadwal survey atau kunjungan workshop?`
  );

  const whatsappHref = `https://wa.me/${tenant.whatsapp_number}?text=${whatsappText}`;

  const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A27]";

  return (
    <div className="min-h-screen bg-white text-[#1C1917]">
      {/* Solid White Navbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 min-h-16 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#8C4A27] text-white flex items-center justify-center font-semibold text-sm shrink-0">
              {tenant.name.charAt(0).toUpperCase()}
            </div>
            <div className="truncate">
              <p className="font-semibold text-sm sm:text-base text-[#1C1917] truncate">
                {tenant.name}
              </p>
              <p className="text-xs text-stone-600 truncate hidden sm:block">
                {tenant.tagline}
              </p>
            </div>
          </div>

          <nav
            className="flex items-center gap-2 shrink-0"
            aria-label="Navigasi toko"
          >
            <Link
              href={`/${tenant.slug}/track`}
              className={`inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 min-h-[44px] text-xs sm:text-sm font-medium text-[#1C1917] hover:bg-stone-50 transition ${focusRing}`}
            >
              <Search className="w-4 h-4 text-stone-700" />
              <span>Cek Invoice</span>
            </Link>
            <Link
              href={`/${tenant.slug}/admin`}
              className={`inline-flex items-center rounded-lg px-3 min-h-[44px] text-xs sm:text-sm font-medium text-stone-700 hover:bg-stone-100 transition ${focusRing}`}
            >
              Admin
            </Link>
          </nav>
        </div>
      </header>

      {/* Honest Demo Notice */}
      {isDemoMode && (
        <div className="bg-[#F7F5F0] border-b border-stone-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 text-xs text-stone-700">
            <strong className="font-semibold text-[#8C4A27]">[DEMO]</strong>{" "}
            Menampilkan data contoh sebelum terhubung ke Supabase.
          </div>
        </div>
      )}

      {/* Main Split Configurator */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Sticky Visual Preview + Specs */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            {isSofaTenant && (
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-stone-600">
                  Mode Tampilan Preview
                </p>
                <div className="inline-flex rounded-lg border border-stone-200 bg-[#F7F5F0] p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setPreviewMode("3d")}
                    className={`rounded-md px-3 min-h-[36px] text-xs font-semibold transition ${focusRing} ${
                      previewMode === "3d"
                        ? "bg-white text-[#1C1917] border border-stone-200"
                        : "text-stone-600 hover:text-[#1C1917]"
                    }`}
                  >
                    3D Interaktif
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode("2d")}
                    className={`rounded-md px-3 min-h-[36px] text-xs font-semibold transition ${focusRing} ${
                      previewMode === "2d"
                        ? "bg-white text-[#1C1917] border border-stone-200"
                        : "text-stone-600 hover:text-[#1C1917]"
                    }`}
                  >
                    Sketsa Dimensi
                  </button>
                </div>
              </div>
            )}

            {isSofaTenant && previewMode === "3d" ? (
              <ProductPreview3D
                glbUrl={glbUrl}
                colorHex={activeVariant.hex}
                colorName={`${activeVariant.name} (${activeVariant.material})`}
                lengthValue={lengthValue}
                depthCm={activeProduct.depth_cm ?? 80}
                unitLabel={activeProduct.unit_label}
                alt={`Model 3D ${activeProduct.name}`}
                onFallback2D={() => setPreviewMode("2d")}
              />
            ) : (
              <ProductPreviewSvg
                shape={activeProduct.preview_shape}
                colorHex={activeVariant.hex}
                colorName={`${activeVariant.name} (${activeVariant.material})`}
                lengthMeters={isCm ? lengthValue / 100 : lengthValue}
                minUnit={
                  isCm ? activeProduct.min_unit / 100 : activeProduct.min_unit
                }
                maxUnit={
                  isCm ? activeProduct.max_unit / 100 : activeProduct.max_unit
                }
              />
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-stone-200 bg-white p-3.5">
                <p className="text-xs font-medium text-stone-600">Model</p>
                <p className="text-sm font-semibold text-[#1C1917] mt-0.5 truncate">
                  {activeProduct.name}
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-3.5">
                <p className="text-xs font-medium text-stone-600">
                  Bahan & Warna
                </p>
                <p className="text-sm font-semibold text-[#1C1917] mt-0.5 truncate">
                  {activeVariant.name}
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-3.5">
                <p className="text-xs font-medium text-stone-600">Dimensi</p>
                <p className="text-sm font-mono font-semibold text-[#1C1917] mt-0.5">
                  {dimensionDisplay}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#8C4A27] mb-1">
                {activeProduct.category}
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-[#1C1917]">
                Simulasi Custom & Estimasi Harga
              </h1>
              <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">
                {activeProduct.description}
              </p>
            </div>

            {/* Step 1: Pilih Model */}
            <section className="space-y-2.5">
              <p className="text-xs font-semibold text-stone-700">
                1. Pilih Model
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {products.map((product) => {
                  const isSelected = product.id === activeProduct.id;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => handleSelectProduct(product)}
                      className={`text-left rounded-lg border p-3.5 min-h-[44px] transition ${focusRing} ${
                        isSelected
                          ? "border-[#8C4A27] bg-[#F7F5F0] ring-1 ring-[#8C4A27]"
                          : "border-stone-200 bg-white hover:border-stone-400"
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#1C1917]">
                        {product.name}
                      </p>
                      <p className="text-xs text-stone-600 mt-1">
                        Mulai {formatRupiah(product.price_per_unit)} /{" "}
                        {product.unit_label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Pilih Bahan & Warna */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-stone-700">
                  2. Pilih Bahan & Warna
                </p>
                <span className="text-xs text-stone-700 font-medium">
                  {activeVariant.material}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {activeProduct.variants.map((variant) => {
                  const isSelected = variant.id === activeVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`flex items-center gap-3 rounded-lg border p-3 min-h-[44px] text-left transition ${focusRing} ${
                        isSelected
                          ? "border-[#8C4A27] ring-1 ring-[#8C4A27] bg-[#F7F5F0]"
                          : "border-stone-200 bg-white hover:border-stone-400"
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-full border border-black/20 shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: variant.hex }}
                      >
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-white drop-shadow" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#1C1917] truncate">
                          {variant.name}
                        </p>
                        <p className="text-xs text-stone-600 truncate">
                          {variant.price_delta_per_unit > 0
                            ? `+${formatRupiah(variant.price_delta_per_unit)}/${activeProduct.unit_label}`
                            : "Harga standar"}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3 (Sofa Only): Custom Comfort */}
            {isSofaTenant && (
              <section className="space-y-2.5">
                <p className="text-xs font-semibold text-stone-700">
                  3. Custom Comfort (Kenyamanan Busa)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SOFA_COMFORT_OPTIONS.map((comfort) => {
                    const isSelected = comfort.id === activeComfort.id;
                    return (
                      <button
                        key={comfort.id}
                        type="button"
                        onClick={() => setSelectedComfortId(comfort.id)}
                        className={`text-left rounded-lg border p-3.5 min-h-[44px] transition ${focusRing} ${
                          isSelected
                            ? "border-[#8C4A27] bg-[#F7F5F0] ring-1 ring-[#8C4A27]"
                            : "border-stone-200 bg-white hover:border-stone-400"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-[#1C1917]">
                            {comfort.name}
                          </p>
                          <span className="text-xs font-medium text-[#8C4A27]">
                            {comfort.price_add > 0
                              ? `+${formatRupiah(comfort.price_add)}`
                              : "Termasuk"}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 mt-1">
                          {comfort.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Step 4 (or 3): Pilih Ukuran */}
            <section className="space-y-3 rounded-xl border border-stone-200 bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="length-slider"
                  className="text-xs font-semibold text-stone-700"
                >
                  {isSofaTenant ? "4." : "3."} Panjang ({activeProduct.unit_label})
                </label>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => adjustLength(-stepSize)}
                    className={`w-11 h-11 rounded-lg border border-stone-300 flex items-center justify-center text-[#1C1917] hover:bg-stone-100 transition ${focusRing}`}
                    aria-label={`Kurangi ukuran ${stepSize} ${activeProduct.unit_label}`}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-20 text-center font-mono text-sm font-semibold text-[#1C1917]">
                    {isCm ? `${lengthValue} cm` : `${lengthValue.toFixed(1)} m`}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustLength(stepSize)}
                    className={`w-11 h-11 rounded-lg border border-stone-300 flex items-center justify-center text-[#1C1917] hover:bg-stone-100 transition ${focusRing}`}
                    aria-label={`Tambah ukuran ${stepSize} ${activeProduct.unit_label}`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <input
                id="length-slider"
                type="range"
                min={activeProduct.min_unit}
                max={activeProduct.max_unit}
                step={sliderStep}
                value={lengthValue}
                onChange={(e) => setLengthValue(parseFloat(e.target.value))}
                className={`w-full h-6 accent-[#8C4A27] cursor-pointer rounded-lg ${focusRing}`}
              />

              <div className="flex justify-between text-xs text-stone-600 font-mono">
                <span>
                  Min {activeProduct.min_unit} {activeProduct.unit_label}
                </span>
                <span>
                  Max {activeProduct.max_unit} {activeProduct.unit_label}
                </span>
              </div>
            </section>

            {/* Price Summary & CTA */}
            <section className="rounded-xl border border-stone-200 bg-[#F7F5F0] p-5 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-stone-700">
                  <span>
                    Harga per {activeProduct.unit_label} ({activeVariant.material})
                  </span>
                  <span className="font-medium text-[#1C1917]">
                    {formatRupiah(unitPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-700">
                  <span>Dimensi dipilih</span>
                  <span className="font-mono font-medium text-[#1C1917]">
                    {dimensionDisplay}
                  </span>
                </div>
                {isSofaTenant && activeComfort.price_add > 0 && (
                  <div className="flex justify-between text-stone-700">
                    <span>Upgrade {activeComfort.name}</span>
                    <span className="font-medium text-[#1C1917]">
                      +{formatRupiah(activeComfort.price_add)}
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-stone-300 pt-3 flex items-baseline justify-between">
                <span className="text-sm font-semibold text-stone-700">
                  Estimasi Total
                </span>
                <span className="text-2xl font-bold text-[#8C4A27]">
                  {formatRupiah(totalEstimate)}
                </span>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#8C4A27] px-5 min-h-[48px] text-sm font-semibold text-white hover:bg-[#733C1F] transition ${focusRing}`}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Jadwalkan Survey / Konsultasi via WA</span>
              </a>

              <div className="space-y-2 text-xs text-stone-700 leading-relaxed">
                <p>
                  Tanpa bayar di awal. Tim survey lokasi atau temu di workshop{" "}
                  <strong className="text-[#1C1917]">{tenant.address}</strong>{" "}
                  sebelum DP.
                </p>
                <p className="pt-1 border-t border-stone-200">
                  {isSofaTenant ? (
                    <>
                      Butuh gorden senada untuk ruanganmu?{" "}
                      <Link
                        href="/gorden-malang"
                        className={`font-semibold text-[#8C4A27] underline underline-offset-2 ${focusRing}`}
                      >
                        Lihat Gorden Malang Official
                      </Link>
                    </>
                  ) : (
                    <>
                      Sekalian cari sofa custom?{" "}
                      <Link
                        href="/sofa-malang"
                        className={`font-semibold text-[#8C4A27] underline underline-offset-2 ${focusRing}`}
                      >
                        Lihat Sofa Malang
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
