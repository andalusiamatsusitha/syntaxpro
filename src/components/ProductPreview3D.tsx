"use client";

import { useEffect, useRef, useState } from "react";

interface ProductPreview3DProps {
  glbUrl: string;
  colorHex: string;
  colorName: string;
  lengthValue: number;
  depthCm?: number;
  unitLabel: string;
  alt: string;
}

interface ModelViewerMaterial {
  name?: string;
  pbrMetallicRoughness?: {
    setBaseColorFactor: (rgba: [number, number, number, number]) => void;
  };
}

interface ModelViewerElement extends HTMLElement {
  model?: {
    materials: ModelViewerMaterial[];
  };
}

function hexToRgba(hex: string): [number, number, number, number] {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return [0.8, 0.8, 0.8, 1];
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b, 1];
}

export function ProductPreview3D({
  glbUrl,
  colorHex,
  colorName,
  lengthValue,
  depthCm,
  unitLabel,
  alt,
}: ProductPreview3DProps) {
  const viewerRef = useRef<ModelViewerElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const scriptId = "google-model-viewer-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "module";
      script.src =
        "https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js";
      document.head.appendChild(script);
    }
  }, []);

  useEffect(() => {
    setIsLoaded(false);
  }, [glbUrl]);

  const applyColor = (el: ModelViewerElement | null, hex: string) => {
    if (!el?.model?.materials) return;
    const rgba = hexToRgba(hex);
    for (const mat of el.model.materials) {
      const matName = (mat.name ?? "").toLowerCase();
      // Skip wooden legs/frame or metal parts when recoloring upholstery
      if (
        matName.includes("wood") ||
        matName.includes("leg") ||
        matName.includes("metal") ||
        matName.includes("gold") ||
        matName.includes("brass")
      ) {
        continue;
      }
      mat.pbrMetallicRoughness?.setBaseColorFactor(rgba);
    }
  };

  useEffect(() => {
    const el = viewerRef.current;
    if (!el) return;

    const onLoad = () => {
      setIsLoaded(true);
      applyColor(el, colorHex);
    };

    el.addEventListener("load", onLoad);
    if (isLoaded) {
      applyColor(el, colorHex);
    }

    return () => {
      el.removeEventListener("load", onLoad);
    };
  }, [colorHex, glbUrl, isLoaded]);

  const dimensionText =
    unitLabel === "cm" && depthCm
      ? `Panjang: ${lengthValue} cm x Lebar: ${depthCm} cm`
      : `Ukuran: ${lengthValue.toFixed(1)} ${unitLabel}`;

  return (
    <div className="relative flex flex-col justify-between w-full h-full min-h-[340px] sm:min-h-[420px] bg-[#F7F5F0] border border-stone-200 rounded-xl p-4 sm:p-5 overflow-hidden">
      {/* Top Info Bar */}
      <div className="flex items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2 rounded-lg bg-white border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700">
          <span
            className="inline-block w-3 h-3 rounded-full border border-black/15"
            style={{ backgroundColor: colorHex }}
          />
          <span>{colorName}</span>
        </div>

        <span className="rounded-lg bg-white border border-stone-200 px-2.5 py-1.5 text-xs font-medium text-stone-700">
          3D Interaktif (Putar & Zoom)
        </span>
      </div>

      {/* 3D Model Viewer */}
      <div className="relative w-full h-[250px] sm:h-[310px] my-2">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-stone-600">
            Memuat model 3D...
          </div>
        )}
        {/* @ts-expect-error model-viewer is a custom web component loaded via script */}
        <model-viewer
          ref={viewerRef}
          src={glbUrl}
          alt={alt}
          camera-controls
          auto-rotate
          auto-rotate-delay="1500"
          shadow-intensity="0.7"
          exposure="1.05"
          interaction-prompt="none"
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: "transparent",
          }}
        />
      </div>

      {/* Dimension Blueprint Bar */}
      <div className="w-full max-w-[380px] mx-auto pt-1 z-10">
        <div className="flex items-center justify-between text-xs text-stone-700">
          <span className="h-3 w-px bg-stone-500" />
          <span className="flex-1 border-b border-dashed border-stone-400 mx-1.5" />
          <span className="px-3 py-1 rounded-lg bg-white border border-stone-200 font-mono text-xs font-semibold text-[#1C1917]">
            {dimensionText}
          </span>
          <span className="flex-1 border-b border-dashed border-stone-400 mx-1.5" />
          <span className="h-3 w-px bg-stone-500" />
        </div>
      </div>
    </div>
  );
}
