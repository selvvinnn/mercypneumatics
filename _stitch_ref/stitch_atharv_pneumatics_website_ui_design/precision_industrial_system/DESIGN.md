---
name: Precision Industrial System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#747686'
  outline-variant: '#c4c5d7'
  surface-tint: '#2151da'
  primary: '#0037b0'
  on-primary: '#ffffff'
  primary-container: '#1d4ed8'
  on-primary-container: '#cad3ff'
  inverse-primary: '#b7c4ff'
  secondary: '#545f74'
  on-secondary: '#ffffff'
  secondary-container: '#d5e0f9'
  on-secondary-container: '#586378'
  tertiary: '#8e000c'
  on-tertiary: '#ffffff'
  tertiary-container: '#b7131a'
  on-tertiary-container: '#ffc7c1'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b7c4ff'
  on-primary-fixed: '#001551'
  on-primary-fixed-variant: '#0039b5'
  secondary-fixed: '#d8e3fc'
  secondary-fixed-dim: '#bcc7df'
  on-secondary-fixed: '#111c2e'
  on-secondary-fixed-variant: '#3d475b'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ac'
  on-tertiary-fixed: '#410002'
  on-tertiary-fixed-variant: '#93000d'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  surface-dark: '#0B1628'
  surface-dark-secondary: '#10243F'
  surface-light: '#F7F9FC'
  surface-white: '#FFFFFF'
  border-subtle: '#E2E8F0'
  border-dark: '#1E3A5F'
  text-primary: '#111827'
  text-muted: '#64748B'
  text-inverse: '#F8FAFC'
  accent-signal: '#E53935'
typography:
  headline-xl:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-mono-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.06em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system expresses a forward-looking industrial engineering ethos: uncompromising precision, heavy-duty reliability, and architectural clarity. Built for pneumatic automation and manufacturing environments, the aesthetic balances deep technical sophistication with high-velocity B2B utility.

The design movement combines **Corporate Modernism** with **Precision Technical Engineering**:
- Crisp, low-tolerance geometries inspired by technical schematics, CAD viewports, and CNC tooling.
- High-contrast visual cadence: alternating deep industrial navy canvases with clinical, cool-grey spec sheets and pure white data enclosures.
- Utilitarian metadata hierarchy: technical badges, pressure tolerances, bore sizes, and catalog codes treated as first-class UI citizens.
- Controlled use of industrial signal colors to guide operations, spec comparisons, and procurement flows without visual clutter.

## Colors

The palette establishes an engineered balance between foundational structural tones and operational signals.

- **Primary (`#1D4ED8`):** Engineering Blue. Applied to interactive focus states, primary navigational signposts, technical links, and active telemetry states.
- **Secondary (`#0B1628`):** Deep Navy. Forms the dominant structural core for high-impact hero zones, command navigation headers, technical footers, and inverted data modules.
- **Tertiary (`#E53935`):** Signal Red. Reserved strictly for conversion anchors ('Request RFQ', 'Direct Enquiry', critical machine alerts) to preserve urgency and contrast.
- **Neutral (`#64748B`):** Slated technical neutral handling descriptive metadata, secondary readings, inactive strokes, and tabular structural lines.

### Sectional Cadence
Interfaces shift between **Dark Navy Command Surfaces** (`#0B1628` and `#10243F`) for high-level overviews and dynamic equipment showcases, and **Clinical Spec Sheets** (`#F7F9FC` with `#FFFFFF` cards) for dense parametric selectors, CAD downloads, and parts matrices.

## Typography

The typographic hierarchy implements three distinct roles tailored to industrial data comprehension:

1. **Display & Section Headers (Manrope):** Dense, structural geometric sans-serif with geometric roundness anchored by tight kerning. Conveys modern engineering authority.
2. **Body & Interface Text (Inter):** Highly legible, neutral workhorse that preserves clarity across multi-column comparison tables and descriptive operational manuals.
3. **Telemetry & Nomenclature (JetBrains Mono):** Reserved for technical parameters, bar/psi pressure readings, stroke lengths, ISO classification tags, and catalog SKUs. Always rendered with explicit tracking for immediate scanning under production conditions.

## Layout & Spacing

The layout operates on a mathematical 8px baseline grid designed to align strictly with schematic wireframes and modular industrial dashboards.

- **Desktop (>= 1200px):** 12-column responsive grid with 24px (`1.5rem`) gutters and minimum 48px (`3rem`) page margins. Maximum readable container width caps at 1320px for product catalogs and technical datasheets.
- **Tablet (768px - 1199px):** 8-column layout with 20px gutters and 32px safe margins. Technical matrices enable horizontal container scrolling with fixed key headers.
- **Mobile (< 768px):** 4-column layout with 16px (`1rem`) gutters and 20px margins. Specifications collapse from multi-column rows into key-value stacked pairs.

Spacing between functional modules is generous and systematic, while internal component spacing (`space-xs` through `space-md`) remains compact and efficient to simulate physical engineering instrumentation.

## Elevation & Depth

Visual hierarchy rejects heavy, diffuse dropshadows in favor of structural precision and mechanical layering:

- **Surface Tiers:** Depth is articulated primarily through planar shift. On light canvases, depth layers step from `#F7F9FC` (canvas) to `#FFFFFF` (enclosure cards) with a precise 1px border (`#E2E8F0`). On dark canvases, depth moves from `#0B1628` to `#10243F` with 1px border (`#1E3A5F`).
- **Low-Contrast Technical Outlines:** Structural clarity is achieved via crisp 1px strokes. Overlays and popovers do not use heavy shadows; they employ a hairline border accompanied by a micro-ambient shadow (`box-shadow: 0 4px 12px rgba(11, 22, 40, 0.08)`).
- **Active Machinery States:** Interactive hover states on cards elevate not through physical projection, but via 1px border transition to `#1D4ED8` and an subtle accent top-rule (2px solid `#1D4ED8`).

## Shapes

The geometric signature is calibrated to an engineered tolerance: **Level 1 (Soft / Low Radius)**.

- **Base Radii:** Standard interactive elements (buttons, inputs, dropdowns) leverage a 4px corner radius (`roundedness: 1`). Containers, spec sheets, and dialogs max out at 6px.
- **Strict Prohibition:** Bubble shapes, circular pill pills, and continuous curvature are avoided. All components must convey the rigidity of precision-machined metal, extrusion profiles, and physical terminal mounts.

## Components

### Buttons
- **Primary Operational (`Signal Red`):** Background `#E53935`, Text `#FFFFFF`, Border-radius `4px`. High-priority conversions ("Request Quote", "Emergency Procurement"). Active state shifts to `#C62828`.
- **Secondary Technical (`Engineering Blue`):** Background `#1D4ED8`, Text `#FFFFFF`, Border-radius `4px`. Primary navigation and actions ("Download 3D CAD", "Apply Filter").
- **Tertiary Surface / Outline:** Transparent fill, 1px border `#E2E8F0` (light) or `#1E3A5F` (dark). Text `#111827` or `#F8FAFC`.

### Chips & Badges
- **Specification Badges:** Monospace font (`JetBrains Mono`, 11px), uppercase. Light background `#EDF2F7`, border `1px solid #CBD5E1`, text `#0B1628`.
- **Status Indicators:** 6px square indicator (not circular) with accompanying status label ("IN STOCK", "CUSTOM BORE", "DISCONTINUED").

### Input Fields & Selectors
- **Height & Bounds:** 40px rigid height with 1px border `#E2E8F0`. Padding `8px 12px`.
- **Focus:** 1px stroke `#1D4ED8` with a 2px offset ring in `#1D4ED8` at 15% opacity. Zero roundedness creep.

### Cards & Data Tables
- **Product & Spec Cards:** Clean `#FFFFFF` fill bounded by `#E2E8F0` 1px border. Technical header separated by a 1px internal rule. Footer displays monospace SKU and quick-action links.
- **Engineering Data Tables:** Alternating rows (`#FFFFFF` / `#F8FAFC`), column headers in uppercase `JetBrains Mono` with sort indicators, cells containing numeric data set in tabular figures (`tnum`).

### Specialized Engineering Elements
- **Blueprint Blueprint Lines:** Optional 1px technical background grid (`#E2E8F0` at 40% opacity) applied behind visual CAD models and schematic diagrams.
- **Metric Key-Value Callouts:** Horizontal block pairing a muted label (`#64748B`, 11px uppercase) above a high-contrast mono readout (`#111827`, 16px bold).