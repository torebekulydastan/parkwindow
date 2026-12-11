---
name: ParkWindow
description: Map-first hourly parking for a confirmed bay, a confirmed window and a guest pass.
colors:
  ground: "#ffffff"
  ground-soft: "#f5f7fa"
  ground-sunk: "#eef1f5"
  hairline: "#e4e8ee"
  hairline-strong: "#d3d9e1"
  ink: "#0f172a"
  ink-secondary: "#3c4a5e"
  ink-muted: "#5f6b7d"
  signal-blue: "#2350c8"
  signal-blue-deep: "#1b3f9f"
  signal-blue-wash: "#eef2fd"
  signal-blue-tint: "#dbe4fb"
  free-green: "#0b7a36"
  free-green-wash: "#e6f5eb"
  warning-amber: "#8a4b00"
  warning-amber-wash: "#fff4e0"
  conflict-red: "#b42318"
  conflict-red-wash: "#fdecea"
  chart-series-1: "#257de0"
  chart-series-2: "#f47230"
  chart-series-3: "#00b894"
  chart-series-4: "#f2a600"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(32px, 4.4vw, 48px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"cv11\", \"ss01\""
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.3
  caption:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1.45
  figure:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "52px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.02em"
rounded:
  badge: "6px"
  r-s: "10px"
  control: "12px"
  r: "14px"
  r-l: "20px"
  sheet: "22px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "28px"
  block: "72px"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.ground}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.signal-blue-deep}"
  button-primary-disabled:
    backgroundColor: "{colors.hairline-strong}"
    textColor: "{colors.ink-muted}"
  button-secondary:
    backgroundColor: "{colors.ground-sunk}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.hairline}"
  button-danger:
    backgroundColor: "{colors.conflict-red-wash}"
    textColor: "{colors.conflict-red}"
    rounded: "{rounded.control}"
    height: "44px"
  chip:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  input:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r-s}"
    padding: "0 12px"
    height: "44px"
  map-pin:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "5px 10px"
  map-pin-taken:
    backgroundColor: "{colors.ground-sunk}"
    textColor: "{colors.ink-secondary}"
  map-pin-selected:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.ground}"
  bay-row:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.r}"
    padding: "12px 8px"
  bay-row-selected:
    backgroundColor: "{colors.signal-blue-wash}"
  status-free:
    backgroundColor: "{colors.free-green-wash}"
    textColor: "{colors.free-green}"
    typography: "{typography.caption}"
    rounded: "{rounded.badge}"
    padding: "3px 8px"
  bay-card:
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.r-l}"
    padding: "20px"
    width: "400px"
  pass-head:
    backgroundColor: "{colors.signal-blue}"
    textColor: "{colors.ground}"
    padding: "14px 18px"
  top-bar:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink-secondary}"
    height: "64px"
    padding: "0 24px"
---

# Design System: ParkWindow

## Overview

**Creative North Star: "The Confirmed Bay"**

ParkWindow plays the parking-app category straight, at the craft of a top ride-hailing and maps product: a white ground, a softened street map, price pins that read at a glance, and one blue that always means "this is yours". Every screen answers the same question with less doubt than the one before it: which bay, which hours, and what you show at the gate. Certainty is the aesthetic; decoration and invented proof are refused.

The map leads and everything else floats over it or sits beside it. The OpenStreetMap standard tiles are desaturated and lifted toward white (`saturate(.45) brightness(1.06) contrast(.92)` on the tile pane) so the pins, not the streets, carry the colour. Content pages (how it works, hosts, business plan, bookings) drop the map and become calm bordered documents on the same white, with the same blue reserved for selection, figures and actions.

Availability has a fixed visual grammar that runs from the map pin to the day timeline to the guest pass: green ring and dot for free, grey dashed outline and clock for taken, diagonal hatch for booked hours, solid blue for your window, red when your window collides.

**Key Characteristics:**
- White, map-first, with a desaturated street map so price pins lead.
- One brand blue for selection, prices, primary actions and "your window"; green only for free; amber only for warnings.
- Inter with tabular numerals everywhere a time, price or count appears.
- Soft, gently rounded surfaces (10 to 22px radii); shadows only on things that float over the map.
- State is never carried by colour alone: dashed outlines, clock icons and hatching double every status.

## Colors

A cool neutral ramp on white with one working blue and three strictly assigned status hues.

### Primary
- **Signal Blue** (#2350c8): primary buttons, selected pin, selected bay number, your booking window on the timeline, guest pass header, active nav underline, figures and calculator results, focus ring. Hover and pressed text use **Signal Blue Deep** (#1b3f9f); selected rows, active toc and highlighted table rows sit on **Signal Blue Wash** (#eef2fd); input focus halo and selection use **Signal Blue Tint** (#dbe4fb).

### Status
- **Free Green** (#0b7a36 on #e6f5eb): free pins (ring, dot, price), "Free" status badges, available hours on the timeline, host-availability bars, success notices.
- **Warning Amber** (#8a4b00 on #fff4e0): warning notices and the "demo / proposal" status pill only.
- **Conflict Red** (#b42318 on #fdecea): your window when it overlaps a booking, field errors, negative figures in tables, the cancel button.

### Neutral
- **Ground** (#ffffff): page, panel, cards, pins.
- **Ground Soft** (#f5f7fa): row hover, facts box, table header, CTA band, pass footer.
- **Ground Sunk** (#eef1f5): bay number tile, secondary button, language switch track, taken pins, hatch light stripe.
- **Hairline** (#e4e8ee) and **Hairline Strong** (#d3d9e1): every border and divider; strong for inputs, chips and the timeline frame.
- **Ink** (#0f172a), **Ink Secondary** (#3c4a5e), **Ink Muted** (#5f6b7d): headings, body and nav, metadata and captions.

### Chart series
- Categorical order **#257de0, #f47230, #00b894, #f2a600** (validated dataviz order), used in the unit-economics stacked bar and its legend. A label sitting on #f2a600 is set in near-black (#0b0b0b), not white. Single-series bars use Signal Blue.

### Named Rules
**The One Blue Rule.** Signal Blue means selected, yours, or act; if a blue element is none of those, it is wrong.

**The Availability Grammar Rule.** Free is green ring plus dot, taken is grey dashed plus clock, booked is hatch, your window is blue, a clash is red; the same mapping holds on pins, list badges, timelines and legends.

**The Amber Means Caution Rule.** Amber appears only on warnings and the proposal-status pill, never as an accent.

## Typography

**Font:** Inter (Google Fonts, weights 400/500/600/700) with `system-ui, -apple-system, Segoe UI, Roboto, sans-serif` fallback, stylistic sets `cv11` and `ss01`. A deliberate single-family choice for an operate surface: dense, neutral, and complete in Cyrillic for the EN/RU switch.

### Hierarchy
- **Display** (700, clamp(32px, 4.4vw, 48px), 1.2, -0.03em): content-page H1 only.
- **Headline** (700, 26 to 28px, 1.2, -0.02em): section heads on content pages and the business document.
- **Title** (700, 17 to 24px, 1.2, -0.02em): panel heading (24px, 20px on mobile), bay card heading (19px), step title (17px), tiles and rows (16.5 to 18px).
- **Lead** (400, 16.5 to 18px, 1.55, max 62 to 64ch): the paragraph under a page or section head, in Ink Secondary.
- **Body** (400, 15px, 1.5): default text; long-form paragraphs run 15.5px capped at 66ch.
- **Label** (600, 13 to 14px): field labels (12px/500 muted), section labels, table headers (13px/600 muted), pin prices (13px/700).
- **Caption** (500 to 600, 11.5 to 12.5px): status badges, timeline ticks and key, pass field captions, demo note.
- **Figure** (700, 24 to 56px, -0.02 to -0.035em, line-height 1 to 1.05): totals, KPIs, calculator result and the guest-pass bay number (52px, 44px on small phones).

**The Tabular Numbers Rule.** Every price, time, count, tick and table figure uses `font-variant-numeric: tabular-nums`; only the guest-pass bay number and access code opt out.

## Layout

- **Top bar:** sticky, 64px (58px under 860px), 24px side padding, logo left, nav with 2px underline indicator, EN/RU segmented switch and My bookings count right.
- **Map view:** two-column grid, 400px list panel plus fluid map, height `100dvh - top bar`. Panel rhythm: 20px side padding, 8px gaps between controls, list rows inside 12px gutters. Map overlays sit 16px from the edges (legend top-left, locate button top-right, bay card bottom-right at 400px wide). Selecting a bay on desktop centres its pin in the open map area, left of the card and below the legend, so the card never covers the selection.
- **Mobile map (under 860px):** full-bleed map; the panel becomes a bottom sheet with a 22px top radius resting at 252px and opening to 72% height; the bay card spans the width with 8px insets and a 62% max height.
- **Content pages:** `max-width: 1120px` centred, 56px top and 96px bottom padding (36/72 on mobile); page head capped at 760px; sections separated by 72px (56px mobile). Grids: 4-up flow and KPI rows, 3-up cards and team, 2-up split tiles; the business page adds a 220px sticky toc beside the document.
- **Breakpoints:** 1100px (grids to 2-up, toc goes inline), 860px (mobile shell), 520px (single column).
- **Spacing rhythm:** 4/8/12/16/20/24/28px inside components, 48 to 96px between page sections.

## Elevation & Depth

Flat and bordered by default; shadows are reserved for surfaces that float over the map or the page.

**Shadow Vocabulary**
- **Float** (`0 1px 2px rgba(15,23,42,.06), 0 8px 24px rgba(15,23,42,.10)`): bay card, mobile nav drawer, toast, tooltip.
- **Float Small** (`0 1px 2px rgba(15,23,42,.08), 0 2px 6px rgba(15,23,42,.06)`): map legend, locate button, zoom control, landmark label, active language segment.
- **Pin** (`0 1px 2px rgba(15,23,42,.18), 0 4px 10px rgba(15,23,42,.14)`): price pins over the map.
- **Sheet** (`0 -4px 24px rgba(15,23,42,.14)`): mobile bottom sheet.
- **Your Window** (`0 2px 6px rgba(35,80,200,.35)`): the blue selection block on the day timeline.

The top bar uses 96% white with `backdrop-filter: saturate(1.4) blur(8px)` and a hairline bottom border rather than a shadow.

**The Float-Only Shadow Rule.** If a surface does not sit over the map or over other content, it gets a 1px Hairline border and no shadow.

## Shapes

Gently rounded throughout, scaled to the size of the surface: 6px for status badges, 10px for inputs, timeline and toc items, 12px for buttons, map controls and notices, 14px for bay rows, cards and the facts box, 18 to 20px for the guest pass, tiles and floating cards, 22px for the mobile sheet, and full pills for chips, map pins and count badges. Map pins carry a 10px rotated-square tail that inherits the pin fill. Dashed lines are meaningful, never ornamental: the taken pin outline, the guest-pass tear line, and the empty-state frame. Icons are inline stroke SVGs (2px stroke, round caps and joins) at 14 to 20px.

## Components

### Buttons
Solid, quiet, 44px tall (40px for ghost and card actions), 12px radius, 600 weight, 8px icon gap, 1px press nudge.
- **Primary:** Signal Blue, white text; hover Signal Blue Deep; disabled Hairline Strong with muted text; loading shows a 16px spinner.
- **Secondary:** Ground Sunk with Ink; hover Hairline.
- **Ghost:** transparent, Ink Secondary; hover Ground Soft; current page in blue on Blue Wash.
- **Danger:** Red Wash with red text; hover #fadad6.

### Chips and pills
Filter chips are 999px pills with a Hairline Strong border, 6px 14px padding, 14px/500; the selected chip inverts to Ink with white text. Info pills (Ground Soft, blue icon) state facts; the amber pill marks proposal status.

### Inputs
44px, 1px Hairline Strong, 10px radius, 12px padding, tabular numerals, custom chevron on selects. Hover darkens the border; focus turns it blue with a 3px Blue Tint halo; invalid turns it red with a 3px Red Wash halo and a 13px red message.

### Navigation
Top-bar links in Ink Secondary 15px/500 with a 2px blue underline on the current page; on mobile they drop into a full-width drawer with 48px rows and a Blue Wash current state. The EN/RU switch is a segmented control on Ground Sunk with a white raised active segment.

### Map pins (signature)
Price pills over the map, 13px/700, with a tail. **Free:** white with a 1.5px green inner ring, green dot and green price. **Taken:** Ground Sunk with a 1.5px dashed grey outline, clock icon and muted text. **Selected:** Signal Blue fill, white text, scaled 1.12 above its neighbours. Hover lifts 2px and scales 1.05; keyboard focus draws a 2px blue outline.

### Bay list row
A full-width button: 52px Ground Sunk bay-number tile, name (15px/600), muted meta line with 14px icons (walk time, entry type), right-aligned tabular price with "/h" caption, and a status badge beneath. Hover Ground Soft; selected Blue Wash with the number tile turned blue. Taken rows mute their name and price.

### Bay card and day timeline (signature)
A 400px white floating card (20px radius, Float shadow) that rises 12px into place. It carries the blue bay-number tile, a two-column facts box on Ground Soft, and the 06:00 to 24:00 day timeline: a 40px bar framed in Hairline Strong where free hours are green wash, booked hours are hatch, and your window is an inset blue block that slides on change and turns red on conflict, with tick labels and a key below. A sticky card foot (white, bottom-rounded to the card's 20px radius, a 1px top hairline on mobile) pins the live notice to the card's bottom, green when the window is free and red on a conflict, with the total row beneath it: a 24px tabular price over a hairline and the Reserve button. Booking steps show as a row of 4px progress segments.

### Guest pass (signature)
An 18px-radius bordered ticket: a Signal Blue header with a translucent "confirmed" pill, a 52px bay number, the address, the access code right-aligned, a dashed tear line, a three-column grid of date, arrive and leave, and a Ground Soft footer with instructions. Past passes take an Ink Secondary (#3c4a5e) header and cancelled passes an Ink Muted (#5f6b7d) header, both keeping white text at AA contrast.

### Content surfaces
Rows (title column plus body column between hairlines), bordered tiles and cards (14 to 20px radius, 20 to 28px padding), a 4-up numbered flow with Blue Wash step numbers, a schedule diagram reusing the timeline grammar (bars carry a full label and a short time-range label such as "10–12"; under 860px only the short one shows, at 12px), tables with a rounded Ground Soft header and right-aligned tabular numeric columns (highlighted total row in Blue Wash and Blue Deep, negatives in red), KPI tiles, and a CTA band on Ground Soft.

### Charts
Horizontal bars (28px, Signal Blue, square start and 4px rounded end, value label outside) and a 40px stacked bar in the categorical series order with 2px gaps, in-bar values, a legend with 10px swatches, and an Ink tooltip.

### Notices and toast
Notices are 12px-radius tinted strips with a 16px icon: warn (amber), error (red), ok (green), info (Ground Soft). The toast is an Ink pill-ish 12px-radius bar centred at the bottom.

## Do's and Don'ts

### Do:
- **Do** keep Signal Blue (#2350c8) for selection, your window, prices on pins, figures and primary actions only.
- **Do** double every availability state with a non-colour cue: green ring plus dot, dashed outline plus clock, hatch for booked hours.
- **Do** set every time, price and count in Inter with tabular numerals.
- **Do** keep the base map softened (`saturate(.45) brightness(1.06) contrast(.92)`) so pins lead.
- **Do** float only what sits over the map or page (pins, bay card, map controls, sheet, toast); border everything else with 1px #e4e8ee.
- **Do** use the chart series in order #257de0, #f47230, #00b894, #f2a600, with dark labels on #f2a600.
- **Do** keep controls at 44px minimum height and give every interactive element the 2px blue focus outline.

### Don't:
- **Don't** introduce a second accent hue or use amber or green decoratively.
- **Don't** put eyebrow or kicker labels above headings; a small label belongs on a card only when it carries data (a date range, a phase).
- **Don't** add decorative gradients; the only pattern in the system is the booked-hours hatch.
- **Don't** add shadows to bordered content surfaces or use hard offset shadows.
- **Don't** use glyph or emoji icons; icons are inline 2px-stroke SVGs.
- **Don't** invent testimonials, ratings, partner logos or usage figures; proposal numbers stay labelled as illustrative.
