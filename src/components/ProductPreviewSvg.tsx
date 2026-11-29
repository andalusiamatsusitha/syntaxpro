"use client";

import type { Product } from "@/types";

interface ProductPreviewSvgProps {
  shape: Product["preview_shape"];
  colorHex: string;
  colorName: string;
  lengthMeters: number;
  minUnit: number;
  maxUnit: number;
}

export function ProductPreviewSvg({
  shape,
  colorHex,
  colorName,
  lengthMeters,
  minUnit,
  maxUnit,
}: ProductPreviewSvgProps) {
  const ratio =
    maxUnit > minUnit ? (lengthMeters - minUnit) / (maxUnit - minUnit) : 0.5;
  const widthScale = 0.84 + ratio * 0.16;

  return (
    <div className="relative flex flex-col items-center justify-center w-full h-full min-h-[300px] sm:min-h-[380px] bg-[#F7F5F0] border border-stone-200 rounded-xl p-6 overflow-hidden select-none">
      {/* Top material indicator */}
      <div className="self-start mb-auto flex items-center gap-2 rounded-lg bg-white border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700">
        <span
          className="inline-block w-3 h-3 rounded-full border border-black/15"
          style={{ backgroundColor: colorHex }}
        />
        <span>{colorName}</span>
      </div>

      {/* Vector Preview */}
      <div
        className="w-full max-w-[380px] transition-transform duration-300 ease-out my-4"
        style={{ transform: `scaleX(${widthScale})` }}
      >
        {shape === "sofa-3" && (
          <svg viewBox="0 0 400 220" className="w-full h-auto">
            <rect
              x="44"
              y="45"
              width="312"
              height="78"
              rx="16"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.22"
              strokeWidth="2"
            />
            <line
              x1="148"
              y1="52"
              x2="148"
              y2="118"
              stroke="#1C1917"
              strokeOpacity="0.14"
              strokeWidth="2"
            />
            <line
              x1="252"
              y1="52"
              x2="252"
              y2="118"
              stroke="#1C1917"
              strokeOpacity="0.14"
              strokeWidth="2"
            />
            <rect
              x="44"
              y="112"
              width="312"
              height="48"
              rx="10"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.24"
              strokeWidth="2"
            />
            <rect
              x="44"
              y="112"
              width="312"
              height="48"
              rx="10"
              fill="#ffffff"
              fillOpacity="0.08"
            />
            <rect
              x="22"
              y="78"
              width="32"
              height="92"
              rx="10"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.24"
              strokeWidth="2"
            />
            <rect
              x="346"
              y="78"
              width="32"
              height="92"
              rx="10"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.24"
              strokeWidth="2"
            />
            <rect
              x="36"
              y="156"
              width="328"
              height="16"
              rx="4"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.26"
              strokeWidth="2"
            />
            <rect x="52" y="172" width="12" height="22" rx="3" fill="#785A3C" />
            <rect x="336" y="172" width="12" height="22" rx="3" fill="#785A3C" />
          </svg>
        )}

        {shape === "sofa-l" && (
          <svg viewBox="0 0 420 240" className="w-full h-auto">
            <rect
              x="42"
              y="38"
              width="336"
              height="74"
              rx="14"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.22"
              strokeWidth="2"
            />
            <rect
              x="42"
              y="102"
              width="216"
              height="48"
              rx="10"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.24"
              strokeWidth="2"
            />
            <rect
              x="258"
              y="102"
              width="120"
              height="98"
              rx="10"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.24"
              strokeWidth="2"
            />
            <rect
              x="258"
              y="102"
              width="120"
              height="98"
              rx="10"
              fill="#ffffff"
              fillOpacity="0.06"
            />
            <rect
              x="22"
              y="72"
              width="28"
              height="86"
              rx="10"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.24"
              strokeWidth="2"
            />
            <rect
              x="370"
              y="72"
              width="28"
              height="128"
              rx="10"
              fill={colorHex}
              stroke="#1C1917"
              strokeOpacity="0.24"
              strokeWidth="2"
            />
            <rect x="52" y="150" width="11" height="20" rx="3" fill="#785A3C" />
            <rect x="268" y="200" width="11" height="20" rx="3" fill="#785A3C" />
            <rect x="358" y="200" width="11" height="20" rx="3" fill="#785A3C" />
          </svg>
        )}

        {(shape === "gorden-blackout" || shape === "gorden-vitrase") && (
          <svg viewBox="0 0 400 260" className="w-full h-auto">
            <rect
              x="70"
              y="38"
              width="260"
              height="185"
              rx="6"
              fill="#E7EFF6"
              stroke="#CBD5E1"
              strokeWidth="3"
            />
            <line x1="200" y1="38" x2="200" y2="223" stroke="#CBD5E1" strokeWidth="3" />
            <line x1="70" y1="130" x2="330" y2="130" stroke="#CBD5E1" strokeWidth="3" />
            <rect x="36" y="24" width="328" height="8" rx="4" fill="#44403C" />
            <circle cx="36" cy="28" r="7" fill="#1C1917" />
            <circle cx="364" cy="28" r="7" fill="#1C1917" />

            {shape === "gorden-vitrase" ? (
              <g opacity="0.75">
                <rect
                  x="52"
                  y="32"
                  width="148"
                  height="205"
                  rx="4"
                  fill={colorHex}
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <rect
                  x="200"
                  y="32"
                  width="148"
                  height="205"
                  rx="4"
                  fill={colorHex}
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
              </g>
            ) : (
              <g>
                <rect
                  x="48"
                  y="32"
                  width="98"
                  height="208"
                  rx="4"
                  fill={colorHex}
                  stroke="#1C1917"
                  strokeOpacity="0.2"
                  strokeWidth="1.5"
                />
                <line x1="72" y1="32" x2="72" y2="240" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
                <line x1="98" y1="32" x2="98" y2="240" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
                <line x1="124" y1="32" x2="124" y2="240" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
                <rect
                  x="254"
                  y="32"
                  width="98"
                  height="208"
                  rx="4"
                  fill={colorHex}
                  stroke="#1C1917"
                  strokeOpacity="0.2"
                  strokeWidth="1.5"
                />
                <line x1="278" y1="32" x2="278" y2="240" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
                <line x1="304" y1="32" x2="304" y2="240" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
                <line x1="330" y1="32" x2="330" y2="240" stroke="#000" strokeOpacity="0.12" strokeWidth="2" />
              </g>
            )}
          </svg>
        )}
      </div>

      {/* Dimension Blueprint Line */}
      <div className="w-full max-w-[340px] mt-auto pt-2">
        <div className="flex items-center justify-between text-xs text-stone-700">
          <span className="h-3 w-px bg-stone-500" />
          <span className="flex-1 border-b border-dashed border-stone-400 mx-1.5" />
          <span className="px-3 py-1 rounded-lg bg-white border border-stone-200 font-mono text-xs font-semibold text-[#1C1917]">
            Ukuran: {lengthMeters.toFixed(1)} m
          </span>
          <span className="flex-1 border-b border-dashed border-stone-400 mx-1.5" />
          <span className="h-3 w-px bg-stone-500" />
        </div>
      </div>
    </div>
  );
}
