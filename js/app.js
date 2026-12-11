/* ParkWindow — app logic: routing, i18n, map, availability, booking flow, pages. */
(function () {
  "use strict";
  const { NURLY_TAU, PRICE, FARES, EXTRA_HOUR, CITY_LOT, fare, HOST_SHARE, BUFFER, BAYS, sampleBookings, DEMO_START } = window.PW_DATA;
  const DAY_START = 6 * 60, DAY_END = 24 * 60;

  /* ---------- Icons (Lucide-style, 24px grid, 2px stroke) ---------- */
  const ICONS = {
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    locate: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    walk: '<circle cx="13" cy="4" r="2"/><path d="m9 20 3-6 3 2v6M7 12l3-4 4 1 3 3M10 8l-1 5"/>',
    key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v3h-4a2 2 0 0 0 0 4h4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    refresh: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pin: '<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    nav: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    left: '<path d="M20 20v-7a4 4 0 0 0-4-4H4"/><path d="M9 14 4 9l5-5"/>',
    right: '<path d="m15 14 5-5-5-5"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',
    up: '<path d="m5 12 7-7 7 7M12 19V5"/>',
    uturn: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.33 2q2 0 3.07-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.53"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>'
  };
  const icon = (n) => `<span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[n] || ""}</svg></span>`;
  function hydrateIcons(root) {
    (root || document).querySelectorAll("[data-ico]").forEach((el) => {
      if (!el.firstChild) el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[el.dataset.ico] || ""}</svg>`;
    });
  }

  /* ---------- Helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const fmt = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseYmd = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const nowMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
  const todayStr = () => ymd(new Date());
  const money = (n) => `${Math.round(n).toLocaleString(state.lang === "ru" ? "ru-RU" : "en-US").replace(/\s/g, "\u00a0")}\u00a0₸`;
  const hoursOf = (s, e) => (e - s) / 60;
  const winFare = () => fare(Math.max(0, hoursOf(state.start, state.end)));
  // "2 hours · 190 ₸ per hour", or the 1-hour minimum note for shorter stays
  const fareLine = (h) => t("card.total", t("hours", h), h >= 1 ? money(fare(h) / h) : null);

  function t(key, ...args) {
    const d = window.I18N[state.lang] || window.I18N.en;
    const v = d[key] !== undefined ? d[key] : window.I18N.en[key];
    return typeof v === "function" ? v(...args) : v !== undefined ? v : key;
  }
  const B = () => window.BIZ[state.lang];

  function dateLabel(ds) {
    if (ds === todayStr()) return t("today");
    if (ds === ymd(addDays(new Date(), 1))) return t("tomorrow");
    return parseYmd(ds).toLocaleDateString(state.lang === "ru" ? "ru-RU" : "en-GB", { weekday: "short", day: "numeric", month: "short" });
  }
  function distM(a, b) {
    const R = 6371000, toR = Math.PI / 180;
    const dLat = (b[0] - a[0]) * toR, dLng = (b[1] - a[1]) * toR;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * toR) * Math.cos(b[0] * toR) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  const walkMin = (bay) => Math.max(2, Math.round(distM([bay.lat, bay.lng], NURLY_TAU) * 1.3 / 75));

  /* ---------- Storage ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const getBookings = () => store.get("pw.bookings", []);
  const saveBookings = (b) => { store.set("pw.bookings", b); updateCount(); };

  /* ---------- State ---------- */
  function defaultTime() {
    const n = nowMin();
    let s = Math.ceil((n + 15) / 30) * 30;
    let date = todayStr();
    if (s < 10 * 60) s = 10 * 60;
    if (s > 21 * 60) { s = 10 * 60; date = ymd(addDays(new Date(), 1)); }
    return { date, start: s, end: Math.min(s + 120, DAY_END) };
  }
  const dt = defaultTime();
  const state = {
    lang: store.get("pw.lang", (navigator.language || "en").toLowerCase().startsWith("ru") ? "ru" : "en"),
    route: "map",
    date: dt.date, start: dt.start, end: dt.end,
    filter: "free",
    selected: null,
    step: "view",
    form: { name: "", phone: "", plate: "" },
    errors: {},
    lastId: null,
    paying: false,
    /* Directions: point A, the bay being routed to, the route itself and drive times to every bay. */
    dir: { on: false, from: { lat: DEMO_START.lat, lng: DEMO_START.lng, kind: "demo" }, bayId: null,
      loading: false, error: false, data: null, table: {}, showSteps: false, picking: false }
  };

  /* ---------- Availability ---------- */
  function windowFor(bay, date) {
    const wd = parseYmd(date).getDay();
    return bay.avail[wd === 0 || wd === 6 ? 1 : 0];
  }
  function scheduleFor(bay, date, ignoreId) {
    const win = windowFor(bay, date);
    const booked = sampleBookings(bay, date, win).map((x) => ({ s: x[0], e: x[1], mine: false }));
    getBookings().forEach((b) => {
      if (b.bayId === bay.id && b.date === date && b.status === "confirmed" && b.id !== ignoreId) booked.push({ s: b.start, e: b.end, mine: true, id: b.id });
    });
    booked.sort((a, b) => a.s - b.s);
    return { open: win[0], close: win[1] - BUFFER, hostBack: win[1], booked };
  }
  function freeGaps(sch, from) {
    const gaps = [];
    let c = Math.max(sch.open, from);
    sch.booked.forEach((b) => { if (b.s > c) gaps.push([c, b.s]); c = Math.max(c, b.e); });
    if (sch.close > c) gaps.push([c, sch.close]);
    return gaps.filter((g) => g[1] - g[0] >= 30);
  }
  function earliestBookable(date) {
    return date === todayStr() ? Math.ceil(nowMin() / 30) * 30 : 0;
  }
  function check(bay, date, s, e, ignoreId) {
    const sch = scheduleFor(bay, date, ignoreId);
    const from = earliestBookable(date);
    const dur = e - s;
    const suggest = () => {
      const gaps = freeGaps(sch, from);
      const fit = gaps.find((g) => g[1] - g[0] >= dur);
      if (fit) return [fit[0], fit[0] + dur];
      const big = gaps.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]))[0];
      return big ? [big[0], big[1]] : null;
    };
    if (e <= s) return { ok: false, reason: "bad", sch };
    if (s < from) return { ok: false, reason: "past", sch, suggestion: suggest() };
    if (s < sch.open || e > sch.close) return { ok: false, reason: "outside", sch, suggestion: suggest() };
    const c = sch.booked.find((b) => b.s < e && b.e > s);
    if (c) return { ok: false, reason: "conflict", conflict: [c.s, c.e], sch, suggestion: suggest() };
    return { ok: true, sch };
  }

  /* ---------- i18n static ---------- */
  function applyStatic() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
  }

  /* ---------- Routing ---------- */
  const ROUTES = ["map", "how", "pricing", "hosts", "business", "bookings"];
  function route(first) {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const r = parts[0] || "map";
    state.route = ROUTES.includes(r) ? r : "map";
    if (state.route === "map" && parts[1] && BAYS.some((b) => b.id === parts[1].toUpperCase())) {
      state.selected = parts[1].toUpperCase(); state.step = "view";
    }
    $$(".view").forEach((v) => { v.hidden = v.dataset.view !== state.route; });
    $$("[data-route]").forEach((a) => {
      if (a.dataset.route === state.route) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.body.classList.toggle("route-map", state.route === "map");
    closeMenu();
    renderRoute();
    if (state.route === "map") { setTimeout(() => map && map.invalidateSize(), 0); }
    else if (!first) { window.scrollTo(0, 0); }
    if (!first) $("#main").focus({ preventScroll: true });
    const titles = { map: t("nav.map"), how: t("nav.how"), pricing: t("nav.pricing"), hosts: t("nav.hosts"), business: t("nav.business"), bookings: t("nav.bookings") };
    document.title = `${titles[state.route]} · ParkWindow`;
  }
  function renderRoute() {
    if (state.route === "map") renderMap();
    if (state.route === "how") renderHow();
    if (state.route === "pricing") renderPricing();
    if (state.route === "hosts") renderHosts();
    if (state.route === "business") renderBusiness();
    if (state.route === "bookings") renderBookings();
  }

  /* ---------- Menu ---------- */
  function closeMenu() { $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }
  $("#menuBtn").addEventListener("click", () => {
    const open = !$("#nav").classList.contains("open");
    $("#nav").classList.toggle("open", open);
    $("#menuBtn").setAttribute("aria-expanded", String(open));
  });

  function updateCount() {
    const n = getBookings().filter((b) => b.status === "confirmed" && !isPast(b)).length;
    const el = $("#bookingCount");
    el.hidden = n === 0;
    el.textContent = n;
  }
  const isPast = (b) => b.date < todayStr() || (b.date === todayStr() && b.end <= nowMin());

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, 3200);
  }

  /* ========== MAP VIEW ========== */
  let map = null;
  const markers = {};

  function initMap() {
    if (map || typeof L === "undefined") return;
    map = L.map("map", { zoomControl: false, attributionControl: true }).setView([43.2328, 76.9528], 16);
    /* OpenStreetMap's tile servers refuse pages opened straight from disk (file://, no Referer),
       so a double-clicked index.html uses Esri's street map; served over http(s) it uses OpenStreetMap. */
    if (location.protocol === "file:") {
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 19,
        attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors, and the GIS user community'
      }).addTo(map);
    } else {
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
    }
    L.control.zoom({ position: "bottomleft" }).addTo(map);
    L.marker(NURLY_TAU, {
      interactive: false, keyboard: false, zIndexOffset: -100,
      icon: L.divIcon({ className: "pin-wrap", iconSize: [0, 0], html: `<div class="landmark">${icon("building")}Nurly Tau</div>` })
    }).addTo(map);
    BAYS.forEach((bay) => {
      const m = L.marker([bay.lat, bay.lng], { keyboard: true, title: bay.id, riseOnHover: true, icon: pinIcon(bay, false, false) }).addTo(map);
      m.on("click", () => selectBay(bay.id, true));
      markers[bay.id] = m;
    });
    map.on("click", (e) => {
      if (state.dir.picking) { setStart({ lat: e.latlng.lat, lng: e.latlng.lng, kind: "pin" }); return; }
      if (state.selected && state.step === "view") { clearRoute(); state.selected = null; renderMap(); }
    });
  }
  function pinIcon(bay, free, sel) {
    return L.divIcon({
      className: "pin-wrap", iconSize: [0, 0],
      html: free || sel
        ? `<div class="pin ${free ? "free" : "busy"} ${sel ? "sel" : ""}"><span class="pin-dot"></span>${bay.id} · <b>${money(winFare())}</b></div>`
        : `<div class="pin busy">${icon("clock")}${bay.id}</div>`
    });
  }

  function fillTimeSelects() {
    const fs = $("#fStart"), fe = $("#fEnd");
    let a = "", b = "";
    for (let m = DAY_START; m <= DAY_END - 30; m += 30) a += `<option value="${m}">${fmt(m)}</option>`;
    for (let m = DAY_START + 30; m <= DAY_END; m += 30) b += `<option value="${m}">${fmt(m)}</option>`;
    fs.innerHTML = a; fe.innerHTML = b;
    const fd = $("#fDate");
    fd.min = todayStr(); fd.max = ymd(addDays(new Date(), 13));
  }
  function syncWhen() {
    $("#fDate").value = state.date;
    $("#fStart").value = state.start;
    $("#fEnd").value = state.end;
  }
  function setTime(s, e) {
    const dur = (e > s ? e : s + 120) - s;
    state.start = Math.max(DAY_START, Math.min(s, DAY_END - 30));
    state.end = Math.min(state.start + dur, DAY_END);
    if (state.end <= state.start) state.end = state.start + 30;
  }

  $("#fDate").addEventListener("change", (e) => {
    const v = e.target.value;
    if (!v) return;
    state.date = v < todayStr() ? todayStr() : v;
    renderMap();
  });
  $("#fStart").addEventListener("change", (e) => {
    const s = +e.target.value, dur = state.end - state.start;
    setTime(s, s + (dur > 0 ? dur : 120));
    renderMap();
  });
  $("#fEnd").addEventListener("change", (e) => {
    state.end = +e.target.value;
    if (state.end <= state.start) state.start = Math.max(DAY_START, state.end - 60);
    renderMap();
  });
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    state.filter = b.dataset.filter;
    $$("#chips .chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    renderMap();
  });
  $("#recenter").addEventListener("click", () => fitFree(true));
  $("#whenChip").addEventListener("click", () => { toggleSheet(true); setTimeout(() => $("#fStart").focus(), 350); });

  /* Fit the map to the bays free for the chosen time, leaving room for the panel or sheet. */
  let fitted = false;
  function fitFree(animate) {
    if (!map) return;
    const free = BAYS.filter((b) => check(b, state.date, state.start, state.end).ok);
    const pts = (free.length ? free : BAYS).map((b) => [b.lat, b.lng]).concat([NURLY_TAU]);
    map.fitBounds(L.latLngBounds(pts), {
      paddingTopLeft: [40, 90], paddingBottomRight: isMobile() ? [40, 290] : [40, 40], maxZoom: 17, animate: !!animate
    });
  }
  /* Pan so the selected pin sits in the map area the card leaves uncovered. */
  function focusBay(bay, animate) {
    if (!map || !bay) return;
    const size = map.getSize();
    const desired = isMobile()
      ? L.point(size.x / 2, Math.max(80, size.y * 0.2))
      : L.point(Math.max(80, (size.x - 432) / 2), (size.y + 72) / 2);   // keep clear of the legend at the top
    const p = map.latLngToContainerPoint([bay.lat, bay.lng]);
    map.panBy(p.subtract(desired), { animate: animate !== false });
  }
  $("#sheetHandle").addEventListener("click", () => toggleSheet());
  function toggleSheet(force) {
    const p = $("#panel");
    const open = force !== undefined ? force : !p.classList.contains("open");
    p.classList.toggle("open", open);
    $("#sheetHandle").setAttribute("aria-expanded", String(open));
  }
  const isMobile = () => window.matchMedia("(max-width: 860px)").matches;

  /* ========== DIRECTIONS (OSRM public router, OpenStreetMap roads) ========== */
  const OSRM = "https://router.project-osrm.org";
  let routeLayer = null, aMarker = null, routeAbort = null, tableAbort = null;
  const D = state.dir;

  function fmtDist(m) {
    const ru = state.lang === "ru";
    if (m < 1000) return `${Math.max(10, Math.round(m / 10) * 10)} ${ru ? "м" : "m"}`;
    return `${(m / 1000).toFixed(1).replace(".", ru ? "," : ".")} ${ru ? "км" : "km"}`;
  }
  function fmtDur(sec) {
    const ru = state.lang === "ru";
    const n = Math.max(1, Math.round(sec / 60));
    if (n < 60) return `${n} ${ru ? "мин" : "min"}`;
    return `${Math.floor(n / 60)} ${ru ? "ч" : "h"} ${n % 60} ${ru ? "мин" : "min"}`;
  }
  function startName() {
    return D.from.kind === "gps" ? t("dir.gpsName") : D.from.kind === "pin" ? t("dir.pinName") : t("dir.demoName");
  }
  function aIcon() {
    return L.divIcon({ className: "pin-wrap", iconSize: [0, 0], html: `<div class="ab-pin" title="${esc(startName())}">A</div>` });
  }
  function placeA() {
    if (!map) return;
    if (!aMarker) {
      aMarker = L.marker([D.from.lat, D.from.lng], { draggable: true, keyboard: false, zIndexOffset: 900, icon: aIcon() }).addTo(map);
      aMarker.on("dragend", () => { const p = aMarker.getLatLng(); setStart({ lat: p.lat, lng: p.lng, kind: "pin" }); });
    } else {
      aMarker.setLatLng([D.from.lat, D.from.lng]); aMarker.setIcon(aIcon());
      if (!map.hasLayer(aMarker)) aMarker.addTo(map);
    }
  }
  function drawLine(coords, dashed) {
    if (routeLayer) routeLayer.remove();
    routeLayer = L.layerGroup([
      L.polyline(coords, { color: "#ffffff", weight: 10, opacity: 0.95, interactive: false, lineJoin: "round" }),
      L.polyline(coords, { color: dashed ? "#5f6b7d" : "#2350c8", weight: dashed ? 4 : 6, opacity: 1, dashArray: dashed ? "8 10" : null, interactive: false, lineJoin: "round" })
    ]).addTo(map);
  }
  function fitRoute(coords) {
    if (!map || !coords || !coords.length) return;
    const size = map.getSize();
    const box = $("#routeBoxMap");
    const opts = isMobile()
      ? { paddingTopLeft: [28, (box && box.offsetHeight ? box.offsetHeight : 150) + 28], paddingBottomRight: [28, Math.round(size.y * 0.47) + 20] }
      : { paddingTopLeft: [50, 90], paddingBottomRight: [state.selected ? 460 : 50, 50] };
    map.fitBounds(L.latLngBounds(coords), { ...opts, maxZoom: 17 });
  }

  /* Drive times from A to every bay, shown in the list and used to pick the nearest. */
  async function loadTable() {
    if (tableAbort) tableAbort.abort();
    tableAbort = new AbortController();
    const pts = [[D.from.lng, D.from.lat]].concat(BAYS.map((b) => [b.lng, b.lat])).map((p) => p.join(",")).join(";");
    try {
      const r = await fetch(`${OSRM}/table/v1/driving/${pts}?sources=0&annotations=duration,distance`, { signal: tableAbort.signal });
      const j = await r.json();
      if (j.code !== "Ok") throw new Error(j.code);
      D.table = {};
      BAYS.forEach((b, i) => { D.table[b.id] = { dur: j.durations[0][i + 1], dist: j.distances[0][i + 1] }; });
    } catch (e) {
      if (e.name === "AbortError") return null;
      D.table = {};
      BAYS.forEach((b) => { const m = distM([D.from.lat, D.from.lng], [b.lat, b.lng]) * 1.35; D.table[b.id] = { dur: m / 8.3, dist: m, approx: true }; });
    }
    if (state.route === "map") renderMap();
    return D.table;
  }

  async function routeTo(bay) {
    if (!bay || !map) return;
    D.on = true; D.bayId = bay.id; D.loading = true; D.error = false; D.data = null; D.showSteps = D.showSteps && !isMobile();
    placeA();
    const straight = [[D.from.lat, D.from.lng], [bay.lat, bay.lng]];
    drawLine(straight, true);
    renderRouteBox();
    if (routeAbort) routeAbort.abort();
    routeAbort = new AbortController();
    try {
      const r = await fetch(`${OSRM}/route/v1/driving/${D.from.lng},${D.from.lat};${bay.lng},${bay.lat}?overview=full&geometries=geojson&steps=true`, { signal: routeAbort.signal });
      const j = await r.json();
      if (j.code !== "Ok" || !j.routes || !j.routes.length) throw new Error(j.code || "NoRoute");
      const rt = j.routes[0];
      const coords = rt.geometry.coordinates.map((c) => [c[1], c[0]]);
      D.data = { dist: rt.distance, dur: rt.duration, coords, steps: (rt.legs[0] && rt.legs[0].steps) || [] };
      D.loading = false;
      drawLine(coords, false);
      fitRoute(coords);
    } catch (e) {
      if (e.name === "AbortError") return;
      const m = distM(straight[0], straight[1]);
      D.data = { dist: m * 1.35, dur: (m * 1.35) / 8.3, coords: straight, steps: [], approx: true };
      D.loading = false; D.error = true;
      fitRoute(straight);
    }
    renderRouteBox();
    renderCard();
  }

  function clearRoute() {
    D.on = false; D.bayId = null; D.data = null; D.loading = false; D.error = false; D.picking = false; D.table = {};
    if (routeAbort) routeAbort.abort();
    if (tableAbort) tableAbort.abort();
    if (routeLayer) { routeLayer.remove(); routeLayer = null; }
    if (aMarker && map) map.removeLayer(aMarker);
    $(".map-wrap").classList.remove("picking");
    renderRouteBox();
  }

  function setStart(from) {
    D.from = from; D.picking = false;
    $(".map-wrap").classList.remove("picking");
    placeA();
    loadTable();
    const bay = BAYS.find((b) => b.id === (D.bayId || state.selected));
    if (bay) routeTo(bay); else renderRouteBox();
  }

  function useMyLocation() {
    if (!navigator.geolocation) { toast(t("dir.gpsErr")); return; }
    toast(t("dir.locating"));
    navigator.geolocation.getCurrentPosition(
      (p) => setStart({ lat: p.coords.latitude, lng: p.coords.longitude, kind: "gps" }),
      () => toast(t("dir.gpsErr")),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }

  async function goNearest() {
    const free = BAYS.filter((b) => check(b, state.date, state.start, state.end).ok);
    if (!free.length) { toast(t("dir.none")); return; }
    const btn = $("#nearestBtn");
    btn.classList.add("loading");
    placeA();
    const table = (await loadTable()) || D.table;
    btn.classList.remove("loading");
    const best = free.slice().sort((a, b) => ((table[a.id] || {}).dur || 1e9) - ((table[b.id] || {}).dur || 1e9))[0];
    D.on = true;
    selectBay(best.id, true);
    toast(t("dir.found", best.id, fmtDur((table[best.id] || {}).dur || 0)));
  }
  $("#nearestBtn").addEventListener("click", goNearest);

  function stepText(s, bayId) {
    const m = s.maneuver || {}, type = m.type, mod = m.modifier || "straight";
    const name = s.name || s.ref || "";
    const withName = (pair) => (name ? `${pair[0]} ${pair[1]} ${name}` : pair[0]);
    if (type === "arrive") return t("dir.s.arrive", bayId);
    if (type === "depart") return withName(t("dir.s.depart"));
    if (/roundabout|rotary/.test(type)) return withName([t("dir.s.round", m.exit || 1), t("dir.s.onto")]);
    if (type === "fork" || type === "merge" || /ramp/.test(type)) return withName(t(mod.includes("left") ? "dir.s.keepLeft" : mod.includes("right") ? "dir.s.keepRight" : "dir.s.straight"));
    const key = { left: "left", right: "right", "slight left": "slightLeft", "slight right": "slightRight", "sharp left": "sharpLeft", "sharp right": "sharpRight", uturn: "uturn" }[mod] || "straight";
    return withName(t("dir.s." + key));
  }
  function stepIcon(s) {
    const m = s.maneuver || {}, mod = m.modifier || "";
    if (m.type === "arrive") return "flag";
    if (/roundabout|rotary/.test(m.type)) return "refresh";
    if (mod === "uturn") return "uturn";
    if (mod.includes("left")) return "left";
    if (mod.includes("right")) return "right";
    return "up";
  }

  function renderRouteBox() {
    const panelBox = $("#routeBoxPanel"), mapBox = $("#routeBoxMap");
    const target = isMobile() ? mapBox : panelBox, other = isMobile() ? panelBox : mapBox;
    other.innerHTML = ""; other.classList.remove("on");
    $(".view-map").classList.toggle("dir-on", D.on);
    if (!D.on) { target.innerHTML = ""; target.classList.remove("on"); return; }
    const bay = BAYS.find((b) => b.id === D.bayId);
    const d = D.data;
    const opt = (k, label) => `<button type="button" class="chip chip-s" data-dir="${k}" aria-pressed="${(k === "pick" ? D.picking : D.from.kind === k && !D.picking)}">${esc(label)}</button>`;
    const steps = d && d.steps.length ? d.steps.filter((s, i) => i === 0 || s.distance > 0 || (s.maneuver || {}).type === "arrive") : [];
    target.classList.add("on");
    target.innerHTML = `<section class="route-box" aria-label="${esc(t("dir.title"))}">
      <div class="rb-ends">
        <div class="rb-end"><span class="ab ab-a">A</span><span><small>${esc(t("dir.from"))}</small><b>${esc(startName())}</b></span>
          <button type="button" class="icon-btn" data-dir="close" aria-label="${esc(t("dir.close"))}">${icon("x")}</button></div>
        <div class="rb-end rb-to"><span class="ab ab-b">B</span><span><small>${esc(t("dir.to"))}</small><b>${bay ? `${bay.id} · ${esc(bay.addr[state.lang])}` : ""}</b></span></div>
      </div>
      <div class="rb-sum" aria-live="polite">${D.loading
        ? `<span class="rb-loading">${esc(t("dir.loading"))}</span>`
        : d ? `<strong>${esc(fmtDur(d.dur))}</strong><span>${esc(fmtDist(d.dist))} · ${esc(d.approx ? t("dir.approx") : t("dir.byCar"))}</span>` : ""}</div>
      ${D.error ? `<div class="notice notice-warn">${icon("alert")}<span>${esc(t("dir.err"))}</span></div>` : ""}
      ${D.picking ? `<div class="notice notice-info">${icon("pin")}<span>${esc(t("dir.pickHint"))}</span></div>` : ""}
      <div class="rb-tools"><div class="rb-opts" role="group" aria-label="${esc(t("dir.from"))}">${opt("demo", t("dir.optDemo"))}${opt("gps", t("dir.optGps"))}${opt("pick", t("dir.optPick"))}</div>
      <div class="rb-actions">
        ${steps.length ? `<button type="button" class="btn btn-secondary btn-s" data-dir="steps" aria-expanded="${D.showSteps}">${icon("route")}${esc(t("dir.steps", steps.length))}<span class="rb-chev ${D.showSteps ? "up" : ""}">${icon("chevron")}</span></button>` : ""}
        ${bay ? `<a class="btn btn-ghost btn-s" target="_blank" rel="noopener" href="https://yandex.kz/maps/?rtext=${D.from.lat.toFixed(6)},${D.from.lng.toFixed(6)}~${bay.lat},${bay.lng}&rtt=auto">${icon("external")}${esc(t("dir.yandex"))}</a>` : ""}
      </div></div>
      ${D.showSteps && steps.length ? `<ol class="rb-steps">${steps.map((s) => `<li>${icon(stepIcon(s))}<span>${esc(stepText(s, D.bayId))}</span><small>${s.distance > 0 ? esc(fmtDist(s.distance)) : ""}</small></li>`).join("")}</ol>` : ""}
    </section>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-dir]");
    if (!b) return;
    const k = b.dataset.dir;
    if (k === "close") { clearRoute(); renderMap(); }
    if (k === "steps") { D.showSteps = !D.showSteps; renderRouteBox(); }
    if (k === "demo") setStart({ lat: DEMO_START.lat, lng: DEMO_START.lng, kind: "demo" });
    if (k === "gps") useMyLocation();
    if (k === "pick") {
      D.picking = !D.picking;
      $(".map-wrap").classList.toggle("picking", D.picking);
      renderRouteBox();
      if (D.picking) { toast(t("dir.pickHint")); if (isMobile()) toggleSheet(false); }
    }
  });
  window.addEventListener("resize", () => { if (D.on) renderRouteBox(); });

  function selectBay(id, fromMap) {
    state.selected = id;
    state.step = "view";
    state.errors = {};
    renderMap();
    const bay = BAYS.find((b) => b.id === id);
    if (map && bay) {
      if (isMobile()) toggleSheet(false);
      if (D.on) routeTo(bay); else focusBay(bay);
    }
    if (!fromMap) { const c = $("#bayCard .icon-btn"); if (c && !isMobile()) c.focus({ preventScroll: true }); }
  }

  function renderMap() {
    initMap();
    syncWhen();
    const rows = BAYS.map((bay) => ({ bay, res: check(bay, state.date, state.start, state.end), walk: walkMin(bay) }));
    const freeCount = rows.filter((r) => r.res.ok).length;
    $("#mapSummary").textContent = t("map.summary", freeCount, BAYS.length, fmt(state.start), fmt(state.end));
    $("#whenChip").innerHTML = `${icon("calendar")}<span>${esc(dateLabel(state.date))} · ${fmt(state.start)}–${fmt(state.end)}</span><span class="when-chip-n">${esc(t("map.freeShort", freeCount))}</span>`;
    rows.sort((a, b) => (b.res.ok - a.res.ok) || (a.walk - b.walk));
    const shown = state.filter === "free" ? rows.filter((r) => r.res.ok) : rows;
    const list = $("#bayList");
    if (!shown.length) {
      list.innerHTML = `<li class="empty"><strong>${esc(t("map.noneTitle"))}</strong>${esc(t("map.noneText"))}<br><button type="button" class="btn btn-secondary" id="showAllBtn">${esc(t("map.showAll"))}</button></li>`;
      $("#showAllBtn").onclick = () => { state.filter = "all"; $$("#chips .chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === "all"))); renderMap(); };
    } else {
      list.innerHTML = shown.map(({ bay, res, walk }) => `
        <li><button type="button" class="bay ${res.ok ? "" : "busy"}" data-bay="${bay.id}" aria-current="${state.selected === bay.id}">
          <span class="bay-no">${bay.id}</span>
          <span>
            <span class="bay-name">${esc(bay.addr[state.lang])}</span>
            <span class="bay-meta">${D.table[bay.id] ? `<span class="drive">${icon("car")}${esc(t("dir.fromA", fmtDur(D.table[bay.id].dur)))}</span>` : ""}<span>${icon("walk")}${esc(t("map.walk", walk))}</span><span>${icon("key")}${esc(t("access." + bay.access))}</span></span>
            ${res.ok ? `<span class="status status-free">${icon("check")}${esc(t("map.freeFor", fmt(state.start), fmt(state.end)))}</span>`
                     : `<span class="status status-busy">${icon("clock")}${esc(t("map.busyFor"))}</span>`}
          </span>
          <span class="bay-price">${money(winFare())}<small>${esc(t("map.forH", t("hours", Math.max(0, hoursOf(state.start, state.end)))))}</small></span>
        </button></li>`).join("");
    }
    rows.forEach(({ bay, res }) => markers[bay.id] && markers[bay.id].setIcon(pinIcon(bay, res.ok, state.selected === bay.id)));
    if (state.selected && markers[state.selected]) markers[state.selected].setZIndexOffset(1000);
    BAYS.forEach((b) => b.id !== state.selected && markers[b.id] && markers[b.id].setZIndexOffset(0));
    renderCard();
    renderRouteBox();
    if (!fitted && map) {
      fitted = true;
      const sel = BAYS.find((b) => b.id === state.selected);
      if (sel) { map.setView([sel.lat, sel.lng], 17, { animate: false }); focusBay(sel, false); } else fitFree(false);
    }
  }
  $("#bayList").addEventListener("click", (e) => {
    const b = e.target.closest("[data-bay]");
    if (b) selectBay(b.dataset.bay, false);
  });

  /* ---------- Bay card ---------- */
  function timelineHTML(bay, res) {
    const span = DAY_END - DAY_START;
    const pct = (m) => ((Math.max(DAY_START, Math.min(DAY_END, m)) - DAY_START) / span) * 100;
    const seg = (s, e, cls, label) => `<span class="tl-seg ${cls}" style="left:${pct(s)}%;width:${pct(e) - pct(s)}%"${label ? ` title="${label}"` : ""}></span>`;
    const sch = res.sch;
    let h = seg(sch.open, sch.close, "tl-avail", `${t("card.kAvail")} ${fmt(sch.open)}–${fmt(sch.close)}`);
    sch.booked.forEach((b) => { h += seg(b.s, b.e, "tl-booked", `${t("card.kBooked")} ${fmt(b.s)}–${fmt(b.e)}`); });
    h += `<span class="tl-seg tl-mine ${res.ok ? "" : "conflict"}" style="left:${pct(state.start)}%;width:${pct(state.end) - pct(state.start)}%"></span>`;
    let ticks = "";
    for (let m = DAY_START; m <= DAY_END; m += 180) ticks += `<span style="left:${pct(m)}%">${fmt(m).slice(0, 2)}</span>`;
    const desc = `${t("card.kAvail")} ${fmt(sch.open)}–${fmt(sch.close)}. ${sch.booked.map((b) => `${t("card.kBooked")} ${fmt(b.s)}–${fmt(b.e)}`).join(". ")}`;
    return `<div class="tl" id="tl" role="img" aria-label="${esc(desc)}">${h}</div><div class="tl-ticks">${ticks}</div>
      <div class="tl-key"><span><i class="k-avail"></i>${esc(t("card.kAvail"))}</span><span><i class="k-booked"></i>${esc(t("card.kBooked"))}</span><span><i class="k-mine"></i>${esc(t("card.kMine"))}</span><span><i class="k-closed"></i>${esc(t("card.kClosed"))}</span></div>`;
  }
  function noticeHTML(res) {
    if (res.ok) return `<div class="notice notice-ok">${icon("check")}<span>${esc(t("card.ok"))}</span></div>`;
    let msg = "";
    if (res.reason === "bad") msg = t("card.bad");
    if (res.reason === "past") msg = t("card.past");
    if (res.reason === "outside") msg = t("card.outside", fmt(res.sch.open), fmt(res.sch.close));
    if (res.reason === "conflict") msg = t("card.conflict", fmt(res.conflict[0]), fmt(res.conflict[1]));
    const sug = res.suggestion ? ` <button type="button" data-suggest="${res.suggestion[0]}-${res.suggestion[1]}">${esc(t("card.try", fmt(res.suggestion[0]), fmt(res.suggestion[1])))}</button>`
      : (res.reason !== "bad" ? ` ${esc(t("card.noFree"))}` : "");
    return `<div class="notice notice-err">${icon("alert")}<span>${esc(msg)}${sug}</span></div>`;
  }
  function timeOptions(from, to, sel) {
    let o = "";
    for (let m = from; m <= to; m += 30) o += `<option value="${m}"${m === sel ? " selected" : ""}>${fmt(m)}</option>`;
    return o;
  }

  function renderCard() {
    const card = $("#bayCard");
    const bay = BAYS.find((b) => b.id === state.selected);
    $(".view-map").classList.toggle("has-card", !!bay);
    if (!bay) { card.hidden = true; card.innerHTML = ""; return; }
    card.hidden = false;
    const res = check(bay, state.date, state.start, state.end);
    const hrs = hoursOf(state.start, state.end);
    const total = fare(Math.max(0, hrs));
    const head = `<div class="card-top"><span class="bay-no">${bay.id}</span><div><h2>${esc(bay.addr[state.lang])}</h2><p>${esc(t("type." + bay.type))} · ${esc(dateLabel(state.date))}</p></div>
      <button type="button" class="icon-btn" data-act="close" aria-label="${esc(t("card.close"))}">${icon("x")}</button></div>`;
    const steps = (n) => `<div class="steps" aria-hidden="true">${[1, 2, 3].map((i) => `<span class="${i <= n ? "on" : ""}"></span>`).join("")}</div>`;
    let body = "";

    if (state.step === "view") {
      body = `
        <ul class="facts">
          <li>${icon("walk")}<span>${esc(t("map.walk", walkMin(bay)))}</span></li>
          <li>${icon("key")}<span>${esc(t("access." + bay.access))}</span></li>
          <li>${icon("user")}<span>${esc(t("card.host"))}: ${esc(bay.host)}</span></li>
          <li>${icon("clock")}<span>${esc(t("card.hostAvail", fmt(res.sch.open), fmt(res.sch.hostBack)))}</span></li>
        </ul>
        <button type="button" class="btn ${D.on && D.bayId === bay.id ? "btn-secondary" : "btn-route"} btn-block route-btn" data-act="route" aria-pressed="${D.on && D.bayId === bay.id}">
          ${icon("route")}<span>${esc(D.on && D.bayId === bay.id ? t("dir.hide") : t("dir.routeHere"))}</span>${D.table[bay.id] ? `<span class="route-btn-t">${esc(t("dir.fromA", fmtDur(D.table[bay.id].dur)))}</span>` : ""}</button>
        <div class="section-label"><span>${esc(state.date === todayStr() ? t("card.day") : t("card.dayOn", dateLabel(state.date)))}</span></div>
        ${timelineHTML(bay, res)}
        <p class="tl-hint">${esc(t("card.tapHint"))}. ${esc(t("card.buffer"))}</p>
        <div class="times">
          <label class="field"><span>${esc(t("map.arrive"))}</span><select data-act="cs">${timeOptions(DAY_START, DAY_END - 30, state.start)}</select></label>
          <label class="field"><span>${esc(t("map.leave"))}</span><select data-act="ce">${timeOptions(DAY_START + 30, DAY_END, state.end)}</select></label>
        </div>
        <div class="card-foot">${noticeHTML(res)}
        <div class="total"><div><small>${esc(fareLine(Math.max(0, hrs)))}</small><strong>${money(total)}</strong></div>
          <button type="button" class="btn btn-primary" data-act="reserve" ${res.ok ? "" : "disabled"}>${esc(t("card.reserve"))} ${bay.id}</button></div></div>`;
    }

    if (state.step === "details") {
      const f = state.form, er = state.errors;
      const fld = (k, type, auto, extra) => `
        <label class="field"><span>${esc(t("book." + k))}</span>
          <input name="${k}" type="${type}" autocomplete="${auto}" value="${esc(f[k])}" placeholder="${esc(t("book." + k + "Ph"))}" ${er[k] ? `aria-invalid="true" aria-describedby="err-${k}"` : ""} ${extra || ""}>
          ${er[k] ? `<span class="err" id="err-${k}">${esc(er[k])}</span>` : ""}</label>`;
      body = `${steps(1)}<h3 class="step-title">${esc(t("book.details"))}</h3>
        <form class="form-grid" data-form="details" novalidate>
          ${fld("plate", "text", "off", 'autocapitalize="characters" spellcheck="false"')}
          ${!er.plate ? `<p class="muted" style="font-size:13px;margin-top:-6px">${esc(t("book.plateHint"))}</p>` : ""}
          ${fld("name", "text", "name")}
          ${fld("phone", "tel", "tel", 'inputmode="tel"')}
          <div class="row-btns"><button type="button" class="btn btn-secondary" data-act="back">${esc(t("book.back"))}</button><button type="submit" class="btn btn-primary">${esc(t("book.next"))}</button></div>
        </form>`;
    }

    if (state.step === "pay") {
      body = `${steps(2)}<h3 class="step-title">${esc(t("book.pay"))}</h3>
        <dl class="summary" style="margin:0">
          <div><dt>${esc(t("book.bay"))}</dt><b>${bay.id}</b></div>
          <div><dt>${esc(t("book.date"))}</dt><b>${esc(dateLabel(state.date))}</b></div>
          <div><dt>${esc(t("book.time"))}</dt><b>${fmt(state.start)}–${fmt(state.end)}</b></div>
          <div><dt>${esc(t("book.car"))}</dt><b>${esc(state.form.plate)}</b></div>
          <div><dt>${esc(t("book.price"))}</dt><b>${esc(fareLine(hrs))}</b></div>
          <div class="sum"><dt>${esc(t("book.total"))}</dt><b>${money(total)}</b></div>
        </dl>
        ${state.errors.pay ? `<div class="notice notice-err">${icon("alert")}<span>${esc(state.errors.pay)}</span></div>` : `<div class="notice notice-info">${icon("info")}<span>${esc(t("book.payNote"))}</span></div>`}
        <div class="row-btns"><button type="button" class="btn btn-secondary" data-act="back">${esc(t("book.back"))}</button>
          <button type="button" class="btn btn-primary ${state.paying ? "loading" : ""}" data-act="pay">${esc(t("book.payBtn", money(total)))}</button></div>`;
    }

    if (state.step === "pass") {
      const b = getBookings().find((x) => x.id === state.lastId);
      body = `${steps(3)}<h3 class="step-title">${esc(t("book.confirmed"))}</h3>${b ? passHTML(b) : ""}
        <div class="row-btns"><a class="btn btn-secondary" href="#/bookings">${esc(t("book.mine"))}</a><button type="button" class="btn btn-primary" data-act="done">${esc(t("book.done"))}</button></div>`;
    }
    card.innerHTML = `<div class="card-in">${head}${body}</div>`;
  }

  $("#bayCard").addEventListener("click", (e) => {
    const el = e.target.closest("[data-act],[data-suggest]");
    if (el && el.dataset.suggest) {
      const [s, en] = el.dataset.suggest.split("-").map(Number);
      state.start = s; state.end = en; renderMap(); return;
    }
    const tl = e.target.closest("#tl");
    if (tl && state.step === "view") {
      const r = tl.getBoundingClientRect();
      const m = DAY_START + Math.round(((e.clientX - r.left) / r.width) * (DAY_END - DAY_START) / 30) * 30;
      const dur = state.end - state.start;
      setTime(m - Math.floor(dur / 60) * 30, m - Math.floor(dur / 60) * 30 + dur);
      renderMap(); return;
    }
    if (!el) return;
    const act = el.dataset.act;
    if (act === "close") { clearRoute(); state.selected = null; state.step = "view"; renderMap(); }
    if (act === "route") {
      const bay = BAYS.find((b) => b.id === state.selected);
      if (D.on && D.bayId === state.selected) { clearRoute(); renderMap(); focusBay(bay); }
      else { routeTo(bay); loadTable(); }
    }
    if (act === "reserve") { state.step = "details"; state.errors = {}; renderCard(); focusFirst(); }
    if (act === "back") { state.step = state.step === "pay" ? "details" : "view"; state.errors = {}; renderCard(); }
    if (act === "pay") pay();
    if (act === "done") { clearRoute(); state.step = "view"; state.selected = null; renderMap(); }
  });
  $("#bayCard").addEventListener("change", (e) => {
    const a = e.target.dataset.act;
    if (a === "cs") { const s = +e.target.value; setTime(s, s + (state.end - state.start)); renderMap(); }
    if (a === "ce") { state.end = +e.target.value; if (state.end <= state.start) state.start = Math.max(DAY_START, state.end - 60); renderMap(); }
  });
  $("#bayCard").addEventListener("input", (e) => {
    if (e.target.name && state.form.hasOwnProperty(e.target.name)) {
      state.form[e.target.name] = e.target.name === "plate" ? e.target.value.toUpperCase() : e.target.value;
      if (e.target.name === "plate") { const p = e.target.selectionStart; e.target.value = state.form.plate; e.target.setSelectionRange(p, p); }
    }
  });
  $("#bayCard").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = state.form, er = {};
    if (!f.plate.trim() || f.plate.trim().length < 4) er.plate = t("book.errPlate");
    if (!f.name.trim()) er.name = t("book.errName");
    state.errors = er;
    if (Object.keys(er).length) { renderCard(); const bad = $(`#bayCard [aria-invalid="true"]`); bad && bad.focus(); return; }
    store.set("pw.driver", { name: f.name, phone: f.phone, plate: f.plate });
    state.step = "pay"; renderCard();
    const p = $('#bayCard [data-act="pay"]'); p && p.focus({ preventScroll: true });
  });
  function focusFirst() { const i = $("#bayCard input"); i && i.focus({ preventScroll: isMobile() }); }

  function pay() {
    if (state.paying) return;
    state.paying = true; state.errors = {}; renderCard();
    setTimeout(() => {
      state.paying = false;
      const bay = BAYS.find((b) => b.id === state.selected);
      const res = check(bay, state.date, state.start, state.end);
      if (!res.ok) { state.errors.pay = t("book.taken"); state.step = "view"; renderMap(); return; }
      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let code = "PW-"; for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
      const b = { id: Date.now().toString(36), code, bayId: bay.id, date: state.date, start: state.start, end: state.end,
        plate: state.form.plate.trim(), name: state.form.name.trim(), phone: state.form.phone.trim(),
        total: fare(hoursOf(state.start, state.end)), status: "confirmed", created: Date.now() };
      const all = getBookings(); all.push(b); saveBookings(all);
      state.lastId = b.id; state.step = "pass";
      renderMap();
    }, 900);
  }

  function passHTML(b) {
    const bay = BAYS.find((x) => x.id === b.bayId);
    const st = b.status === "cancelled" ? "cancelled" : isPast(b) ? "past" : "ok";
    const label = st === "cancelled" ? t("pass.cancelled") : st === "past" ? t("pass.past") : t("pass.ok");
    return `<article class="pass ${st === "ok" ? "" : st}">
      <div class="pass-head"><span>${esc(t("pass.title"))} · ${esc(dateLabel(b.date))}</span><span class="ok">${icon(st === "ok" ? "check" : st === "cancelled" ? "refresh" : "clock")}${esc(label)}</span></div>
      <div class="pass-body">
        <span class="pass-bay">${b.bayId}</span>
        <span class="pass-code"><small>${esc(t("pass.code"))}</small><b>${esc(b.code)}</b></span>
        <span class="pass-addr">${esc(bay ? bay.addr[state.lang] : "")}</span>
        <div class="pass-grid"><span><small>${esc(t("pass.entry"))}</small><b>${fmt(b.start)}</b></span><span><small>${esc(t("pass.leave"))}</small><b>${fmt(b.end)}</b></span><span><small>${esc(t("pass.car"))}</small><b>${esc(b.plate)}</b></span></div>
      </div>
      ${st === "ok" ? `<div class="pass-foot">${icon("bell")}<span>${esc(t("pass.show"))}</span></div>` : ""}
    </article>`;
  }

  /* ========== HOW IT WORKS ========== */
  function renderHow() {
    const el = $('[data-view="how"]');
    const steps = t("how.steps").map((s, i) => `<li><span class="n">${i + 1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></li>`).join("");
    const P = (m) => ((m - 8 * 60) / (9 * 60)) * 100; // axis 08:00–17:00
    const bar = (s, e, cls, txt, short) => `<span class="sched-bar ${cls}" style="left:${P(s)}%;width:${P(e) - P(s)}%"><span class="full">${esc(txt)}</span><span class="short">${esc(short || "")}</span></span>`;
    let axis = ""; [8, 10, 12, 14, 16].forEach((hh) => { axis += `<span style="left:${P(hh * 60)}%">${pad(hh)}:00</span>`; });
    el.innerHTML = `<div class="wrap">
      <header class="page-head"><h1>${esc(t("how.title"))}</h1><p>${esc(t("how.lead"))}</p><a class="btn btn-primary" href="#/map">${icon("pin")}${esc(t("how.cta"))}</a></header>
      <section class="block"><h2>${esc(t("how.stepsT"))}</h2><div class="block-body"><ol class="flow">${steps}</ol></div></section>
      <section class="block"><h2>${esc(t("how.schedT"))}</h2><p class="lead">${esc(t("how.schedL"))}</p>
        <div class="block-body sched">
          <div class="sched-row"><span>${esc(t("how.rowHost"))}</span><div class="sched-track">${bar(9 * 60, 16 * 60, "sched-host", t("how.barHost"), "09:00–16:00")}</div></div>
          <div class="sched-row"><span>${esc(t("how.rowDrv"))}</span><div class="sched-track">${bar(10 * 60, 12 * 60, "sched-drv", t("how.barD1"), "10–12")}${bar(13 * 60, 15.5 * 60, "sched-drv2", t("how.barD2"), "13–15:30")}${bar(15.75 * 60, 16 * 60, "sched-buf", "")}</div></div>
          <div class="sched-axis">${axis}</div>
          <p class="sched-note">${esc(t("how.schedNote"))}</p>
        </div></section>
      <section class="block"><h2>${esc(t("how.accessT"))}</h2><p class="lead">${esc(t("how.accessL"))}</p>
        <div class="block-body rows">
          <div><h3>${esc(t("how.before"))}</h3><p>${esc(t("how.beforeP"))}</p></div>
          <div><h3>${esc(t("how.wrong"))}</h3><p>${esc(t("how.wrongP"))}</p></div>
          <div><h3>${esc(t("how.lateT"))}</h3><ul>${t("how.late").map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          <div><h3>${esc(t("how.priceT"))}</h3><p>${esc(t("how.priceL"))} <a href="#/pricing">${esc(t("how.priceLink"))}</a></p></div>
        </div></section>
      <div class="cta-band"><div><h2>${esc(t("how.ctaT"))}</h2><p>${esc(t("how.ctaP"))}</p></div><a class="btn btn-primary" href="#/map">${esc(t("how.cta"))}${icon("arrow")}</a></div>
      ${footer()}
    </div>`;
  }
  const footer = () => `<footer class="footer"><span>${esc(t("foot.left"))}</span><span>${esc(t("foot.right"))}</span></footer>`;

  /* ========== PRICING ========== */
  function renderPricing() {
    const el = $('[data-view="pricing"]');
    const sel = Math.max(0, hoursOf(state.start, state.end));
    const row = (h) => {
      const f = FARES[h], city = CITY_LOT * h, diff = city - f;
      const cmp = diff < 0 ? t("pr.more", money(-diff)) : t("pr.saves", money(diff), Math.round((diff / city) * 100));
      return `<tr class="${h === sel ? "pr-sel" : ""}"><th scope="row">${esc(t("hours", h))}${h === sel ? `<span class="pr-yours">${esc(t("pr.yours"))}</span>` : ""}</th>
        <td class="n">${money(f)}</td><td class="n">${money(f / h)}</td><td class="n">${money(city)}</td>
        <td class="${diff < 0 ? "pr-more" : "pr-save"}">${esc(cmp)}</td></tr>`;
    };
    const ex = [1.5, 5, 6].map((h) => `<li><span>${esc(t("hours", h))}</span><b>${money(fare(h))}</b></li>`).join("");
    el.innerHTML = `<div class="wrap">
      <header class="page-head"><h1>${esc(t("pr.title"))}</h1><p>${esc(t("pr.lead"))}</p></header>
      <section class="block"><h2>${esc(t("pr.tableT"))}</h2><p class="lead">${esc(t("pr.tableL", money(CITY_LOT)))}</p>
        <div class="block-body"><div class="t-scroll"><table class="t t-wide pr-table">
          <thead><tr><th scope="col">${esc(t("pr.cBooked"))}</th><th class="n" scope="col">${esc(t("pr.cFare"))}</th><th class="n" scope="col">${esc(t("pr.cPer"))}</th><th class="n" scope="col">${esc(t("pr.cCity"))}</th><th scope="col">${esc(t("pr.cCmp"))}</th></tr></thead>
          <tbody>${[1, 2, 3, 4].map(row).join("")}</tbody></table></div>
          <p class="source">${esc(t("pr.src"))}</p></div></section>
      <section class="block"><h2>${esc(t("pr.rulesT"))}</h2>
        <div class="block-body rows">
          ${t("pr.rules", money(PRICE), money(EXTRA_HOUR)).map((r) => `<div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p></div>`).join("")}
          <div><h3>${esc(t("pr.exT"))}</h3><ul class="pr-ex">${ex}</ul></div>
        </div></section>
      <div class="cta-band"><div><h2>${esc(t("pr.ctaT"))}</h2><p>${esc(t("pr.ctaP"))}</p></div><a class="btn btn-primary" href="#/map">${esc(t("how.cta"))}${icon("arrow")}</a></div>
      ${footer()}
    </div>`;
    hydrateIcons(el);
  }

  /* ========== HOSTS ========== */
  const calc = { h: 3, d: 20 };
  function renderHosts() {
    const el = $('[data-view="hosts"]');
    const types = ["courtyard", "underground", "lot"].map((k) => `<option value="${k}">${esc(t("type." + k))}</option>`).join("");
    el.innerHTML = `<div class="wrap">
      <header class="page-head"><h1>${esc(t("hosts.title"))}</h1><p>${esc(t("hosts.lead"))}</p><button type="button" class="btn btn-primary" data-scroll="hostForm">${esc(t("hosts.cta"))}</button></header>
      <section class="block"><h2>${esc(t("hosts.calcT"))}</h2><p class="lead">${esc(t("hosts.calcL"))}</p>
        <div class="block-body calc">
          <div class="calc-in">
            <label class="range"><span class="range-top"><span>${esc(t("hosts.hours"))}</span><b id="vH">${calc.h}</b></span><input type="range" min="1" max="8" step="1" value="${calc.h}" id="rH"></label>
            <label class="range"><span class="range-top"><span>${esc(t("hosts.days"))}</span><b id="vD">${calc.d}</b></span><input type="range" min="4" max="30" step="1" value="${calc.d}" id="rD"></label>
            <p class="muted" style="font-size:13.5px">${esc(t("hosts.example"))}</p>
          </div>
          <div class="calc-out" aria-live="polite"><small>${esc(t("hosts.month"))}</small><div class="big" id="calcOut"></div><p id="calcF"></p></div>
        </div></section>
      <section class="block"><h2>${esc(t("hosts.whyT"))}</h2>
        <div class="block-body rows">${t("hosts.why").map((w) => `<div><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></div>`).join("")}</div></section>
      <section class="block split" style="align-items:start">
        <div><h2 style="font-size:28px">${esc(t("hosts.needT"))}</h2><ul class="block-body" style="padding-left:18px;color:var(--ink-2);display:grid;gap:10px;font-size:16px">${t("hosts.need").map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <form class="form-card" id="hostForm" novalidate>
          <h2 style="font-size:22px">${esc(t("hosts.formT"))}</h2><p class="muted" style="font-size:14px">${esc(t("hosts.formL"))}</p>
          <div class="two"><label class="field"><span>${esc(t("hosts.fName"))}</span><input name="name" autocomplete="name"></label>
          <label class="field"><span>${esc(t("hosts.fPhone"))}</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 700 000 00 00"></label></div>
          <label class="field"><span>${esc(t("hosts.fAddr"))}</span><input name="addr" autocomplete="street-address" placeholder="${esc(t("hosts.fAddrPh"))}"></label>
          <div class="two"><label class="field"><span>${esc(t("hosts.fType"))}</span><select name="type">${types}</select></label>
          <label class="field"><span>${esc(t("hosts.fHours"))}</span><input name="hours" placeholder="${esc(t("hosts.fHoursPh"))}"></label></div>
          <div id="hostMsg"></div>
          <button type="submit" class="btn btn-primary">${esc(t("hosts.submit"))}</button>
        </form>
      </section>
      ${footer()}
    </div>`;
    hydrateIcons(el);
    const upd = () => {
      $("#vH").textContent = calc.h; $("#vD").textContent = calc.d;
      $("#calcOut").textContent = money(fare(calc.h) * HOST_SHARE * calc.d);
      $("#calcF").textContent = t("hosts.formula", t("hours", calc.h), calc.d, money(fare(calc.h)), money(fare(calc.h) * HOST_SHARE));
    };
    $("#rH").oninput = (e) => { calc.h = +e.target.value; upd(); };
    $("#rD").oninput = (e) => { calc.d = +e.target.value; upd(); };
    upd();
    $("#hostForm").onsubmit = (e) => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(e.target));
      const missing = ["name", "phone", "addr"].filter((k) => !String(fd[k] || "").trim());
      $$("#hostForm input").forEach((i) => i.setAttribute("aria-invalid", String(missing.includes(i.name))));
      if (missing.length) { $("#hostMsg").innerHTML = `<div class="notice notice-err" style="margin:0">${icon("alert")}<span>${esc(t("hosts.err"))}</span></div>`; $(`#hostForm [name="${missing[0]}"]`).focus(); return; }
      const all = store.get("pw.hostRequests", []); all.push({ ...fd, at: Date.now() }); store.set("pw.hostRequests", all);
      e.target.reset();
      $("#hostMsg").innerHTML = `<div class="notice notice-ok" style="margin:0">${icon("check")}<span>${esc(t("hosts.sent"))}</span></div>`;
    };
  }

  /* ========== BUSINESS ========== */
  const SERIES = ["#257de0", "#f47230", "#00b894", "#f2a600"]; // validated categorical order (dataviz reference palette)
  function renderBusiness() {
    const el = $('[data-view="business"]');
    const b = B();
    const ids = ["overview", "problem", "who", "why", "gtm", "unit", "forecast", "funding", "pilot", "team"];
    const toc = b.toc.map((x, i) => `<button type="button" data-scroll="s-${ids[i]}">${esc(x)}</button>`).join("");
    const table = (cols, rows, hlLast, numCols, wide) => `<div class="t-scroll"><table class="t${wide ? " t-wide" : ""}"><thead><tr>${cols.map((c, i) => `<th class="${numCols.includes(i) ? "n" : ""}" scope="col">${esc(c)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((r, ri) => `<tr class="${hlLast && ri === rows.length - 1 ? "hl" : ""}">${r.map((c, i) => `<td class="${numCols.includes(i) ? "n" : ""}${String(c).startsWith("−") && !(hlLast && ri === rows.length - 1) ? " neg" : ""}">${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

    const u = b.unit;
    const parts = [480, 18, 12, 90];
    const stack = parts.map((v, i) => `<div data-tip="${esc(u.seg[i])}|${v} ₸ · ${((v / 600) * 100).toFixed(1).replace(".", state.lang === "ru" ? "," : ".")}%" style="flex:${v};background:${SERIES[i]}">${v >= 90 ? `<span style="${i === 3 ? "color:#0b0b0b" : ""}">${v}</span>` : ""}</div>`).join("");
    const legend = parts.map((v, i) => `<span><i style="background:${SERIES[i]}"></i>${esc(u.seg[i])} <b>${v}</b></span>`).join("");
    const f = b.fc;
    const spaces = [80, 250, 600];
    const hbars = spaces.map((v, i) => `<span class="hbar-label">${esc(b.yr[i])}</span><div class="hbar-track" data-tip="${esc(b.yr[i])}|${v} ${esc(b.spaces)}"><div class="hbar-fill" style="width:${(v / 600) * 85}%"></div><span class="hbar-val">${v}</span></div>`).join("");

    el.innerHTML = `<div class="wrap">
      <header class="page-head"><h1>${esc(t("biz.title"))}</h1><p>${esc(t("biz.lead"))}</p>
        <div class="facts-row"><span class="pill pill-warn">${icon("info")}${esc(t("biz.status"))}</span></div></header>
      <div class="biz">
        <nav class="toc" aria-label="${esc(t("nav.business"))}">${toc}</nav>
        <div class="doc">
          <section id="s-overview">
            <p class="hero-quote">${b.overview.q.map((x) => `<span>${esc(x)}</span>`).join("")}</p>
            <p class="txt">${esc(b.overview.p)}</p>
            <div class="facts-row">${b.overview.pills.map((p, i) => `<span class="pill">${icon(["pin", "clock", "wallet"][i])}${esc(p)}</span>`).join("")}</div>
          </section>
          <section id="s-problem"><h2>${esc(b.problem.h)}</h2><p class="lead">${esc(b.problem.l)}</p>
            <div class="body split"><div class="tile"><h3>${icon("car")}${esc(b.problem.a[0])}</h3><p>${esc(b.problem.a[1])}</p></div><div class="tile"><h3>${icon("building")}${esc(b.problem.b[0])}</h3><p>${esc(b.problem.b[1])}</p></div></div>
            <p class="txt" style="font-size:19px;color:var(--ink);font-weight:600;margin-top:24px">${esc(b.problem.s)}</p></section>
          <section id="s-who"><h2>${esc(b.who.h)}</h2><p class="lead">${esc(b.who.l)}</p>
            <div class="body cards4">${b.who.items.map((w) => `<div class="card ${w[2] ? "focus" : ""}"><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></div>`).join("")}</div>
            <p class="txt"><strong style="color:var(--ink)">${esc(b.who.supply)}</strong></p></section>
          <section id="s-why"><h2>${esc(b.why.h)}</h2><p class="lead">${esc(b.why.l)}</p>
            <div class="body">${table(b.why.cols, b.why.rows, true, [1, 2], true)}</div>
            <p class="txt" style="color:var(--blue);font-weight:600">${esc(b.why.note)}</p><p class="source">${esc(b.why.src)}</p></section>
          <section id="s-gtm"><h2>${esc(b.gtm.h)}</h2><p class="lead">${esc(b.gtm.l)}</p>
            <div class="body cards3">${b.gtm.w.map((w) => `<div class="card"><span class="tag">${esc(w[0])}</span><p style="margin:0;color:var(--ink)">${esc(w[1])}</p></div>`).join("")}</div>
            <div class="eq"><b>${esc(b.gtm.eq[0])}</b><span class="op">÷</span><b>${esc(b.gtm.eq[1])}</b><span class="op">=</span><b class="res">${esc(b.gtm.eq[2])}</b></div>
            <p class="txt">${esc(b.gtm.eqNote)}</p>
            <div class="body cards3">${b.gtm.partners.map((w) => `<div class="card"><h3>${esc(w[0])}</h3><p>${esc(w[1])}</p></div>`).join("")}</div>
            <p class="txt">${esc(b.gtm.partnersNote)}</p></section>
          <section id="s-unit"><h2>${esc(u.h)}</h2><p class="lead">${esc(u.l)}</p>
            <div class="body chart"><p class="chart-title">${esc(u.chartT)}</p><p class="chart-sub">${esc(u.chartS)}</p>
              <div class="stack" role="img" aria-label="${esc(parts.map((v, i) => `${u.seg[i]} ${v}`).join(", "))}">${stack}</div><div class="legend">${legend}</div></div>
            <div class="body split" style="align-items:start">
              <div>${table([u.chartS, "₸"], u.rows.map((r) => [r[0], String(r[1])]), true, [1])}<p class="source">${esc(u.note)}</p></div>
              <div class="tile" style="background:var(--blue-50);border-color:transparent"><h3>${esc(u.hostT)}</h3><div class="big-num" style="margin-top:10px">${money(14400)}</div><p>${esc(u.hostP)}</p></div>
            </div></section>
          <section id="s-forecast"><h2>${esc(f.h)}</h2><p class="lead">${esc(f.l)}</p>
            <div class="body chart"><p class="chart-title">${esc(f.chartT)}</p><p class="chart-sub">${esc(f.chartS)}</p><div class="hbar">${hbars}</div></div>
            <div class="body">${table(f.cols, f.rows, true, [1, 2, 3], true)}</div>
            <p class="chart-title" style="margin-top:28px">${esc(f.scenT)}</p>
            <div class="body scen" style="margin-top:12px">${f.scen.map((s, i) => `<div class="${i === 1 ? "base" : i === 0 ? "neg" : ""}"><small>${esc(s[0])}</small><b>${esc(s[1])}</b></div>`).join("")}</div>
            <p class="source">${esc(f.scenNote)}</p><p class="txt">${esc(f.growth)}</p></section>
          <section id="s-funding"><h2>${esc(b.fund.h)}</h2><p class="lead">${esc(b.fund.l)}</p>
            <div class="body fund">
              <div class="tile"><small class="muted">${esc(b.fund.askT)}</small><div class="big-num">${esc(b.fund.ask)}</div>
                <div class="fund-list">${b.fund.uses.map((x) => `<div><span>${esc(x[0])}</span><b>${esc(x[1])}</b></div>`).join("")}</div></div>
              <div class="tile"><small class="muted">${esc(b.fund.beT)}</small><div class="big-num">${esc(b.fund.be)}</div><p>${esc(b.fund.beP)}</p><p>${esc(b.fund.beP2)}</p></div>
            </div>
            <div class="notice notice-info" style="margin-top:20px;font-size:15px">${icon("arrow")}<strong>${esc(b.fund.next)}</strong></div></section>
          <section id="s-pilot"><h2>${esc(b.pilot.h)}</h2><p class="lead">${esc(b.pilot.l)}</p>
            <div class="body kpis">${b.pilot.k.map((k) => `<div class="kpi"><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join("")}</div></section>
          <section id="s-team"><h2>${esc(b.team.h)}</h2><p class="lead">${esc(b.team.l)}</p>
            <div class="body team">${b.team.p.map((p) => `<div class="person"><span class="avatar" aria-hidden="true">${esc(p[0][0])}</span><span><b>${esc(p[0])}</b><span>${esc(p[1])}</span></span></div>`).join("")}</div></section>
        </div>
      </div>
      ${footer()}
    </div>`;
    spy(el);
  }
  let spyObs = null;
  function spy(el) {
    if (spyObs) spyObs.disconnect();
    if (!("IntersectionObserver" in window)) return;
    spyObs = new IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (en.isIntersecting) $$(".toc button", el).forEach((b) => b.setAttribute("aria-current", String(b.dataset.scroll === en.target.id)));
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    $$(".doc section", el).forEach((s) => spyObs.observe(s));
  }

  /* ========== MY BOOKINGS ========== */
  function renderBookings() {
    const el = $('[data-view="bookings"]');
    const all = getBookings().slice().sort((a, b) => (a.date + pad(a.start)).localeCompare(b.date + pad(b.start)));
    const up = all.filter((b) => b.status === "confirmed" && !isPast(b));
    const past = all.filter((b) => !(b.status === "confirmed" && !isPast(b))).reverse();
    const item = (b, live) => `<div>${passHTML(b)}${live ? `<div class="bk-actions">
        <button type="button" class="btn btn-secondary" data-bk="extend" data-id="${b.id}">${icon("clock")}${esc(t("bk.extend"))}</button>
        <button type="button" class="btn btn-secondary" data-bk="map" data-id="${b.id}">${icon("pin")}${esc(t("bk.onMap"))}</button>
        <button type="button" class="btn btn-danger" data-bk="cancel" data-id="${b.id}">${esc(t("bk.cancel"))}</button></div>` : ""}</div>`;
    el.innerHTML = `<div class="wrap">
      <header class="page-head"><h1>${esc(t("bk.title"))}</h1><p>${esc(t("bk.lead"))}</p></header>
      ${!all.length ? `<div class="empty-page"><h2>${esc(t("bk.emptyT"))}</h2><p>${esc(t("bk.emptyP"))}</p><a class="btn btn-primary" href="#/map">${icon("pin")}${esc(t("bk.find"))}</a></div>` : ""}
      ${up.length ? `<section class="bk-group"><h2>${esc(t("bk.upcoming"))}</h2><div class="bk-list">${up.map((b) => item(b, true)).join("")}</div></section>` : ""}
      ${past.length ? `<section class="bk-group"><h2>${esc(t("bk.past"))}</h2><div class="bk-list">${past.map((b) => item(b, false)).join("")}</div></section>` : ""}
      ${footer()}
    </div>`;
  }
  $('[data-view="bookings"]').addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bk]");
    if (!btn) return;
    const all = getBookings();
    const b = all.find((x) => x.id === btn.dataset.id);
    if (!b) return;
    if (btn.dataset.bk === "cancel") {
      if (!window.confirm(t("bk.confirmCancel"))) return;
      b.status = "cancelled"; saveBookings(all); renderBookings(); toast(t("bk.cancelled"));
    }
    if (btn.dataset.bk === "extend") {
      const bay = BAYS.find((x) => x.id === b.bayId);
      const sch = scheduleFor(bay, b.date, b.id);
      const ne = b.end + 30;
      const next = sch.booked.find((x) => x.s < ne && x.e > b.end);
      if (next) { toast(t("bk.cantExtend", t("bk.rNext", fmt(next.s)))); return; }
      if (ne > sch.close) { toast(t("bk.cantExtend", t("bk.rHost", fmt(sch.hostBack)))); return; }
      b.end = ne; b.total = fare(hoursOf(b.start, b.end)); saveBookings(all); renderBookings(); toast(t("bk.extended", fmt(ne)));
    }
    if (btn.dataset.bk === "map") {
      state.date = b.date; state.start = b.start; state.end = b.end; state.selected = b.bayId; state.step = "view";
      location.hash = "#/map";
      setTimeout(() => { const bay = BAYS.find((x) => x.id === b.bayId); map && map.setView([bay.lat, bay.lng], 17); }, 50);
    }
  });

  /* ---------- Global: scroll buttons, tooltips, language ---------- */
  document.addEventListener("click", (e) => {
    const s = e.target.closest("[data-scroll]");
    if (s) { const tgt = document.getElementById(s.dataset.scroll); tgt && tgt.scrollIntoView({ behavior: "smooth", block: "start" }); }
    const l = e.target.closest("[data-lang]");
    if (l && l.dataset.lang !== state.lang) {
      state.lang = l.dataset.lang; store.set("pw.lang", state.lang);
      applyStatic(); renderRoute();
      const titles = { map: t("nav.map"), how: t("nav.how"), pricing: t("nav.pricing"), hosts: t("nav.hosts"), business: t("nav.business"), bookings: t("nav.bookings") };
      document.title = `${titles[state.route]} · ParkWindow`;
    }
    if (!e.target.closest("#nav") && !e.target.closest("#menuBtn")) closeMenu();
  });
  const tip = $("#tip");
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest && e.target.closest("[data-tip]");
    if (!el) { tip.hidden = true; return; }
    const [a, b] = el.dataset.tip.split("|");
    tip.innerHTML = `<b>${esc(a)}</b>${esc(b || "")}`;
    tip.hidden = false;
    const w = tip.offsetWidth;
    tip.style.left = Math.min(window.innerWidth - w - 8, e.clientX + 12) + "px";
    tip.style.top = (e.clientY - tip.offsetHeight - 12) + "px";
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      if (state.route === "map" && state.dir.picking) { state.dir.picking = false; $(".map-wrap").classList.remove("picking"); renderMap(); return; }
      if (state.route === "map" && state.selected && state.step !== "pass" && !state.paying) { clearRoute(); state.selected = null; state.step = "view"; renderMap(); }
    }
  });

  /* ---------- Boot ---------- */
  const saved = store.get("pw.driver", null);
  if (saved) state.form = { name: saved.name || "", phone: saved.phone || "", plate: saved.plate || "" };
  hydrateIcons();
  fillTimeSelects();
  applyStatic();
  updateCount();
  window.addEventListener("hashchange", () => route(false));
  route(true);
  window.addEventListener("resize", () => { if (state.route === "map" && map) map.invalidateSize(); });
})();
