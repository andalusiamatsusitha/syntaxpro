"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, Minus, Plus, Search } from "lucide-react";
import { ProductPreviewSvg } from "@/components/ProductPreviewSvg";
import { formatRupiah } from "@/lib/demo-data";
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
  const [selectedProductId, setSelectedProductId] = useState<string>(
    products[0]?.id ?? ""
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

  const [lengthMeters, setLengthMeters] = useState<number>(
    activeProduct?.default_unit ?? 2.0
  );

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setSelectedVariantId(product.variants[0]?.id ?? "");
    setLengthMeters(product.default_unit);
  };

  if (!activeProduct || !activeVariant) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center text-stone-600">
        Belum ada produk aktif untuk toko ini.
      </div>
    );
  }

  const unitPrice =
    activeProduct.price_per_unit + activeVariant.price_delta_per_unit;
  const totalEstimate = Math.round(unitPrice * lengthMeters);

  const stepSize = 0.5;
  const adjustLength = (delta: number) => {
    const next = Math.min(
      activeProduct.max_unit,
      Math.max(activeProduct.min_unit, Number((lengthMeters + delta).toFixed(1)))
    );
    setLengthMeters(next);
  };

  const whatsappText = encodeURIComponent(
    `Halo ${tenant.name}, saya tertarik konsultasi / jadwalkan survey:\n` +
      `- Model: ${activeProduct.name}\n` +
      `- Bahan & Warna: ${activeVariant.name} (${activeVariant.material})\n` +
      `- Perkiraan Ukuran: ${lengthMeters.toFixed(1)} ${activeProduct.unit_label}\n` +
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

          <nav className="flex items-center gap-2 shrink-0" aria-label="Navigasi toko">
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
            Menampilkan data contoh (nama toko, harga, dan nomor WhatsApp
            placeholder) sebelum terhubung ke Supabase.
          </div>
        </div>
      )}

      {/* Main Split Configurator */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Sticky Visual Preview + Specs */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <ProductPreviewSvg
              shape={activeProduct.preview_shape}
              colorHex={activeVariant.hex}
              colorName={`${activeVariant.name} (${activeVariant.material})`}
              lengthMeters={lengthMeters}
              minUnit={activeProduct.min_unit}
              maxUnit={activeProduct.max_unit}
            />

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
                <p className="text-xs font-medium text-stone-600">Ukuran</p>
                <p className="text-sm font-mono font-semibold text-[#1C1917] mt-0.5">
                  {lengthMeters.toFixed(1)} {activeProduct.unit_label}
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
                            ? `+${formatRupiah(variant.price_delta_per_unit)}/m`
                            : "Harga standar"}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3: Pilih Ukuran */}
            <section className="space-y-3 rounded-xl border border-stone-200 bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="length-slider"
                  className="text-xs font-semibold text-stone-700"
                >
                  3. Ukuran ({activeProduct.unit_label})
                </label>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => adjustLength(-stepSize)}
                    className={`w-11 h-11 rounded-lg border border-stone-300 flex items-center justify-center text-[#1C1917] hover:bg-stone-100 transition ${focusRing}`}
                    aria-label="Kurangi ukuran 0.5 meter"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-16 text-center font-mono text-sm font-semibold text-[#1C1917]">
                    {lengthMeters.toFixed(1)} m
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustLength(stepSize)}
                    className={`w-11 h-11 rounded-lg border border-stone-300 flex items-center justify-center text-[#1C1917] hover:bg-stone-100 transition ${focusRing}`}
                    aria-label="Tambah ukuran 0.5 meter"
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
                step={0.1}
                value={lengthMeters}
                onChange={(e) => setLengthMeters(parseFloat(e.target.value))}
                className={`w-full h-6 accent-[#8C4A27] cursor-pointer rounded-lg ${focusRing}`}
              />

              <div className="flex justify-between text-xs text-stone-600 font-mono">
                <span>Min {activeProduct.min_unit} m</span>
                <span>Max {activeProduct.max_unit} m</span>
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
                  <span>Ukuran dipilih</span>
                  <span className="font-mono font-medium text-[#1C1917]">
                    {lengthMeters.toFixed(1)} {activeProduct.unit_label}
                  </span>
                </div>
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

              <p className="text-xs text-stone-700 leading-relaxed">
                Tanpa bayar di awal. Tim survey lokasi atau temu di workshop{" "}
                <strong className="text-[#1C1917]">{tenant.address}</strong>{" "}
                sebelum DP.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
