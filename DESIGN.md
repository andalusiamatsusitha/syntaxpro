# Design Direction: Workshop Studio (Custom Sofa & Interior Configurator)

## Identity & Purpose
- **Product:** Multi-tenant interactive price & fabric configurator + workshop invoice progress tracker for local custom sofa and curtain/interior workshops.
- **Visual Character:** Clean, tactile, architectural showroom. Inspired by modern custom-packaging configurators: crisp white workspace for clarity, warm stone stage for the product preview, and a single warm terracotta-oak accent echoing wood frames and upholstery craft.
- **Dial:** `ENERGY 2 / RHYTHM 2 / MOTION 1`
  - **ENERGY 2 (Balanced):** Crisp hierarchy with one clear focal point per screen (the live preview + price total on the storefront; the status card on the tracker).
  - **RHYTHM 2 (Consistent with deliberate breaks):** Split 2-column configurator on desktop, stacked single-column flow on mobile; clean summary cards paired with vertical timeline logs.
  - **MOTION 1 (Calm):** Subtle CSS transitions on color/width changes and hover states only; no scroll-jacking or bounce animations.

## Palette (R-29, R-25 WCAG AA)
- **Canvas:** `#FFFFFF` (Crisp White) — keeps fabric colors accurate without tinting.
- **Preview Stage:** `#F7F5F0` (Warm Stone) — separates the product silhouette from the white controls without heavy shadows or grids.
- **Primary Ink:** `#1C1917` (Deep Charcoal) — high-contrast readable body and headings (~17:1 on white).
- **Secondary Ink:** `#57534E` (Stone 600) — metadata and helper labels (~7.4:1 on white, passes WCAG AA 4.5:1).
- **Borders:** `#E7E5E4` (Stone 200) — structural separation instead of drop shadows.
- **Deliberate Accent:** `#8C4A27` (Terracotta Oak) — used sparingly for active selections, focus rings, and primary workshop CTA (~6.4:1 with white text).

## Typography (R-06)
- **Sans:** `Plus Jakarta Sans` — clean geometric proportions with high legibility for Indonesian product copy and pricing tables.
- **Mono:** `IBM Plex Mono` — used strictly for meter dimensions (`2.2 m`) and invoice codes (`INV-2611-001`) so numbers align cleanly.

## Radius & Elevation System (R-11, R-12)
- **Buttons, Inputs, Chips:** `rounded-lg` (8px) — consistent tactile controls.
- **Cards, Panels, Preview Stage:** `rounded-xl` (12px) — soft architectural framing.
- **Circular Only:** `rounded-full` reserved strictly for fabric color swatches and timeline nodes.
- **Shadows:** Flat 1px borders (`border-stone-200`) instead of floating shadows.

## Icon Rationale (R-04)
- Icons are used only where they speed up recognition of an action or navigation: `MessageCircle` (WhatsApp CTA), `Search` (Invoice lookup), `ArrowLeft`/`ArrowRight` (navigation), `Copy`/`Check` (clipboard feedback), `Plus`/`Minus` (meter stepper). Decorative icons are omitted.
