---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: ParkWindow public site (index.html, hash routes)

Scope: one static site. Routes: Find parking (map, default), How it works, For hosts, Business idea, My bookings. EN/RU switch.
Mode: Operate (map + booking). Business idea and How it works pages are Read sections inside the same world.
Audience: Almaty drivers planning a short visit near Nurly Tau; secondary: curious hosts, partners, judges of the business plan.
Job: find a free bay on the map, pick a time window, reserve, get a guest pass; read the plan.
Proof: only numbers from the business-plan deck. Bays, hosts, addresses are synthetic and labelled "pilot demo".
Constraints: white base (user pin); Leaflet + OpenStreetMap data (CARTO light tiles, no key); bookings in localStorage only; no real payment.

## Direction contract

THESIS: The category standard, played straight at Yandex Go craft: a map-first white parking app where certainty (this bay, this window, this pass) is visible at every step. Refuses decoration and invented proof.

OWN-WORLD: White ground, cool neutral ramp (#f5f7fa to #0f172a), one brand blue #2350c8 from the deck for selection, prices and primary actions; green for free, grey for taken, amber for warnings only. Inter, tabular numerals. 14-20px radii on floating panels, soft offset shadows, price-pill map pins.

STORY: The visitor sees free bays around Nurly Tau with prices, sets arrival and leave times, taps a pin, sees that bay's day (free vs taken hours), reserves, enters plate, confirms demo payment, and gets a guest pass they can reopen in My bookings. The menu leads to how it works, host earnings, and the full business plan.

FIRST VIEWPORT: 64px white top bar (logo, menu, EN/RU, My bookings). Left 400px panel: heading "Free bays near Nurly Tau", date/arrive/leave controls, bay list with walk time, entry type and price. Right: full-height map with price pins; selected bay opens a floating detail card bottom-right with its day timeline and the Reserve button. Mobile: map on top, list as a bottom sheet.

FORM: Category standard (canon), chosen by the user on the decision page. seed:62b3a598cf7019a6.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Open decisions: real bay inventory, real payment provider, Kazakh language.
