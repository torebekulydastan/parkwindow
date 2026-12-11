/* ParkWindow — sample (synthetic) pilot inventory near Nurly Tau, Almaty.
   Bays, hosts and addresses are demo data, not real listings. */
window.PW_DATA = (function () {
  const NURLY_TAU = [43.23194, 76.95333];
  const PRICE = 300;          // KZT, first hour (pricing plan)
  // Pricing plan: fare for whole booked hours. Longer stays cost less per hour.
  const FARES = { 1: 300, 2: 380, 3: 540, 4: 680 };
  const EXTRA_HOUR = 170;     // each hour past 4, at the 4-hour rate
  const CITY_LOT = 200;       // city lot 4801, KZT per hour, for comparison
  // Fare for any length in hours: 1-hour minimum, half hours priced halfway between whole hours.
  function fare(hours) {
    if (!(hours > 0)) return 0;
    const at = (n) => (n <= 1 ? FARES[1] : n <= 4 ? FARES[n] : FARES[4] + (n - 4) * EXTRA_HOUR);
    const lo = Math.floor(hours), hi = Math.ceil(hours);
    return Math.round(lo === hi ? at(lo) : at(lo) + (at(hi) - at(lo)) * (hours - lo));
  }
  const HOST_SHARE = 0.8;     // host receives 80%
  const BUFFER = 15;          // minutes kept free before the host returns

  const h = (hh, mm = 0) => hh * 60 + mm;

  // avail: [weekday window, weekend window] when the host is away (minutes from midnight)
  const BAYS = [
    { id: "B-12", lat: 43.23452, lng: 76.95118, type: "courtyard", access: "list", host: "Aigerim",
      addr: { en: "Samal-2, courtyard of building 58", ru: "Самал-2, двор дома 58" }, avail: [[h(9), h(16)], [h(11), h(19)]] },
    { id: "A-04", lat: 43.23371, lng: 76.95702, type: "courtyard", access: "code", host: "Daulet",
      addr: { en: "Samal-2, courtyard of building 33", ru: "Самал-2, двор дома 33" }, avail: [[h(8), h(18, 30)], [h(10), h(16)]] },
    { id: "C-21", lat: 43.22986, lng: 76.94884, type: "underground", access: "barrier", host: "Saule",
      addr: { en: "Residential complex, underground level −1", ru: "ЖК, подземный паркинг, уровень −1" }, avail: [[h(7), h(20)], [h(9), h(21)]] },
    { id: "B-03", lat: 43.23598, lng: 76.95476, type: "courtyard", access: "list", host: "Erlan",
      addr: { en: "Samal-2, courtyard of building 71", ru: "Самал-2, двор дома 71" }, avail: [[h(10), h(17)], [h(12), h(18)]] },
    { id: "D-07", lat: 43.22874, lng: 76.95748, type: "lot", access: "code", host: "Madina",
      addr: { en: "Gated lot behind the business block", ru: "Закрытая стоянка за бизнес-блоком" }, avail: [[h(8, 30), h(19)], [h(8, 30), h(14)]] },
    { id: "A-09", lat: 43.23296, lng: 76.94719, type: "courtyard", access: "list", host: "Timur",
      addr: { en: "Samal-1, courtyard of building 12", ru: "Самал-1, двор дома 12" }, avail: [[h(9), h(14)], [h(9), h(13)]], busy: true },
    { id: "E-02", lat: 43.23735, lng: 76.95052, type: "underground", access: "barrier", host: "Zhanna",
      addr: { en: "Residential tower, underground level −2", ru: "Жилая башня, подземный паркинг, уровень −2" }, avail: [[h(6, 30), h(22)], [h(8), h(22)]] },
    { id: "C-15", lat: 43.22792, lng: 76.95291, type: "courtyard", access: "code", host: "Askar",
      addr: { en: "Courtyard south of Al-Farabi Avenue", ru: "Двор южнее проспекта Аль-Фараби" }, avail: [[h(12), h(20)], [h(10), h(20)]] }
  ];

  function hashStr(s) {
    let x = 2166136261;
    for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
    return x >>> 0;
  }
  function rng(seed) {
    let a = seed;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Sample bookings by other drivers, deterministic per bay and date. */
  function sampleBookings(bay, date, window) {
    const r = rng(hashStr(bay.id + "|" + date));
    const [s, e] = window;
    const end = e - BUFFER;
    const out = [];
    if (bay.busy) {                                   // a popular bay: booked back to back
      let cursor = s;
      while (cursor < end - 60) {
        const be = Math.min(cursor + (2 + Math.floor(r() * 3)) * 30, end);
        out.push([cursor, be]);
        cursor = be;
      }
      return out;
    }
    const target = 1 + Math.floor(r() * 2);           // 1–2 other drivers
    const slots = Math.max(1, Math.floor((end - 60 - s) / 30));
    for (let tries = 0; out.length < target && tries < 8; tries++) {
      const bs = s + Math.floor(r() * slots) * 30;
      const be = Math.min(bs + (2 + Math.floor(r() * 3)) * 30, end);   // 1–2 h
      if (be - bs < 60) continue;
      if (out.some(([a, b]) => bs < b + 30 && be > a - 30)) continue;
      out.push([bs, be]);
    }
    return out.sort((a, b) => a[0] - b[0]);
  }

  // Default point A for directions: a far, well-known place so the demo always shows a real drive.
  const DEMO_START = { lat: 43.2700, lng: 76.9440 };

  return { NURLY_TAU, PRICE, FARES, EXTRA_HOUR, CITY_LOT, fare, HOST_SHARE, BUFFER, BAYS, sampleBookings, DEMO_START };
})();
