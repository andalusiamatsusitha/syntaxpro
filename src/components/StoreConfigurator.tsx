"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  Search,
  ShieldCheck,
} from "lucide-react";
import { ProductPreviewSvg } from "@/components/ProductPreviewSvg";
import { formatRupiah } from "@/lib/demo-data";
import type { Product, Tenant } from "@/types";

interface StoreConfiguratorProps {
  tenant: Tenant;
  products: Product[];
}

export function StoreConfigurator({ tenant, products }: StoreConfiguratorProps) {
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
      <div className="max-w-4xl mx-auto py-16 px-4 text-center text-neutral-500">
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
      `• Model: ${activeProduct.name}\n` +
      `• Bahan & Warna: ${activeVariant.name} (${activeVariant.material})\n` +
      `• Perkiraan Ukuran: ${lengthMeters.toFixed(1)} ${activeProduct.unit_label}\n` +
      `• Estimasi Web: ${formatRupiah(totalEstimate)}\n\n` +
      `Boleh info jadwal survey atau kunjungan workshop?`
  );

  const whatsappHref = `https://wa.me/${tenant.whatsapp_number}?text=${whatsappText}`;

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-neutral-900 text-white flex items-center justify-center font-semibold text-sm shrink-0">
              {tenant.name.charAt(0).toUpperCase()}
            </div>
            <div className="truncate">
              <p className="font-semibold text-sm sm:text-base text-neutral-900 truncate">
                {tenant.name}
              </p>
              <p className="text-xs text-neutral-500 truncate hidden sm:block">
                {tenant.tagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/${tenant.slug}/track`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Cek Status Invoice</span>
            </Link>
            <Link
              href={`/${tenant.slug}/admin`}
              className="inline-flex items-center rounded-lg px-2.5 py-2 text-xs font-medium text-neutral-400 hover:text-neutral-700 transition"
            >
              Admin
            </Link>
          </div>
        </div>
      </header>

      {/* Main Clean Split Configurator */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Sticky Visual Preview + Specs */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
            <ProductPreviewSvg
              shape={activeProduct.preview_shape}
              colorHex={activeVariant.hex}
              lengthMeters={lengthMeters}
              minUnit={activeProduct.min_unit}
              maxUnit={activeProduct.max_unit}
            />

            {/* Selected Specs Bar */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-neutral-200 bg-white p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                  Model
                </p>
                <p className="text-sm font-semibold text-neutral-900 mt-0.5 truncate">
                  {activeProduct.name}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                  Bahan & Warna
                </p>
                <p className="text-sm font-semibold text-neutral-900 mt-0.5 truncate">
                  {activeVariant.name}
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
                  Ukuran
                </p>
                <p className="text-sm font-semibold text-neutral-900 mt-0.5">
                  {lengthMeters.toFixed(1)} {activeProduct.unit_label}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Interactive Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-block text-xs font-medium text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-full mb-2">
                {activeProduct.category}
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
                Simulasi Custom & Estimasi Harga
              </h1>
              <p className="text-sm text-neutral-600 mt-1.5 leading-relaxed">
                {activeProduct.description}
              </p>
            </div>

            {/* Step 1: Pilih Model */}
            <section className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500 block">
                1. Pilih Model
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {products.map((product) => {
                  const isSelected = product.id === activeProduct.id;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => handleSelectProduct(product)}
                      className={`text-left rounded-xl border p-3.5 transition ${
                        isSelected
                          ? "border-neutral-900 bg-neutral-900/2 ring-1 ring-neutral-900"
                          : "border-neutral-200 bg-white hover:border-neutral-300"
                      }`}
                    >
                      <p className="text-sm font-semibold text-neutral-900">
                        {product.name}
                      </p>
                      <p className="text-xs text-neutral-500 mt-1">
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
                <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  2. Pilih Bahan & Warna
                </label>
                <span className="text-xs text-neutral-600 font-medium">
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
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                        isSelected
                          ? "border-neutral-900 ring-1 ring-neutral-900 bg-neutral-50"
                          : "border-neutral-200 bg-white hover:border-neutral-300"
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-full border border-black/15 shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: variant.hex }}
                      >
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-white drop-shadow" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-neutral-900 truncate">
                          {variant.name}
                        </p>
                        <p className="text-[11px] text-neutral-500 truncate">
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
            <section className="space-y-3 rounded-xl border border-neutral-200 bg-white p-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5" />
                  <span>3. Ukuran ({activeProduct.unit_label})</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => adjustLength(-stepSize)}
                    className="w-7 h-7 rounded-lg border border-neutral-200 flex items-center justify-center hover:bg-neutral-50"
                    aria-label="Kurangi ukuran"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-16 text-center font-mono text-sm font-semibold">
                    {lengthMeters.toFixed(1)} m
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustLength(stepSize)}
                    className="w-7 h-7 rounded-lg border border-neutral-200 flex items-center justify-center hover:bg-neutral-50"
                    aria-label="Tambah ukuran"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <input
                type="range"
                min={activeProduct.min_unit}
                max={activeProduct.max_unit}
                step={0.1}
                value={lengthMeters}
                onChange={(e) => setLengthMeters(parseFloat(e.target.value))}
                className="w-full accent-neutral-900 cursor-pointer"
              />

              <div className="flex justify-between text-[11px] text-neutral-400 font-mono">
                <span>Min {activeProduct.min_unit} m</span>
                <span>Max {activeProduct.max_unit} m</span>
              </div>
            </section>

            {/* Price Summary & CTA */}
            <section className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-5 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>
                    Harga per {activeProduct.unit_label} ({activeVariant.material})
                  </span>
                  <span className="font-medium text-neutral-900">
                    {formatRupiah(unitPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Ukuran dipilih</span>
                  <span className="font-medium text-neutral-900">
                    {lengthMeters.toFixed(1)} {activeProduct.unit_label}
                  </span>
                </div>
              </div>

              <div className="border-t border-neutral-200 pt-3 flex items-baseline justify-between">
                <span className="text-sm font-medium text-neutral-700">
                  Estimasi Total
                </span>
                <span className="text-2xl font-bold text-neutral-900">
                  {formatRupiah(totalEstimate)}
                </span>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-3.5 text-sm font-semibold text-white hover:bg-neutral-800 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Jadwalkan Survey / Konsultasi via WA</span>
              </a>

              <div className="flex items-start gap-2 text-xs text-neutral-500 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-neutral-700 shrink-0 mt-0.5" />
                <span>
                  Tanpa bayar di awal. Tim kami survey lokasi / temu di workshop{" "}
                  <strong className="text-neutral-700">{tenant.address}</strong>{" "}
                  sebelum DP.
                </span>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
