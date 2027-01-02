(function () {
  "use strict";
  var L = window.Lunar;
  var H = window.Holidays;
  var S = window.School;
  var V = window.VanKhan;
  var HB = window.HerbDay;
  var HI18 = (HB && HB.I18) || {};

  var MONTHS_EN = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var MONTHS_VI = ["", "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
  var WK_EN = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  var WK_VI = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
  var DOW_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var DOW_VI = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  var DOW_SHORT_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var DOW_SHORT_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  function isVi() { return state.lang === "vi"; }
  function tr(en, vi) { return state.lang === "vi" ? vi : en; }
  function monthName(m) { return (isVi() ? MONTHS_VI : MONTHS_EN)[m] || ""; }
  var MONTHS_SHORT_EN = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function monthShort(m) { return isVi() ? ("Th" + m) : MONTHS_SHORT_EN[m]; }
  /* The year page shows 4 months at a time on a phone (2x2) and 6 on a
     tablet / wide screen (3x2), so the day numbers stay readable. */
  function yearPerPage() {
    if (document.documentElement.classList.contains("deskframe")) return 4;
    return (window.innerWidth >= 1100 && window.innerHeight >= 800) ? 6 : 4;
  }
  function yearPageLabel(startM, n) { return monthShort(startM) + " – " + monthShort(startM + n - 1); }
  function wkShort() { return isVi() ? WK_VI : WK_EN; }
  function dowName(i) { return (isVi() ? DOW_VI : DOW_EN)[i]; }
  function dowShort(i) { return (isVi() ? DOW_SHORT_VI : DOW_SHORT_EN)[i]; }
  function lunarMonthLabel(m, leap) {
    return isVi() ? L.monthLabel(m, leap) : "Lunar month " + m + (leap ? " (leap)" : "");
  }
  function lunarMonthName(m) {
    var names = ["", "Giêng", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Một", "Chạp"];
    return names[m] || String(m);
  }
  function canChiEn(can, chi) {
    return (HI18.can && HI18.can[HB.CAN[can]] || HB.CAN[can]) + " " + (HI18.chi && HI18.chi[HB.CHI[chi]] || HB.CHI[chi]);
  }
  function tietEn(name) { return (HI18.tiets && HI18.tiets[name]) || name; }
  function dirEn(name) { return (HI18.dirs && HI18.dirs[name]) || name; }
  function lunarDayEn(n) { return "Day " + n; }
  function mod10(n) { return ((n % 10) + 10) % 10; }
  function mod12(n) { return ((n % 12) + 12) % 12; }
  var PRAYER_EN = {
    "ong-tao": ["Offering to the Kitchen God", "23rd of the 12th lunar month"],
    "tat-nien": ["Year-end Offering", "29th or 30th of the last lunar month"],
    "giao-thua-ngoai": ["New Year's Eve Offering — Outdoors", "Eve of Lunar New Year"],
    "giao-thua-trong": ["New Year's Eve Offering — Indoors", "Eve of Lunar New Year"],
    "mung-1": ["First Day of Tết Offering", "1st day of the first lunar month"],
    "mung-2": ["Second Day of Tết Offering", "2nd day of the first lunar month"],
    "mung-3": ["Third Day of Tết Offering", "3rd day of the first lunar month"],
    "hoa-vang": ["Paper Offering Ritual", "3rd or 4th day of Tết"],
    "ram-gieng": ["Full Moon of the First Month Offering", "15th of the first lunar month"],
    "khai-truong": ["New Year Opening Offering", "Beginning of the new year"],
    "tho-cong": ["Earth God Offering", "1st or 15th of the lunar month"],
    "mung-1-thang": ["Monthly First-Day Offering", "1st of the lunar month"],
    "ram-thang": ["Monthly Full-Moon Offering", "Full-moon day"],
    "vu-lan": ["Vu Lan (Ghost Festival) Offering", "15th of the seventh lunar month"],
    "trung-thu": ["Mid-Autumn Festival Offering", "15th of the eighth lunar month"],
    "doan-ngo": ["Double Fifth Festival Offering", "5th of the fifth lunar month"],
    "gio-to": ["Hung Kings' Commemoration Offering", "10th of the third lunar month"],
    "phat-dan": ["Buddha's Birthday Offering", "15th of the fourth lunar month"],
    "sao-giai-han": ["New Year Star Ceremony", "Beginning of the year"],
    "cau-an": ["Prayer for the Family's Peace", "Whenever the family needs calm"]
  };
  function prayerTitle(it) { return (!isVi() && PRAYER_EN[it.id]) ? PRAYER_EN[it.id][0] : it.title; }
  function prayerWhen(it) { return (!isVi() && PRAYER_EN[it.id]) ? PRAYER_EN[it.id][1] : it.when; }
  var TABS = [
    ["cal", "cal", "cal"],
    ["convert", "convert", "swap"],
    ["prayer", "prayer", "book"],
    ["events", "events", "event"],
    ["settings", "settings", "gear"]
  ];
  var ICONS = {
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3.5v3M16 3.5v3M4 10h16"/>',
    swap: '<path d="M7 8h11M15 5l3 3-3 3M17 16H6M9 13l-3 3 3 3"/>',
    scroll: '<path d="M7 4.5h8.5A2.5 2.5 0 0 1 18 7v12.5l-3-1.4-3 1.4-3-1.4L6 19.5V7A2.5 2.5 0 0 1 8.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    book: '<path d="M7 4.5h10v15l-5-3-5 3z"/>',
    event: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3.5v3M16 3.5v3M4 10h16"/><circle cx="16" cy="16" r="1.7" fill="currentColor" stroke="none"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.4 6.3"/><path d="M20 4v7h-7"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="m14.5 5.5 4 4"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    trash: '<path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/>',
    upload: '<path d="M12 16V4M8 8l4-4 4 4"/><path d="M4 16v4h16v-4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/>',
    left: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    right: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
    today: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3.5v3M16 3.5v3M4 10h16"/><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none"/>',
    close: '<path d="M7 7l10 10M17 7 7 17"/>',
    student: '<path d="M3 10 12 6l9 4-9 4-9-4z"/><path d="M7 12.2V16c0 .5 2.2 2.2 5 2.2s5-1.7 5-2.2v-3.8"/>',
    pdf: '<path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5A1 1 0 0 1 7 3.5z"/><path d="M14 3.5V8h4"/>',
    doc: '<path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5A1 1 0 0 1 7 3.5z"/><path d="M9 12.5h6M9 16h6"/>',
    image: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.3"/><path d="m5.5 16 3.8-3 2.4 1.8 2.2-1.6L18.5 16"/>',
    print: '<path d="M7 8V4.5h10V8"/><path d="M6 14h12v5.5H6z"/><path d="M6 10.5h12a1 1 0 0 1 1 1V15H5v-3.5a1 1 0 0 1 1-1z"/>',
    lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 3 4 6 4 9s-1.4 6-4 9c-2.6-3-4-6-4-9s1.4-6 4-9z"/>',
    cake: '<path d="M4.6 20.4h14.8"/><path d="M6.6 20.4v-5a2.9 2.9 0 0 1 2.9-2.9h5a2.9 2.9 0 0 1 2.9 2.9v5"/><path d="M6.6 16.2c1 0 1.2 1 2.2 1s1.2-1 2.2-1 1.2 1 2.2 1 1.2-1 2.2-1 1.2 1 2.2 1"/><path d="M12 12.5V9.3"/><path d="M12 9.3c.9-.8.9-1.7 0-2.4-.9.7-.9 1.6 0 2.4z"/>',
    incense: '<path d="M4.8 19.9h14.4"/><path d="M6.5 19.9c0-2.9 2.4-4.9 5.5-4.9s5.5 2 5.5 4.9"/><path d="M12 15V10"/><path d="M12 10c1.5-.9 1.5-2.1 0-3"/><path d="M14.4 10.7c1.1-.7 1.1-1.7 0-2.4"/>',
    plane: '<path d="M20.6 3.4 3.4 10.2l6.6 2.4 2.4 6.6 8.2-15.8z"/><path d="M10 12.6 20.6 3.4"/>',
    rings: '<circle cx="9.2" cy="14.7" r="4.1"/><circle cx="14.8" cy="14.7" r="4.1"/><path d="M9.7 9.5 12 6.3l2.3 3.2"/>',
    party: '<path d="M12 3.6c2.5 0 4.4 2.1 4.4 4.9 0 2.9-2 6.4-4.4 6.4s-4.4-3.5-4.4-6.4c0-2.8 1.9-4.9 4.4-4.9z"/><path d="M12 15v1.7"/><path d="M10.3 17.4 12 20.8l1.7-3.4"/>',
    install: '<path d="M12 3.5v10.5M8.4 10.4 12 14l3.6-3.6"/><path d="M4.5 15v3.6A1.4 1.4 0 0 0 5.9 20h12.2a1.4 1.4 0 0 0 1.4-1.4V15"/>',
    shareios: '<rect x="7" y="9.5" width="10" height="10.5" rx="2"/><path d="M12 3.2v7.2M9.4 5.6 12 3l2.6 2.6"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1.1" fill="currentColor" stroke="none"/>',
    sync: '<path d="M20 11a8 8 0 0 0-13.7-5.6L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 13.7 5.6L20 16"/><path d="M20 20v-4h-4"/>',
    share: '<circle cx="18" cy="6" r="2.4"/><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
    download: '<path d="M12 4v11"/><path d="m8 11.4 4 4 4-4"/><path d="M4.5 19.5h15"/>',
    file: '<path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5A1 1 0 0 1 7 3.5z"/><path d="M14 3.5V8h4"/><path d="M9 13h6M9 16.5h4"/>',
    archive: '<path d="M3.5 8.5h17v10.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M2.5 8.5 4.6 4.5h14.8l2.1 4"/><path d="M9.5 12.6h5"/>',
    /* Vietnamese ceremonies: betel & areca, an altar, a two-tier cake, the
       first-birthday tray, a white chrysanthemum, plus plain shapes for the
       kinds a family adds itself */
    wedding: '<path d="M12 20.6s-6.4-4-6.4-8.3A3.7 3.7 0 0 1 12 9.5a3.7 3.7 0 0 1 6.4 2.8c0 4.3-6.4 8.3-6.4 8.3z"/><circle cx="12" cy="13.6" r="2.1"/><path d="M10.4 6.4c.4-1.3 1-2 1.6-2s1.2.7 1.6 2"/>',
    altar: '<path d="M4 20h16"/><path d="M6.5 20v-5h11v5"/><path d="M12 15v-3.2"/><path d="M12 11.8c.9-.8.9-1.7 0-2.5-.9.8-.9 1.7 0 2.5z"/><path d="M8.6 15v-3.6"/><path d="M8.6 11.4c.8-.7.8-1.5 0-2.2-.8.7-.8 1.5 0 2.2z"/><path d="M15.4 15v-3.6"/><path d="M15.4 11.4c.8-.7.8-1.5 0-2.2-.8.7-.8 1.5 0 2.2z"/>',
    cakeParty: '<path d="M4.4 20.6h15.2"/><path d="M6 20.6v-5.4h12v5.4"/><path d="M8 15.2v-3.4h8v3.4"/><path d="M12 11.8V9.4"/><path d="M12 9.4c.85-.75.85-1.6 0-2.35-.85.75-.85 1.6 0 2.35z"/><path d="M9.3 9.2V7.6M14.7 9.2V7.6"/>',
    tray: '<ellipse cx="12" cy="17.3" rx="7.8" ry="2.7"/><path d="m12 5.6 1.1 2.25 2.5.36-1.8 1.75.43 2.47L12 11.25l-2.23 1.18.43-2.47-1.8-1.75 2.5-.36z"/>',
    flower: '<circle cx="12" cy="10.2" r="2.1"/><path d="M12 8.1V5.6M12 12.3v2.2M9.9 10.2H7.4M14.1 10.2h2.5M10.5 8.7 8.7 6.9M13.5 8.7l1.8-1.8M10.5 11.7l-1.8 1.8M13.5 11.7l1.8 1.8"/><path d="M12 14.5v6"/><path d="M12 17.8c1.9 0 3.1-1 3.5-2.5"/>',
    heart: '<path d="M12 20s-7-4.3-7-9a3.9 3.9 0 0 1 7-2.5A3.9 3.9 0 0 1 19 11c0 4.7-7 9-7 9z"/>',
    star: '<path d="m12 4 2.5 5.1 5.6.8-4 3.9 1 5.6-5.1-2.7L6.9 19.4l1-5.6-4-3.9 5.6-.8z"/>',
    gift: '<path d="M4.5 9.5h15V20h-15z"/><path d="M3.5 9.5h17M12 9.5V20"/><path d="M12 9.5C10.5 6.5 8.2 5.6 7.2 6.8c-1 1.2.4 2.7 4.8 2.7zM12 9.5c1.5-3 3.8-3.9 4.8-2.7 1 1.2-.4 2.7-4.8 2.7z"/>',
    house: '<path d="m4 10.5 8-6.5 8 6.5"/><path d="M6.5 9.2V20h11V9.2"/><path d="M10.5 20v-5.5h3V20"/>',
    briefcase: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5.2h6v2.3"/><path d="M3.5 12.5h17"/>',
    medical: '<path d="M12 5.5v13M5.5 12h13"/>',
    music: '<path d="M9 18V6.2l9-2v11.6"/><circle cx="6.6" cy="18" r="2.4"/><circle cx="15.6" cy="15.8" r="2.4"/>',
    car: '<path d="M4.5 16.5v-4l1.8-4.2h11.4l1.8 4.2v4"/><path d="M4.5 16.5h15"/><circle cx="7.8" cy="17.6" r="1.5"/><circle cx="16.2" cy="17.6" r="1.5"/><path d="M6.6 12.5h10.8"/>'
  };
  function ico(name) {
    return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  /* Event kinds: one small premium glyph per date, used on the month grid,
     the month agenda, the day page and the Events tab. The Vietnamese
     ceremonies sit next to the everyday kinds; the family can rename any of
     them and add their own (stored in localStorage "vncal_types"). */
  var EV_BASE = {
    birthday: { vi: "Sinh nhật", en: "Birthday", icon: "cake", c: "#D8453C", bg: "#FBE4DF" },
    wedding: { vi: "Lễ cưới", en: "Wedding", icon: "wedding", c: "#C2437C", bg: "#FBE4EF" , opt: true },
    giatien: { vi: "Lễ Gia Tiên", en: "Ancestor rite", icon: "altar", c: "#A9762F", bg: "#F7EBD5" , opt: true },
    thoinoi: { vi: "Tiệc Thôi Nôi", en: "First birthday", icon: "tray", c: "#0F766E", bg: "#E2F1EE" , opt: true },
    bdayparty: { vi: "Tiệc Sinh Nhật", en: "Birthday party", icon: "cakeParty", c: "#C2410C", bg: "#FDE9DA" , opt: true },
    funeral: { vi: "Đám tang", en: "Funeral", icon: "flower", c: "#4B5563", bg: "#ECEFF3" , opt: true },
    gio: { vi: "Ngày giỗ", en: "Memorial", icon: "incense", c: "#8A6A47", bg: "#F2E9DB" },
    travel: { vi: "Du lịch", en: "Travel", icon: "plane", c: "#2F6F7E", bg: "#E2F0F1" },
    anniversary: { vi: "Kỷ niệm", en: "Anniversary", icon: "rings", c: "#B5477F", bg: "#FAE7F1" },
    party: { vi: "Tiệc", en: "Party", icon: "party", c: "#7A4C9E", bg: "#F1E8F8" },
    other: { vi: "Khác", en: "Other", icon: "event", c: "#8A6A47", bg: "#F2E9DB" }
  };
  var EV_TYPES = {};
  var EV_ORDER = [];
  var EV_ICON_CHOICES = ["wedding", "altar", "cakeParty", "tray", "flower", "cake", "incense", "rings",
    "party", "plane", "heart", "star", "gift", "house", "briefcase", "medical", "music", "car", "event", "student"];
  var EV_COLOUR_CHOICES = ["#D8453C", "#C2437C", "#C2410C", "#A9762F", "#B5477F", "#7A4C9E",
    "#2F6F7E", "#0F766E", "#4B5563", "#8A6A47"];

  function tintOf(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ""));
    if (!m) return "#F2E9DB";
    var n = parseInt(m[1], 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    function mix(v) { return Math.round(v + (255 - v) * 0.88); }
    return "#" + [mix(r), mix(g), mix(b)].map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join("");
  }
  function applyTypes(list) {
    EV_TYPES = {};
    EV_ORDER = [];
    (list || []).forEach(function (t) {
      if (!t || !t.id) return;
      EV_TYPES[t.id] = {
        vi: t.vi || t.en || t.id,
        en: t.en || t.vi || t.id,
        icon: ICONS[t.icon] ? t.icon : "event",
        c: /^#[0-9a-f]{6}$/i.test(t.c || "") ? t.c : "#8A6A47",
        bg: /^#[0-9a-f]{6}$/i.test(t.bg || "") ? t.bg : tintOf(t.c),
        builtin: !!t.builtin,
        hidden: !!t.hidden
      };
      EV_ORDER.push(t.id);
    });
    if (!EV_TYPES.other) {
      EV_TYPES.other = Object.assign({ builtin: true }, EV_BASE.other);
      EV_ORDER.push("other");
    }
  }
  /* The five Vietnamese ceremony kinds (wedding, ancestor rite, first
     birthday, birthday party, funeral) are OPTIONAL: off until the family
     turns them on in Settings, so a fresh install shows the plain list. */
  function isOptType(id) { return !!(EV_BASE[id] && EV_BASE[id].opt); }
  function optTypeIds() {
    return EV_ORDER.filter(function (id) { return isOptType(id) && EV_TYPES[id]; });
  }
  function optTypeOn(id) { return !!(EV_TYPES[id] && !EV_TYPES[id].hidden); }
  function loadTypes() {
    var list = null, ver = 1, fresh = false;
    try {
      var raw = JSON.parse(localStorage.getItem("vncal_types") || "null");
      if (raw && raw.list && raw.list.length) { list = raw.list; ver = +(raw.v || 1); }
    } catch (e) { }
    if (!list) {
      fresh = true;
      list = Object.keys(EV_BASE).map(function (k) {
        var t = Object.assign({ id: k, builtin: true }, EV_BASE[k]);
        if (t.opt) t.hidden = true;
        return t;
      });
    } else {
      if (ver < 2) {
        /* v1 shipped the ceremonies switched on; from v2 they are opt-in */
        list.forEach(function (t) { if (t && isOptType(t.id)) t.hidden = true; });
      }
      var have = {};
      list.forEach(function (t) { if (t && t.id) have[t.id] = 1; });
      Object.keys(EV_BASE).forEach(function (k) {
        if (have[k]) return;
        var t = Object.assign({ id: k, builtin: true }, EV_BASE[k]);
        if (t.opt) t.hidden = true;
        list.push(t);
      });
    }
    applyTypes(list);
    if (ver < 2 || fresh) saveTypes();
  }
  function saveTypes() {
    var list = typesSnapshot();
    try { localStorage.setItem("vncal_types", JSON.stringify({ v: 2, list: list })); } catch (e) { }
  }
  function typesSnapshot() {
    return EV_ORDER.map(function (id) {
      var t = EV_TYPES[id];
      return { id: id, vi: t.vi, en: t.en, icon: t.icon, c: t.c, bg: t.bg, builtin: !!t.builtin, hidden: !!t.hidden };
    });
  }
  /* used by the Settings toggles for the ceremony kinds */
  function typeSetOn(id, on) {
    var t = EV_TYPES[id];
    if (!t) return;
    t.hidden = !on;
    saveTypes();
  }
  function typeAdd(name, icon, colour) {
    var id = "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    var c = colour || EV_COLOUR_CHOICES[EV_ORDER.length % EV_COLOUR_CHOICES.length];
    EV_TYPES[id] = {
      vi: String(name).trim().slice(0, 30), en: String(name).trim().slice(0, 30),
      icon: ICONS[icon] ? icon : "star", c: c, bg: tintOf(c), builtin: false, hidden: false
    };
    EV_ORDER.push(id);
    saveTypes();
    return id;
  }
  function typeRename(id, name) {
    var t = EV_TYPES[id];
    var n = String(name || "").trim();
    if (!t || !n) return;
    t.vi = n.slice(0, 30);
    t.en = t.vi;
    saveTypes();
  }
  function typeUpdate(id, name, icon, colour) {
    var t = EV_TYPES[id];
    if (!t) return;
    var n = String(name || "").trim();
    if (n) { t.vi = n.slice(0, 30); t.en = t.vi; }
    if (ICONS[icon]) t.icon = icon;
    if (/^#[0-9a-f]{6}$/i.test(colour || "")) { t.c = colour; t.bg = tintOf(colour); }
    saveTypes();
  }
  function typeHide(id) {
    var t = EV_TYPES[id];
    if (!t || t.builtin) return;
    t.hidden = !t.hidden;
    saveTypes();
  }
  function typePickerOrder() {
    return EV_ORDER.filter(function (id) { return EV_TYPES[id] && !EV_TYPES[id].hidden; });
  }
  function evType(t) { return EV_TYPES[t] || null; }
  function evTypeName(t) { var x = EV_TYPES[t]; return x ? (isVi() ? x.vi : x.en) : ""; }
  function evVars(t) {
    var x = EV_TYPES[t];
    return x ? ' style="--evc:' + x.c + ";--evbg:" + x.bg + '"' : "";
  }
  function evIco(t, extra) {
    var x = EV_TYPES[t];
    return '<i class="evi' + (t ? " t-" + t : "") + (extra ? " " + extra : "") + '"' + evVars(t) + ">" +
      ico(x ? x.icon : "event") + "</i>";
  }
  function evTypesOf(list) {
    var has = {}, out = [];
    list.forEach(function (e) { if (EV_TYPES[e.type]) has[e.type] = 1; });
    EV_ORDER.forEach(function (t) { if (has[t]) out.push(t); });
    return out;
  }
  loadTypes();

  /* The calendar's "today" follows Northern California (America/Los_Angeles),
     so the highlighted day matches the family's day even when Vietnam has
     already rolled over. Intl keeps it right across PST/PDT. */
  function calNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit"
      }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      if (o.year && o.month && o.day) return { year: +o.year, month: +o.month, day: +o.day };
    } catch (e) { }
    var d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
  }
  var vnNow = calNow();
  var state = {
    view: "cal",
    mode: "month",
    lang: "en",
    y: vnNow.year,
    m: vnNow.month,
    /* month the year page is centred on (4 or 6 months per page) */
    ymFocus: vnNow.month,
    student: false,
    events: [],
    profile: { husband: "", wife: "", children: [], address: "", hometown: "", hoNoi: "", hoNgoai: "" },
    prefs: { bgOn: [], interval: 45, veil: 12, student: false, lang: "en" },
    backgrounds: [],
    info: { lan: "", local: "" },
    sheet: null,
    day: null,
    dayBg: "",
    dayGhost: "",
    conv: null,
    convOut: null,
    prayerId: null,
    prayerCat: "le-tet",
    prayerDate: iso(vnNow.year, vnNow.month, vnNow.day),
    prayerPick: null,
    q: "",
    bgSize: {}
  };
  var bgLayer = 0;
  var bgShown = "";
  var bgTimer = 0;
  var dayBgTimer = 0;
  var lpFiredAt = 0;
  var evBack = "";
  var dayOrigin = null;
  var serverOn = false;
  var BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    if (!s) return "";
    return s.replace(/static\/app\.js(?:\?.*)?$/, "");
  })();
  var SHIPPED = [
    { id: "IMG_2991.jpeg", kind: "shipped" },
    { id: "IMG_2993.jpeg", kind: "shipped" },
    { id: "IMG_2994.jpeg", kind: "shipped" },
    { id: "IMG_2995.jpeg", kind: "shipped" },
    { id: "IMG_3051.jpeg", kind: "shipped" },
    { id: "IMG_3052.jpeg", kind: "shipped" },
    { id: "IMG_3053.jpeg", kind: "shipped" },
    { id: "IMG_3054.jpeg", kind: "shipped" },
    { id: "IMG_3058.jpeg", kind: "shipped" },
    { id: "IMG_3060.jpeg", kind: "shipped" },
    { id: "IMG_3062.jpeg", kind: "shipped" }
  ];
  var NEW_DAY_BGS = ["IMG_3051.jpeg", "IMG_3052.jpeg", "IMG_3053.jpeg", "IMG_3054.jpeg", "IMG_3058.jpeg", "IMG_3060.jpeg", "IMG_3062.jpeg"];
  function url(p) { return BASE + String(p || "").replace(/^\//, ""); }
  function loadStore() {
    try { return JSON.parse(localStorage.getItem("vncal_store") || "{}"); } catch (e) { return {}; }
  }
  function saveStore(part) {
    var cur = loadStore();
    Object.keys(part).forEach(function (k) { cur[k] = part[k]; });
    localStorage.setItem("vncal_store", JSON.stringify(cur));
  }
  function bgUrl(id) {
    if (!id) return "";
    if (String(id).indexOf("data:") === 0) return id;
    var extra = (loadStore().wallpapers || []).filter(function (w) { return w.id === id; })[0];
    if (extra && extra.data) return extra.data;
    return url("bg/" + encodeURIComponent(id));
  }
  function evImg(ev) {
    if (!ev || !ev.image) return "";
    if (String(ev.image).indexOf("data:") === 0) return ev.image;
    return url("uploads/" + encodeURIComponent(ev.image));
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(y, m, d) { return y + "-" + pad(m) + "-" + pad(d); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function localOffset() { return -new Date().getTimezoneOffset() / 60; }
  function today() {
    /* Civil date in Northern California (America/Los_Angeles), not Vietnam:
       at 5pm in California it is already tomorrow in Vietnam, and the old
       UTC+7 rule pushed the app onto the next day (and next month) early. */
    var p = calNow();
    return { y: p.year, m: p.month, d: p.day };
  }
  function lunOf(y, m, d) { return L.solarToLunarCached(d, m, y); }
  /* B-crew workday: Thu/Fri/Sat every week, Wednesday only in the 4-day
     weeks (odd index from Wed 2025-12-31). Used silently as a fill/dot. */
  var BCAL_REF = Date.UTC(2025, 11, 31);
  function isBDay(y, m, d) {
    var dow = new Date(y, m - 1, d).getDay();
    if (dow === 4 || dow === 5 || dow === 6) return true;
    if (dow !== 3) return false;
    var n = Math.floor((Date.UTC(y, m - 1, d) - BCAL_REF) / 604800000);
    return (n % 2) !== 0;
  }

  /* ---------------------------------------------------------- work schedule
     mode "off"  -> no work markers at all
     mode "b"    -> the B-shift rule above (kept silent on the calendar)
     mode "custom" -> a 2-week pattern anchored on a Monday, so any AWS or
                     alternating shift repeats for ever. Only a fill/dot is
                     painted: the day cell keeps its normal tap + long-press. */
  var WORK_KEY = "vncal_work";
  function mondayISO(t) {
    var d = new Date(t.y, t.m - 1, t.d);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return iso(d.getFullYear(), d.getMonth() + 1, d.getDate());
  }
  function defaultWork() {
    return {
      mode: "b",
      anchor: mondayISO(today()),
      weeks: [[0, 0, 1, 1, 1, 0, 0], [0, 0, 1, 1, 1, 0, 0]]
    };
  }
  function loadWork() {
    var w = null;
    try { w = JSON.parse(localStorage.getItem(WORK_KEY) || "null"); } catch (e) { }
    return normalizeWork(w);
  }
  function normalizeWork(w) {
    var d = defaultWork();
    if (!w || typeof w !== "object") return d;
    var mode = w.mode === "off" || w.mode === "b" || w.mode === "custom" ? w.mode : "b";
    var weeks = [[], []];
    for (var k = 0; k < 2; k++) {
      var src = (w.weeks && w.weeks[k]) || d.weeks[k];
      for (var i = 0; i < 7; i++) weeks[k][i] = src[i] ? 1 : 0;
    }
    return {
      mode: mode,
      anchor: /^\d{4}-\d{2}-\d{2}$/.test(w.anchor || "") ? w.anchor : d.anchor,
      weeks: weeks
    };
  }
  function saveWork() {
    try { localStorage.setItem(WORK_KEY, JSON.stringify(state.work)); } catch (e) { }
  }
  function workMode() { return (state.work && state.work.mode) || "off"; }
  function workDay(y, m, d) {
    var w = state.work;
    if (!w || w.mode === "off") return false;
    if (w.mode === "b") return isBDay(y, m, d);
    var a = String(w.anchor || "").split("-");
    if (a.length !== 3) return false;
    var days = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(+a[0], +a[1] - 1, +a[2])) / 86400000);
    var idx = ((days % 14) + 14) % 14;
    var arr = w.weeks[idx < 7 ? 0 : 1] || [];
    return !!arr[idx % 7];
  }
  state.work = loadWork();
  function holsOf(y, m, d, lun) {
    var list = H.solarOn(y, m, d).slice();
    H.lunarOn(lun).forEach(function (h) { list.push(h); });
    var tat = H.tatNien(lun, L);
    if (tat) list.push(tat);
    return list;
  }
  function eventsOn(y, m, d, lun) {
    return state.events.filter(function (ev) {
      if (ev.anchor === "lunar") {
        if (!lun || ev.month !== lun.month || ev.day !== lun.day) return false;
        if (!!ev.leap !== !!lun.leap) return false;
        if (ev.repeat === "once" && ev.year && ev.year !== lun.year) return false;
        return true;
      }
      if (ev.month !== m || ev.day !== d) return false;
      if (ev.repeat === "once") return ev.year === y;
      return !ev.year || y >= ev.year;
    });
  }
  function shift(y, m, delta) {
    var dt = new Date(y, m - 1 + delta, 1);
    return { y: dt.getFullYear(), m: dt.getMonth() + 1 };
  }
  function daysIn(y, m) { return new Date(y, m, 0).getDate(); }
  var HOL_EN = {
    "Ngày Giải phóng": "Liberation Day",
    "Ngày Thương binh Liệt sĩ": "War Invalids and Martyrs' Day",
    "Quốc khánh Việt Nam": "National Day",
    "Ngày Phụ nữ Việt Nam": "Vietnamese Women's Day",
    "Ngày Nhà giáo Việt Nam": "Vietnamese Teachers' Day",
    "Mùng 2 Tết": "Second day of Lunar New Year",
    "Mùng 3 Tết": "Third day of Lunar New Year",
    "Rằm tháng Giêng": "Lantern Festival",
    "Giỗ tổ Hùng Vương": "Hung Kings' Commemoration Day",
    "Phật Đản": "Buddha's Birthday",
    "Tết Đoan Ngọ": "Double Fifth Festival",
    "Lễ Vu Lan": "Ghost Festival (Vu Lan)",
    "Tết Trung thu": "Mid-Autumn Festival",
    "Ông Công ông Táo": "Kitchen God's Day",
    "Tất niên · 30 Tết": "Year-end offering · 30th day",
    "Tất niên · 29 Tết": "Year-end offering · 29th day",
    "Christmas Day": "Christmas"
  };
  function feastName(name) {
    if (isVi()) return name;
    return (HI18.feasts && HI18.feasts[name]) || HOL_EN[name] || name;
  }
  function holName(name) {
    var obs = / \(observed\)$/.test(name);
    var base = name.replace(/ \(observed\)$/, "");
    var out = base;
    if (isVi()) {
      var v = (HI18.holidays && HI18.holidays[base]);
      if (v) out = v;
    } else {
      var e = (HI18.feasts && HI18.feasts[base]) || HOL_EN[base];
      if (e) out = e;
    }
    if (obs) out += isVi() ? " (nghỉ bù)" : " (observed)";
    return out;
  }

  /* Month calendar holiday rule: US federal + US observances stay, every
     Vietnamese date is hidden except Tết Nguyên Đán (lunar 1/1), which gets
     its own treatment. */
  function holBase(name) { return String(name).replace(/ \(observed\)$/, ""); }
  function holIsObserved(name) { return / \(observed\)$/.test(String(name)); }
  function isMonthHol(h) {
    if (!h) return false;
    if (h.kind === "us" || h.kind === "observe") return true;
    return h.kind === "lunar" && h.name === "Tết Nguyên Đán";
  }
  var HOL_SHORT = {
    en: {
      "New Year's Day": "NEW YEAR", "Martin Luther King Jr. Day": "MLK DAY",
      "Presidents Day": "PRESIDENTS", "Memorial Day": "MEMORIAL", "Juneteenth": "JUNETEENTH",
      "Independence Day": "JULY 4", "Labor Day": "LABOR DAY", "Columbus Day": "COLUMBUS",
      "Veterans Day": "VETERANS", "Thanksgiving": "THANKS", "Day after Thanksgiving": "BLACK FRI",
      "Christmas Day": "CHRISTMAS", "Christmas Eve": "XMAS EVE", "New Year's Eve": "YEAR END",
      "Easter": "EASTER", "Good Friday": "GOOD FRI", "Mother's Day": "MOTHER'S", "Father's Day": "FATHER'S"
    },
    vi: {
      "New Year's Day": "TẾT DƯƠNG", "Martin Luther King Jr. Day": "MLK", "Presidents Day": "TỔNG THỐNG",
      "Memorial Day": "TƯỞNG NIỆM", "Juneteenth": "JUNETEENTH", "Independence Day": "4/7",
      "Labor Day": "LAO ĐỘNG", "Columbus Day": "COLUMBUS", "Veterans Day": "CỰU BINH",
      "Thanksgiving": "TẠ ƠN", "Day after Thanksgiving": "BLACK FRI", "Christmas Day": "GIÁNG SINH",
      "Christmas Eve": "ĐÊM NOEL", "New Year's Eve": "GIAO THỪA", "Easter": "PHỤC SINH",
      "Good Friday": "THỨ SÁU", "Mother's Day": "CỦA MẸ", "Father's Day": "CỦA CHA"
    }
  };
  function holShort(name) {
    var base = holBase(name);
    var m = isVi() ? HOL_SHORT.vi : HOL_SHORT.en;
    return (m[base] || holBase(holName(base))).toUpperCase();
  }
  function monthHolList(y, m) {
    var last = daysIn(y, m), out = [];
    for (var d = 1; d <= last; d++) {
      var lun = lunOf(y, m, d);
      var seen = {};
      holsOf(y, m, d, lun).forEach(function (h) {
        if (!isMonthHol(h) || seen[h.name]) return;
        seen[h.name] = 1;
        out.push({ d: d, name: h.name, kind: h.kind, lun: lun, tet: h.name === "Tết Nguyên Đán" });
      });
    }
    return out;
  }
  function daysFromToday(y, m, d) {
    var t = today();
    return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(t.y, t.m - 1, t.d)) / 86400000);
  }

  function api(path, opt) {
    opt = opt || {};
    return fetch(url(path), {
      method: opt.method || "GET",
      headers: opt.body ? { "Content-Type": "application/json" } : {},
      body: opt.body ? JSON.stringify(opt.body) : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      var ct = r.headers.get("content-type") || "";
      if (ct.indexOf("application/json") >= 0) return r.json();
      return r.blob();
    });
  }

  function boot() {
    bindTabs();
    buildInstallChip();
    document.getElementById("sheet").addEventListener("click", function (e) {
      if (e.target.id === "sheet") closeSheet();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var td = document.getElementById("typeDlg");
        if (td && !td.hidden) { td.hidden = true; td.innerHTML = ""; return; }
        if (state.sheet) { closeSheet(); return; }
        if (state.view === "prayer" && state.prayerId) { state.prayerId = null; render(); return; }
        if (state.day) { closeDay(); return; }
        closeSheet();
      }
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      if (state.view === "cal" && state.day) {
        if (e.key === "ArrowLeft") { stepDay(-1); return; }
        if (e.key === "ArrowRight") { stepDay(1); return; }
        return;
      }
      if (state.view !== "cal" || state.day) return;
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    });
    var touchX = 0, touchY = 0;
    var main = document.getElementById("main");
    /* long-press a month day = add an event for exactly that date */
    var lpTimer = 0, lpCell = null, lpX = 0, lpY = 0;
    function lpEnd() {
      clearTimeout(lpTimer); lpTimer = 0;
      if (lpCell) lpCell.classList.remove("pressing");
      lpCell = null;
    }
    main.addEventListener("pointerdown", function (e) {
      if (e.button && e.button !== 0) return;
      if (state.view !== "cal" || state.day || state.mode !== "month") return;
      var cell = e.target.closest && e.target.closest(".wrap.month .day[data-date]");
      if (!cell) return;
      lpCell = cell; lpX = e.clientX; lpY = e.clientY;
      cell.classList.add("pressing");
      clearTimeout(lpTimer);
      lpTimer = setTimeout(function () {
        var c = lpCell;
        lpEnd();
        if (!c) return;
        lpFiredAt = Date.now();
        try { if (navigator.vibrate) navigator.vibrate(14); } catch (err) { }
        openEventForm(c.getAttribute("data-date"));
      }, 480);
    }, { passive: true });
    main.addEventListener("pointermove", function (e) {
      if (!lpCell) return;
      if (Math.abs(e.clientX - lpX) > 10 || Math.abs(e.clientY - lpY) > 10) lpEnd();
    }, { passive: true });
    main.addEventListener("pointerup", lpEnd, { passive: true });
    main.addEventListener("pointercancel", lpEnd, { passive: true });
    main.addEventListener("contextmenu", function (e) {
      if (e.target.closest && e.target.closest(".wrap.month .day[data-date]")) e.preventDefault();
    });
    main.addEventListener("scroll", function () {
      var chip = document.getElementById("installChip");
      if (chip && !chip.hidden) chip.classList.toggle("tuck", main.scrollTop > 60);
    }, { passive: true });
    main.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var card = e.target.closest && e.target.closest(".prayer-card");
      if (card && e.target.tagName !== "BUTTON") { e.preventDefault(); card.click(); return; }
      var row = e.target.closest && e.target.closest(".me-ev");
      if (!row || (e.target.tagName === "BUTTON")) return;
      e.preventDefault();
      openDay(row.getAttribute("data-day"));
    });
    main.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }, { passive: true });
    main.addEventListener("touchend", function (e) {
      var dx = e.changedTouches[0].clientX - touchX;
      var dy = e.changedTouches[0].clientY - touchY;
      if (state.view === "cal" && state.day) {
        if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.35) stepDay(dx < 0 ? 1 : -1);
        return;
      }
      if (state.view !== "cal" || state.day) return;
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
    });
    window.addEventListener("resize", function () { scaleA4(); });
    render();
    fetch(url("api/health")).then(function (r) {
      if (!r.ok) throw new Error("offline");
      serverOn = true;
      return Promise.all([
        api("/api/events"),
        api("/api/profile"),
        api("/api/prefs"),
        api("/api/backgrounds"),
        api("/api/info")
      ]);
    }).then(function (all) {
      state.events = all[0] || [];
      state.profile = Object.assign(state.profile, all[1] || {});
      if (!state.profile.children) state.profile.children = [];
      state.prefs = Object.assign(state.prefs, all[2] || {});
      state.backgrounds = all[3] && all[3].length ? all[3] : SHIPPED.slice();
      state.info = all[4] || {};
      finishBoot();
    }).catch(function () {
      serverOn = false;
      var saved = loadStore();
      state.events = saved.events || [];
      state.profile = Object.assign(state.profile, saved.profile || {});
      state.prefs = Object.assign(state.prefs, saved.prefs || {});
      state.backgrounds = SHIPPED.concat(saved.wallpapers || []);
      state.info = { lan: "", local: "" };
      finishBoot();
    });
  }
  function ensureNewDayBgs() {
    try {
      var key = "vncal_bg_20261230";
      if (localStorage.getItem(key) === "1") return;
      NEW_DAY_BGS.forEach(function (id) {
        if (state.prefs.bgOn.indexOf(id) < 0) state.prefs.bgOn.push(id);
      });
      localStorage.setItem(key, "1");
      savePrefs();
    } catch (e) {}
  }
  function finishBoot() {
    if (!state.profile.children) state.profile.children = [];
    if (!state.prefs.bgOn.length) state.prefs.bgOn = SHIPPED.map(function (b) { return b.id; });
    ensureNewDayBgs();
    state.student = !!state.prefs.student;
    state.lang = state.prefs.lang === "vi" ? "vi" : "en";
    state.prefs.lang = state.lang;
    document.documentElement.lang = state.lang;
    render();
  }

  function tabDefs() {
    return [
      ["cal", tr("Calendar", "Lịch"), "cal"],
      ["convert", tr("Convert", "Đổi ngày"), "swap"],
      ["prayer", tr("Prayers", "Văn khấn"), "book"],
      ["events", tr("Events", "Sự kiện"), "event"],
      ["settings", tr("Settings", "Cài đặt"), "gear"]
    ];
  }
  function paintTabs() {
    document.getElementById("tab").innerHTML = tabDefs().map(function (t) {
      return '<button class="tabbtn' + (state.view === t[0] ? " on" : "") + '" data-view="' + t[0] + '">' + ico(t[2]) + t[1] + "</button>";
    }).join("");
  }
  function bindTabs() {
    document.getElementById("tab").addEventListener("click", function (e) {
      var b = e.target.closest("[data-view]");
      if (!b) return;
      var view = b.getAttribute("data-view");
      if (view === "cal") {
        if (state.day) { state.day = null; dayOrigin = null; state.view = "cal"; state.mode = "month"; state.ymFocus = state.m; render(); return; }
        if (state.view === "cal" && state.mode === "month") { state.mode = "year"; state.ymFocus = state.m; render(); return; }
        if (state.view === "cal" && state.mode === "year") {
          /* the tab is the home: bring the current month back */
          var tt = today();
          state.y = tt.y; state.m = tt.m; state.ymFocus = tt.m;
          state.mode = "month"; render(); return;
        }
        state.view = "cal"; state.mode = "month"; state.ymFocus = state.m; closeSheet(); render(); return;
      }
      if (view === "prayer") state.prayerId = null;
      state.view = view;
      state.day = null;
      closeSheet();
      render();
    });
  }

  function render() {
    document.title = isVi() ? "Lịch Gia Đình · My Family Calendar" : "My Family Calendar · Lịch Gia Đình";
    paintTabs();
    var top = document.getElementById("top");
    var main = document.getElementById("main");
    top.innerHTML = headerHTML();
    top.onclick = onHeader;
    main.className = (state.view === "cal" && state.day) ? "day-mode" : "";
    if (state.view === "cal") {
      if (state.day) main.innerHTML = dayHTML();
      else main.innerHTML = state.mode === "year" ? yearHTML() : monthHTML();
    }
    else if (state.view === "convert") main.innerHTML = convPageHTML();
    else if (state.view === "prayer") main.innerHTML = prayerHTML();
    else if (state.view === "events") main.innerHTML = eventsHTML();
    else main.innerHTML = settingsHTML();
    main.onclick = onMain;
    main.onchange = onMainChange;
    main.oninput = onMainInput;
    mountPrint();
    if (state.view === "convert") requestAnimationFrame(initConv);
    if (state.view === "prayer" && state.prayerId) requestAnimationFrame(fitPreview);
    if (state.view === "prayer" && state.prayerId) bindPrayerSwipe();
    if (state.dayGhost) {
      var gh = main.querySelector(".hb-ghost");
      state.dayGhost = "";
      if (gh) setTimeout(function () { if (gh.parentNode) gh.parentNode.removeChild(gh); }, 620);
    }
    syncInstallChip();
    clearInterval(dayBgTimer);
    dayBgTimer = 0;
    if (state.view === "cal" && state.day) {
      dayBgTimer = setInterval(function () {
        if (state.view !== "cal" || !state.day) return;
        pickDayBg();
        var sc = document.querySelector(".day-sheet");
        if (sc && state.dayBg) sc.style.backgroundImage = "url('" + bgUrl(state.dayBg).replace(/'/g, "%27") + "')";
      }, 30000);
    }
  }

  function headerHTML() {
    var vi = isVi();
    var hoc = '<button class="hocbtn' + (state.student ? " on" : "") + '" data-act="student" aria-label="' + esc(tr("School calendar", "Lịch học")) + '" title="' + esc(tr("School calendar", "Lịch học")) + '">' + ico("student") + "</button>";
    var refresh = '<button class="hocbtn refreshbtn" data-act="refresh" aria-label="' + esc(tr("Refresh", "Làm mới")) + '" title="' + esc(tr("Refresh", "Làm mới")) + '">' + ico("refresh") + "</button>";
    var lang = '<button class="hocbtn langbtn" data-act="lang" aria-label="' + esc(tr("Language: English (tap for Tiếng Việt)", "Ngôn ngữ: Tiếng Việt (bấm để đổi English)")) + '" title="' + esc(tr("Language: English (tap for Tiếng Việt)", "Ngôn ngữ: Tiếng Việt (bấm để đổi English)")) + '">' + ico("lang") + "</button>";
    var title = vi
      ? '<img class="brand-title" src="' + url("images/brand-title.png?v=20261230d") + '" alt="LỊCH GIA ĐÌNH">'
      : '<span class="brand-title-text">MY FAMILY<br>CALENDAR</span>';
    var tagline = vi ? "GẮN KẾT YÊU THƯƠNG" : "BOUND BY LOVE";
    return '<div class="topbar"><div class="brandlock">' +
      '<img class="brand-mark" src="' + url("static/logo.png?v=20261230d") + '" alt="">' +
      '<div class="brand-col">' + title + '<span class="brand-tag">' + esc(tagline) + '</span></div>' +
      '</div><div class="topacts">' + lang + refresh + hoc + "</div></div>";
  }
  function ornTitle(text) {
    return '<div class="orn-title"><i class="orn-l" aria-hidden="true"></i><h2>' + esc(text) + '</h2><i class="orn-r" aria-hidden="true"></i></div>';
  }
  function setLang(l) {
    state.lang = l === "vi" ? "vi" : "en";
    state.prefs.lang = state.lang;
    document.documentElement.lang = state.lang;
    savePrefs();
    render();
  }
  function refreshApp() {
    try {
      if (window.caches && caches.keys) {
        caches.keys().then(function (keys) {
          keys.forEach(function (k) { caches.delete(k); });
        }).catch(function () {});
      }
    } catch (e) {}
    var u = new URL(location.href);
    u.searchParams.set("r", Date.now());
    location.replace(u.toString());
  }
  function onHeader(e) {
    var el = e.target.closest ? e.target.closest("[data-act]") : null;
    var act = el && el.getAttribute("data-act");
    if (act === "refresh") { refreshApp(); return; }
    if (act === "lang") { setLang(state.lang === "en" ? "vi" : "en"); return; }
    if (act === "student") {
      state.student = !state.student;
      state.prefs.student = state.student;
      savePrefs();
      render();
    }
  }

  /* ---------- install as an app (Add to Home Screen) ---------- */
  var installEvt = null;
  var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function isStandalone() {
    try {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
    } catch (e) { return false; }
  }
  function installHintOff() {
    try { return localStorage.getItem("vncal_install_hint") === "off"; } catch (e) { return false; }
  }
  function syncInstallChip() {
    var chip = document.getElementById("installChip");
    if (!chip) return;
    var show = !isStandalone() && !installHintOff() && window.innerWidth < 900 &&
      window.innerHeight > window.innerWidth &&
      state.view === "cal" && !state.day;
    chip.hidden = !show;
    if (!show) return;
    var tab = document.getElementById("tab");
    chip.style.bottom = ((tab ? tab.offsetHeight : 56) + 10) + "px";
    var mm = document.getElementById("main");
    chip.classList.toggle("tuck", !!(mm && mm.scrollTop > 60));
    chip.innerHTML = '<button class="ic-main" data-install="go">' + ico("install") +
      "<span>" + esc(tr("Install app", "Cài app")) + "</span></button>" +
      '<button class="ic-x" data-install="off" aria-label="' + esc(tr("Hide", "Ẩn")) + '" title="' + esc(tr("Hide", "Ẩn")) + '">' + ico("close") + "</button>";
  }
  function buildInstallChip() {
    if (document.getElementById("installChip")) return;
    var chip = document.createElement("div");
    chip.id = "installChip";
    chip.className = "install-chip";
    chip.hidden = true;
    chip.addEventListener("click", function (e) {
      var b = e.target.closest("[data-install]");
      if (!b) return;
      if (b.getAttribute("data-install") === "off") {
        try { localStorage.setItem("vncal_install_hint", "off"); } catch (err) { }
        syncInstallChip();
        return;
      }
      doInstall();
    });
    document.body.appendChild(chip);
  }
  function doInstall() {
    if (isStandalone()) { openInstallSheet(true); return; }
    if (installEvt) {
      var ev = installEvt;
      installEvt = null;
      try {
        ev.prompt();
        ev.userChoice.then(function (res) {
          if (res && res.outcome === "accepted") {
            try { localStorage.setItem("vncal_install_hint", "off"); } catch (e) { }
            syncInstallChip();
          }
        }).catch(function () { });
      } catch (e) { openInstallSheet(); }
      return;
    }
    openInstallSheet();
  }
  function openInstallSheet(already) {
    var android = /Android/i.test(navigator.userAgent);
    var steps;
    if (IOS) {
      steps = [
        [tr("Open this page in Safari", "Mở trang này bằng Safari"), tr("Chrome or another browser cannot add it on iPhone.", "Trên iPhone, Chrome hoặc trình duyệt khác không thêm được.")],
        [tr("Tap the Share button", "Bấm nút Chia sẻ"), '<span class="in-ico">' + ico("shareios") + "</span>" + esc(tr("The square with an arrow, at the bottom.", "Biểu tượng ô vuông có mũi tên, ở thanh dưới."))],
        [tr('Choose "Add to Home Screen"', 'Chọn "Thêm vào màn hình chính"'), esc(tr("Scroll the share sheet if you do not see it.", "Kéo danh sách nếu chưa thấy."))],
        [tr('Tap "Add"', 'Bấm "Thêm"'), esc(tr("The calendar then opens full screen like an app.", "Lịch sẽ mở toàn màn hình như một ứng dụng."))]
      ];
    } else if (android) {
      steps = [
        [tr("Open the Chrome menu", "Mở menu Chrome"), esc(tr("The three dots at the top right.", "Ba chấm ở góc phải trên."))],
        [tr('Choose "Install app" or "Add to Home screen"', 'Chọn "Cài đặt ứng dụng" hoặc "Thêm vào màn hình chính"'), ""],
        [tr("Confirm", "Xác nhận"), esc(tr("The calendar then opens full screen like an app.", "Lịch sẽ mở toàn màn hình như một ứng dụng."))]
      ];
    } else {
      steps = [
        [tr("Open the browser menu", "Mở menu trình duyệt"), esc(tr("Chrome shows an install icon in the address bar.", "Chrome hiện biểu tượng cài đặt trên thanh địa chỉ."))],
        [tr('Choose "Install"', 'Chọn "Cài đặt"'), esc(tr("The calendar then opens in its own window.", "Lịch sẽ mở trong cửa sổ riêng."))]
      ];
    }
    var sheet = document.getElementById("sheet");
    sheet.hidden = false;
    sheet.innerHTML = '<div class="sheet install-sheet"><div class="grab"></div>' +
      '<div class="toolbar"><h2>' + esc(tr("Add to Home Screen", "Thêm vào màn hình chính")) + '</h2>' +
      '<button class="iconbtn" id="inClose" aria-label="' + esc(tr("Close", "Đóng")) + '" title="' + esc(tr("Close", "Đóng")) + '">' + ico("close") + "</button></div>" +
      '<p class="in-lede">' + esc(already
        ? tr("This page is already open as an app.", "Trang này đang mở như một ứng dụng.")
        : tr("Add the calendar to the phone once; from then on it opens full screen, with no browser bar.", "Thêm lịch vào điện thoại một lần; từ đó mở lên là toàn màn hình, không có thanh trình duyệt.")) + "</p>" +
      '<ol class="in-steps">' + steps.map(function (s) {
        return "<li><b>" + esc(s[0]) + "</b>" + (s[1] ? "<span>" + s[1] + "</span>" : "") + "</li>";
      }).join("") + "</ol>" +
      '<button class="primary in-done" id="inDone">' + esc(tr("Got it", "Đã hiểu")) + "</button></div>";
    var box = sheet.querySelector(".sheet");
    box.querySelector("#inClose").onclick = closeSheet;
    box.querySelector("#inDone").onclick = closeSheet;
    sheet.onclick = function (e) { if (e.target.id === "sheet") closeSheet(); };
  }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    installEvt = e;
    syncInstallChip();
  });
  window.addEventListener("appinstalled", function () {
    installEvt = null;
    try { localStorage.setItem("vncal_install_hint", "off"); } catch (err) { }
    syncInstallChip();
  });
  window.addEventListener("resize", function () { syncInstallChip(); });

  function legendHTML() {
    var work = workMode() === "custom";
    if (!state.student && !work) return "";
    var html = '<div class="school-legend" aria-label="' + esc(tr("Calendar colours", "Màu lịch")) + '">';
    if (state.student) {
      html += '<span><i class="school"></i>' + esc(tr("School day", "Ngày đi học")) + "</span>" +
        '<span><i class="off"></i>' + esc(tr("Days off", "Nghỉ học")) + "</span>" +
        '<span><i class="early"></i>' + esc(tr("Early dismissal", "Về sớm")) + "</span>";
    }
    if (work) html += '<span><i class="work"></i>' + esc(tr("Work day", "Ngày làm việc")) + "</span>";
    return html + "</div>";
  }
  function monthHTML() {
    var y = state.y, m = state.m;
    var last = daysIn(y, m);
    var lun1 = lunOf(y, m, 1);
    var lunN = lunOf(y, m, last);
    var span = lunarMonthLabel(lun1.month, lun1.leap);
    if (lunN.month !== lun1.month || lunN.year !== lun1.year) span += " – " + lunarMonthLabel(lunN.month, lunN.leap);
    var list = state.student ? schoolMonthDays(y, m) : [];
    var listLabel = tr("School days off & early dismissals", "Danh sách ngày nghỉ & về sớm");
    var listBtn = state.student ? '<button class="titlenav listbtn" data-act="school-list" aria-label="' + esc(listLabel) + '" title="' + esc(listLabel) + '">' + ico("list") + (list.length ? '<span class="lb-count">' + list.length + "</span>" : "") + "</button>" : "";
    var title = isVi() ? ("THÁNG " + m + " / " + y) : (monthName(m).toUpperCase() + " " + y);
    var html = '<div class="page-shell month-page"><div class="page-title month-title' + (state.student ? " has-list" : "") + '">' +
      '<button class="titlenav back" data-act="back-year" aria-label="' + esc(tr("Back to year", "Về năm")) + '">' + ico("left") + "</button>" +
      '<div class="mtt"><b>' + esc(title) + "</b><span>" + esc(span) + " · " + esc(L.yearCanChi(lun1.year).text) + "</span></div>" +
      listBtn +
      '<button class="titlenav" data-act="prev" aria-label="' + esc(tr("Previous month", "Tháng trước")) + '">' + ico("left") + "</button>" +
      '<button class="titlenav" data-act="next" aria-label="' + esc(tr("Next month", "Tháng sau")) + '">' + ico("right") + "</button></div>" +
      '<div class="month-orn" aria-hidden="true"><i></i></div>' +
      legendHTML() +
      '<div class="wrap month"><div class="wk">' + wkShort().map(function (w) { return "<span>" + w + "</span>"; }).join("") + "</div>";
    html += '<div class="grid">';
    var start = (new Date(y, m - 1, 1).getDay() + 6) % 7;
    var prevN = daysIn(shift(y, m, -1).y, shift(y, m, -1).m);
    var weeks = Math.ceil((start + last) / 7);
    var cells = weeks * 7;
    for (var i = 0; i < cells; i++) {
      var dayNum, yy, mm, out = false;
      if (i < start) {
        var p = shift(y, m, -1);
        yy = p.y; mm = p.m; dayNum = prevN - start + i + 1; out = true;
      } else if (i >= start + last) {
        var n = shift(y, m, 1);
        yy = n.y; mm = n.m; dayNum = i - start - last + 1; out = true;
      } else {
        yy = y; mm = m; dayNum = i - start + 1;
      }
      html += dayCell(yy, mm, dayNum, out, i % 7 === 6);
    }
    html += "</div></div>";
    html += monthHolidaysHTML(y, m);
    html += monthEventsHTML(y, m);
    html += "</div>";
    return html;
  }

  function dayCell(y, m, d, out, sun) {
    var lun = lunOf(y, m, d);
    var hol = holsOf(y, m, d, lun);
    var mh = hol.filter(isMonthHol);
    var ev = eventsOn(y, m, d, lun);
    var t = today();
    var cls = "day" + (out ? " out" : "") + (sun ? " sun" : "");
    if (t.y === y && t.m === m && t.d === d) cls += " today";
    var tet = !lun.leap && lun.month === 1 && lun.day === 1;
    var bday = ev.some(function (e) { return e.type === "birthday"; });
    var holLab = "";
    if (tet) {
      cls += " tet";
      holLab = '<div class="hol-lab tet-lab">Tết</div>';
    } else if (bday && !out) {
      /* a family birthday outranks a US holiday in the cell; the holiday is
         still listed in "Holidays this month" below the grid */
      cls += " has-bday";
    } else if (!out) {
      var fed = mh.filter(function (h) { return h.kind === "us"; })[0];
      var obs = mh.filter(function (h) { return h.kind === "observe"; })[0];
      if (fed) { cls += " hol-us"; holLab = '<div class="hol-lab">' + esc(holShort(fed.name)) + "</div>"; }
      else if (obs) { cls += " hol-ob"; holLab = '<div class="hol-lab ob">' + esc(holShort(obs.name)) + "</div>"; }
    }
    var lunarTxt = tet ? "1/1" : (lun.day === 1 ? ("1/" + lun.month + (lun.leap ? "*" : "")) : String(lun.day));
    var dots = "";
    if (workDay(y, m, d)) {
      if (state.student || bday || tet) dots += '<i class="bdot"></i>';
      else cls += " bcrew";
    }
    if (state.student) {
      var info = S.lookup(iso(y, m, d));
      if (info && info.kind === "min") cls += " sch-min";
      else if (info && info.off) cls += " sch-off";
      else if (info && info.kind === "school") cls += " sch-day";
    }
    var thumb = "", badges = "";
    var kinds = evTypesOf(ev);
    if (holLab) {
      /* the holiday name owns the card; an event still shows as a quiet dot */
      if (ev.length) dots += '<i class="ev"></i>';
    } else {
      var withImg = ev.filter(function (e) { return e.image; })[0];
      if (withImg && !out) thumb = '<img class="thumb-dot" alt="" src="' + esc(evImg(withImg)) + '">';
      var shownKinds = kinds.slice(0, dots ? 1 : 2);
      badges = shownKinds.map(function (k) {
        return '<i class="evi t-' + k + '"' + evVars(k) + ' title="' + esc(evTypeName(k)) + '">' +
          ico(EV_TYPES[k].icon) + "</i>";
      }).join("");
      if (ev.length - shownKinds.length > 0) dots += '<i class="ev"></i>';
    }
    var decor = "";
    if (tet) {
      decor = '<span class="tet-bloom" aria-hidden="true">' + TET_BLOOM + '</span>' +
        '<span class="tet-petals" aria-hidden="true"><i></i><i></i><i></i></span>';
    }
    if (bday && !out && !tet) {
      decor += '<span class="bday-spark" aria-hidden="true"><i></i><i></i><i></i></span>';
    }
    var dotRow = (!holLab || dots || badges || thumb) ? '<div class="dots">' + dots + badges + thumb + "</div>" : "";
    return '<button class="' + cls + '" data-date="' + iso(y, m, d) + '">' + decor + '<div class="n">' + d +
      '</div><div class="l' + (lun.day === 1 || lun.day === 15 ? " one" : "") + '">' + lunarTxt +
      "</div>" + holLab + dotRow + "</button>";
  }

  var TET_BLOOM = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="12" cy="5.4" r="3.1"/><circle cx="18.2" cy="9.9" r="3.1"/><circle cx="15.8" cy="17.2" r="3.1"/><circle cx="8.2" cy="17.2" r="3.1"/><circle cx="5.8" cy="9.9" r="3.1"/></g><circle cx="12" cy="12" r="2.1" fill="#C9A45C"/></svg>';

  function monthHolidaysHTML(y, m) {
    var list = monthHolList(y, m);
    if (!list.length) return "";
    var total = list.length;
    var tet = list.filter(function (h) { return h.tet; })[0] || null;
    var rows = list.filter(function (h) { return !h.tet; });
    var head = '<div class="mh-head"><div class="mh-tt"><h3>' + esc(tr("Holidays this month", "Ngày lễ trong tháng")) + "</h3>" +
      '<span class="mh-count">' + total + "</span></div></div>";
    var html = '<section class="mh">' + head;
    if (tet) {
      var n = daysFromToday(y, m, tet.d);
      var can = L.yearCanChi(tet.lun.year).text;
      var when = n === 0 ? tr("Today", "Hôm nay")
        : (n > 0 ? tr(n + (n === 1 ? " day to go" : " days to go"), "Còn " + n + " ngày") : "");
      var dt = new Date(y, m - 1, tet.d);
      html += '<button class="mh-tet" data-act="me-open" data-day="' + iso(y, m, tet.d) + '" ' +
        'aria-label="' + esc(tr("Lunar New Year", "Tết Nguyên Đán")) + '">' +
        '<span class="mh-tet-seal" aria-hidden="true">Tết</span>' +
        '<span class="mh-tet-txt">' +
          '<em>' + esc(tr("Lunar New Year", "Tết Nguyên Đán")) + "</em>" +
          '<b>' + esc(tr("First day of the first lunar month", "Mùng 1 tháng Giêng")) + " · " + esc(can) + "</b>" +
          '<small>' + esc(dowName(dt.getDay()) + " · " + pad(tet.d) + "/" + pad(m) + "/" + y) + "</small>" +
        "</span>" +
        (when ? '<span class="mh-tet-count">' + esc(when) + "</span>" : "") +
        '<span class="mh-tet-petals" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>' +
        "</button>";
    }
    if (rows.length) {
      html += '<div class="mh-list">' + rows.map(function (h) {
        var dt = new Date(y, m - 1, h.d);
        var tag = holIsObserved(h.name)
          ? tr("day off", "nghỉ bù")
          : (h.kind === "observe" ? tr("observance", "lễ") : tr("US", "Hoa Kỳ"));
        return '<button class="mh-row' + (h.kind === "observe" ? " ob" : "") + '" data-act="me-open" data-day="' + iso(y, m, h.d) + '">' +
          '<i class="mh-star" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" fill="currentColor"/></svg></i>' +
          '<span class="mh-txt"><b>' + esc(holName(holBase(h.name))) + "</b>" +
          '<small>' + esc(dowName(dt.getDay()) + " · " + pad(h.d) + "/" + pad(m)) + "</small></span>" +
          '<em class="mh-tag">' + esc(tag) + "</em></button>";
      }).join("") + "</div>";
    }
    return html + "</section>";
  }

  function monthEventsHTML(y, m) {
    var last = daysIn(y, m);
    var vt = today();
    var groups = [], total = 0;
    for (var d = 1; d <= last; d++) {
      var lun = lunOf(y, m, d);
      var ev = eventsOn(y, m, d, lun);
      if (!ev.length) continue;
      total += ev.length;
      var past = (y < vt.y) || (y === vt.y && (m < vt.m || (m === vt.m && d < vt.d)));
      groups.push({ d: d, ev: ev, today: vt.y === y && vt.m === m && vt.d === d, past: past });
    }
    var head = '<div class="me-head"><div class="me-tt"><h3>' + esc(tr("Events this month", "Sự kiện trong tháng")) + "</h3>" +
      (total ? '<span class="me-count">' + total + "</span>" : "") + "</div>" +
      '<button class="me-add" data-act="me-add" aria-label="' + esc(tr("Add an event", "Thêm sự kiện")) + '" title="' + esc(tr("Add an event", "Thêm sự kiện")) + '">' + ico("plus") + "<span>" + esc(tr("Add", "Thêm")) + "</span></button></div>";
    if (!total) {
      return '<section class="me">' + head +
        '<div class="me-empty"><i class="me-empty-ico">' + ico("event") + "</i>" +
        "<b>" + esc(tr("No events this month", "Tháng này chưa có sự kiện")) + "</b>" +
        "<span>" + esc(tr("Press and hold any day to add one, or use Add.", "Nhấn giữ một ngày bất kỳ để thêm, hoặc bấm Thêm.")) + "</span></div></section>";
    }
    var rows = groups.map(function (g) {
      var dt = new Date(y, m - 1, g.d);
      var evs = g.ev.map(function (ev) {
        var x = EV_TYPES[ev.type] || null;
        var dtxt = pad(ev.day) + "/" + pad(ev.month) + (ev.repeat === "once" && ev.year ? "/" + ev.year : "");
        var when = (ev.anchor === "lunar" ? tr("Lunar ", "Âm lịch ") : "") + dtxt +
          (ev.repeat === "once" ? "" : " · " + tr("Yearly", "Hằng năm"));
        return '<div class="me-ev' + (x ? " t-" + ev.type : "") + '" data-act="me-open" data-day="' + iso(y, m, g.d) + '" role="button" tabindex="0">' +
          evIco(ev.type) +
          '<div class="grow"><b>' + esc(ev.title) + "</b>" +
          (ev.note ? "<small>" + esc(ev.note) + "</small>" : "") +
          "<em>" + esc(x ? evTypeName(ev.type) : tr("Event", "Sự kiện")) + " · " + esc(when) + "</em></div>" +
          (ev.image ? '<img class="me-thumb" alt="" src="' + esc(evImg(ev)) + '">' : "") +
          '<button class="me-edit" data-act="edit-event" data-id="' + esc(ev.id) + '" aria-label="' + esc(tr("Edit", "Sửa")) + '" title="' + esc(tr("Edit", "Sửa")) + '">' + ico("pencil") + "</button>" +
          "</div>";
      }).join("");
      return '<li class="me-day' + (g.today ? " today" : "") + (g.past ? " past" : "") + '">' +
        '<div class="me-date"><b>' + pad(g.d) + "</b><span>" + esc(dowShort(dt.getDay())) + "</span></div>" +
        '<div class="me-evs">' + evs + "</div></li>";
    }).join("");
    return '<section class="me">' + head + '<ol class="me-list">' + rows + "</ol></section>";
  }

  function yearHTML() {
    var y = state.y;
    var vt = today();
    var per = yearPerPage();
    var pages = 12 / per;
    var focus = state.ymFocus || vt.m;
    var page = Math.floor((focus - 1) / per);
    if (page < 0) page = 0;
    if (page >= pages) page = pages - 1;
    var startM = page * per + 1;
    var ycc = L.yearCanChi(y).text.toUpperCase();
    var tabs = "";
    for (var p = 0; p < pages; p++) {
      var ps = p * per + 1;
      tabs += '<button class="' + (p === page ? "on" : "") + '" data-ypage="' + p + '" role="tab" aria-selected="' + (p === page) + '">' +
        esc(yearPageLabel(ps, per)) + "</button>";
    }
    var html = '<div class="page-shell year-page"><div class="page-title year-title">' +
      '<button class="titlenav" data-act="prev" aria-label="' + esc(tr("Previous year", "Năm trước")) + '">' + ico("left") + "</button>" +
      '<div class="year-mid"><i class="orn-l" aria-hidden="true"></i><button class="titletext" data-act="today" title="' + esc(tr("Back to this year", "Về năm nay")) + '">' + (isVi() ? "NĂM " : "YEAR ") + y + " · " + esc(ycc) + '</button><i class="orn-r" aria-hidden="true"></i></div>' +
      '<button class="titlenav" data-act="next" aria-label="' + esc(tr("Next year", "Năm sau")) + '">' + ico("right") + "</button></div>" +
      '<div class="yseg" role="tablist" aria-label="' + esc(tr("Months shown", "Các tháng đang xem")) + '">' + tabs + "</div>" +
      legendHTML() +
      '<div class="wrap year"><div class="year-grid per-' + per + '">';
    for (var m = startM; m < startM + per; m++) {
      var isNow = y === vt.y && m === vt.m;
      html += '<button class="mini' + (isNow ? " now" : "") + '" data-month="' + m + '" aria-label="' + esc(monthName(m) + " " + y) + '"><h3>' + esc(monthName(m)) + "</h3>";
      var start = (new Date(y, m - 1, 1).getDay() + 6) % 7;
      var last = daysIn(y, m);
      html += '<div class="wk">' + wkShort().map(function (w) { return "<span>" + w + "</span>"; }).join("") +
        '</div><div class="grid">';
      for (var i = 0; i < 42; i++) {
        if (i < start || i >= start + last) { html += '<div class="day"></div>'; continue; }
        var d = i - start + 1;
        var lun = lunOf(y, m, d);
        var t = today();
        var cls = "day" + (i % 7 === 6 ? " sun" : "") + (t.y === y && t.m === m && t.d === d ? " today" : "") +
          (lun.day === 1 ? " l1" : "");
        if (!lun.leap && lun.month === 1 && lun.day === 1) cls += " tet";
        var sinfo = state.student ? S.lookup(iso(y, m, d)) : null;
        if (sinfo && sinfo.kind === "min") cls += " sch-min";
        else if (sinfo && sinfo.off) cls += " sch-off";
        else if (sinfo && sinfo.kind === "school") cls += " sch-day";
        var bdot = workDay(y, m, d) ? '<i class="bdot"></i>' : "";
        var mark = holsOf(y, m, d, lun).some(isMonthHol) || eventsOn(y, m, d, lun).length;
        html += '<div class="' + cls + '"><div class="n">' + d + '</div><div class="l">' + (lun.day === 1 ? "1/" + lun.month : lun.day) +
          '</div>' + bdot + '<div class="dots">' + (mark ? '<i class="lunar"></i>' : "") + "</div></div>";
      }
      html += "</div></button>";
    }
    html += "</div></div></div>";
    return html;
  }

  function onMain(e) {
    var date = e.target.closest && e.target.closest("[data-date]");
    if (date && state.view === "cal") {
      if (Date.now() - lpFiredAt < 700) return; /* the long-press already opened the event form */
      openDay(date.getAttribute("data-date"));
      return;
    }
    var ypage = e.target.closest && e.target.closest("[data-ypage]");
    if (ypage) {
      state.ymFocus = (+ypage.getAttribute("data-ypage")) * yearPerPage() + 1;
      render();
      return;
    }
    var month = e.target.closest && e.target.closest("[data-month]");
    if (month) {
      state.m = +month.getAttribute("data-month");
      state.ymFocus = state.m;
      state.mode = "month";
      state.day = null;
      render();
      return;
    }
    var act = e.target.getAttribute && e.target.getAttribute("data-act");
    if (!act && e.target.closest) {
      var b = e.target.closest("[data-act]");
      act = b && b.getAttribute("data-act");
    }
    if (act === "prev") move(-1);
    if (act === "next") move(1);
    if (act === "back-year") { state.ymFocus = state.m; state.mode = "year"; render(); return; }
    if (act === "me-open") {
      var mo = e.target.closest && e.target.closest("[data-day]");
      if (mo) openDay(mo.getAttribute("data-day"));
      return;
    }
    if (act === "me-add") {
      var mnow = today();
      var mday = (state.y === mnow.y && state.m === mnow.m) ? mnow.d : 1;
      openEventForm(iso(state.y, state.m, mday));
      return;
    }
    if (act === "today") {
      var t = today();
      state.y = t.y; state.m = t.m; state.day = null; state.ymFocus = t.m; render(); return;
    }
    if (act === "school-list") { openSchoolList(); return; }
    if (act === "close-day") { closeDay(); return; }
    if (act === "hb-prev") { stepDay(-1); return; }
    if (act === "hb-next") { stepDay(1); return; }
    if (act === "hb-today") {
      var t0 = today();
      openDay(iso(t0.y, t0.m, t0.d), true);
      var m0 = document.getElementById("main"); if (m0) m0.scrollTop = 0;
      return;
    }
    if (act === "go-herb") {
      var herb = document.getElementById("hbHerb");
      if (herb && herb.scrollIntoView) herb.scrollIntoView({ behavior: (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ? "auto" : "smooth", block: "start" });
      return;
    }
    if (act === "set-lang") {
      var lb = e.target.closest("[data-lang]");
      setLang(lb ? lb.getAttribute("data-lang") : "en");
      return;
    }
    if (act === "open-prayer") {
      var pid = e.target.getAttribute("data-id");
      if (!pid && e.target.closest) {
        var pn = e.target.closest("[data-id]");
        pid = pn && pn.getAttribute("data-id");
      }
      state.prayerId = pid;
      if (state.day) state.prayerDate = state.day;
      state.view = "prayer";
      state.day = null;
      render();
      return;
    }
    if (act === "back-prayer") { state.prayerId = null; render(); return; }
    if (act === "open-pdate") { openPrayerDateSheet(); return; }
    if (act === "add-event") { openEventForm(state.day || null); return; }
    if (act === "open-sync") { openSyncSheet(); return; }
    if (act === "work-mode") {
      var wm = e.target.closest("[data-work-mode]");
      if (wm) { state.work.mode = wm.getAttribute("data-work-mode"); saveWork(); render(); }
      return;
    }
    if (act === "work-day") {
      var wd = e.target.closest("[data-week]");
      if (!wd) return;
      var wk = +wd.getAttribute("data-week"), wdi = +wd.getAttribute("data-dow");
      state.work.weeks[wk][wdi] = state.work.weeks[wk][wdi] ? 0 : 1;
      saveWork();
      wd.classList.toggle("on", !!state.work.weeks[wk][wdi]);
      var wh = document.querySelector(".work-hint");
      if (wh) wh.textContent = workPreview(state.work);
      return;
    }
    if (act === "type-opt") {
      var to = e.target.closest("[data-type]");
      if (!to) return;
      var oid = to.getAttribute("data-type");
      var onNow = !optTypeOn(oid);
      typeSetOn(oid, onNow);
      to.classList.toggle("on", onNow);
      return;
    }
    if (act === "type-add") { openTypeDialog(null, function () { render(); }); return; }
    if (act === "type-edit") {
      var te = e.target.closest("[data-type]");
      openTypeDialog(te && te.getAttribute("data-type"), function () { render(); });
      return;
    }
    if (act === "type-unhide") {
      var tu = e.target.closest("[data-type]");
      if (tu) { typeHide(tu.getAttribute("data-type")); render(); }
      return;
    }
    if (act === "save-event") saveEvent();
    if (act === "del-event") { var db = e.target.closest("[data-id]"); deleteEvent(db && db.getAttribute("data-id")); }
    if (act === "edit-event") { var eb = e.target.closest("[data-id]"); openEventForm(state.day || null, eb && eb.getAttribute("data-id")); return; }
    if (act === "add-kid") { state.profile.children.push(""); render(); }
    if (act === "rm-kid") { state.profile.children.splice(+e.target.getAttribute("data-i"), 1); saveProfile(); }
    if (act === "save-profile") saveProfile();
    if (act === "toggle-bg") toggleBg(e.target.closest("[data-bg]").getAttribute("data-bg"));
    if (act === "install") { doInstall(); return; }
    if (act === "export-img") exportImage();
    if (act === "export-pdf") exportPdf();
    if (act === "export-docx") exportDocx();
    if (act === "export-print") window.print();
    if (act === "pick-prayer") {
      var pb = e.target.closest("[data-id]");
      state.prayerId = pb.getAttribute("data-id");
      render();
      return;
    }
    if (act === "cat") {
      state.prayerCat = e.target.closest("[data-cat]").getAttribute("data-cat");
      render();
      return;
    }
    if (act === "conv-today") {
      var tc = today();
      state.conv = { y: tc.y, m: tc.m, d: tc.d };
      state.convOut = { y: tc.y, m: tc.m, d: tc.d };
      render();
      return;
    }
    if (act === "convert") { convApply(); return; }
    if (act === "use-today") {
      var t2 = today();
      state.prayerDate = iso(t2.y, t2.m, t2.d);
      render();
    }
  }
  function onMainInput(e) {
    if (e.target.id === "pq") { state.q = e.target.value; renderListOnly(); return; }
  }
  function onMainChange(e) {
    if (e.target.id === "pq") { state.q = e.target.value; renderListOnly(); return; }
    if (e.target.id === "workAnchor") {
      var wv = e.target.value;
      if (/^\d{4}-\d{2}-\d{2}$/.test(wv)) {
        var wp = wv.split("-");
        state.work.anchor = mondayISO({ y: +wp[0], m: +wp[1], d: +wp[2] });
        saveWork();
        e.target.value = state.work.anchor;
        var wh = document.querySelector(".work-hint");
        if (wh) wh.textContent = workPreview(state.work);
      }
      return;
    }
    if (e.target.id === "convDay" || e.target.id === "convMonth" || e.target.id === "convYear") { convPick(); return; }
    if (e.target.id === "hbPick") {
      if (e.target.value) {
        openDay(e.target.value, true);
        var mp = document.getElementById("main"); if (mp) mp.scrollTop = 0;
      }
      return;
    }
    if (e.target.id === "pdate") { state.prayerDate = e.target.value; render(); }
    if (e.target.name === "anchor" || e.target.name === "repeat") return;
    if (e.target.dataset.field) {
      state.profile[e.target.dataset.field] = e.target.value;
    }
    if (e.target.dataset.kid != null) state.profile.children[+e.target.dataset.kid] = e.target.value;
  }
  function renderListOnly() {
    var box = document.getElementById("plist");
    if (!box) return;
    box.innerHTML = prayerList();
  }

  function move(delta) {
    if (state.mode === "year") state.y += delta;
    else {
      var n = shift(state.y, state.m, delta);
      state.y = n.y; state.m = n.m;
    }
    render();
  }

  var SCHOOL_PART_VI = {
    "Winter break": "Nghỉ đông", "Thanksgiving": "Lễ Tạ ơn", "Fall break": "Nghỉ thu", "Spring break": "Nghỉ xuân",
    "Teacher prep": "Chuẩn bị của giáo viên", "Inservice": "Tập huấn giáo viên", "no students": "nghỉ học sinh",
    "High school minimum day": "THPT", "Elementary minimum day": "Tiểu học", "District-wide minimum day": "Toàn quận",
    "Summer break": "Nghỉ hè", "office open": "văn phòng mở",
    "Closed to the public": "Đóng cửa với công chúng",
    "Labor Day": "Lễ Lao động", "Veterans Day": "Ngày Cựu chiến binh",
    "New Year's Day": "Tết Dương lịch", "Martin Luther King Jr. Day": "Ngày Martin Luther King Jr.",
    "Lincoln's Birthday (observed)": "Sinh nhật Lincoln (nghỉ bù)", "Washington's Birthday": "Sinh nhật Washington",
    "High school": "THPT", "Elementary": "Tiểu học",
    "end of 1st semester": "hết học kỳ 1", "end of 2nd semester": "hết học kỳ 2",
    "end of 3rd semester": "hết học kỳ 3", "end of 4th semester": "hết học kỳ 4",
    "Start of 1st trimester": "đầu tam cá nguyệt 1", "Start of 2nd trimester": "đầu tam cá nguyệt 2",
    "Start of 3rd trimester": "đầu tam cá nguyệt 3",
    "End of 1st trimester": "hết tam cá nguyệt 1", "End of 2nd trimester": "hết tam cá nguyệt 2",
    "End of 3rd trimester": "hết tam cá nguyệt 3"
  };
  function schoolKindDefault(info) {
    if (info.kind === "min") return tr("Minimum day", "Về sớm");
    if (info.kind === "closed") return tr("School closed", "Nghỉ học");
    if (info.kind === "summer") return tr("Summer break", "Nghỉ hè");
    if (info.kind === "prep") return tr("Teacher preparation day · no students", "Ngày chuẩn bị của giáo viên · nghỉ học sinh");
    if (info.kind === "inservice") return tr("Staff in-service day · no students", "Ngày tập huấn giáo viên · nghỉ học sinh");
    return "";
  }
  function schoolNote(info) {
    var n = (info && info.note ? info.note : "").trim();
    if (!n) return schoolKindDefault(info);
    if (!isVi()) return n;
    return n.split(" · ").map(function (part) { return SCHOOL_PART_VI[part] || part; }).join(" · ");
  }
  function schoolMonthDays(y, m) {
    var out = [], last = daysIn(y, m);
    for (var d = 1; d <= last; d++) {
      var info = S.lookup(iso(y, m, d));
      if (info && (info.off || info.kind === "min")) out.push({ d: d, info: info });
    }
    return out;
  }
  function openSchoolList() {
    var y = state.y, m = state.m;
    var list = schoolMonthDays(y, m);
    var off = list.filter(function (it) { return it.info.off; }).length;
    var early = list.length - off;
    var runs = [];
    list.forEach(function (it) {
      var early = it.info.kind === "min";
      var note = schoolNote(it.info);
      var last = runs[runs.length - 1];
      var join = false;
      if (last && last.early === early && last.note === note) {
        var gap = it.d - last.end;
        var lastDt = new Date(y, m - 1, last.end);
        join = (gap === 1) || (lastDt.getDay() === 5 && gap === 3);
      }
      if (join) { last.end = it.d; last.days++; }
      else runs.push({ start: it.d, end: it.d, early: early, note: note, days: 1 });
    });
    var rows = runs.map(function (r) {
      var kind = r.early ? "early" : "off";
      var startDt = new Date(y, m - 1, r.start);
      var dateHtml = r.days === 1
        ? esc(dowShort(startDt.getDay())) + "<small>" + pad(r.start) + "/" + pad(m) + "</small>"
        : esc(pad(r.start) + "–" + pad(r.end)) + "<small>" + r.days + " " + esc(tr(r.days === 1 ? "day" : "days", "ngày")) + "</small>";
      return '<button class="sl-row ' + kind + '" data-sdate="' + iso(y, m, r.start) + '">' +
        '<div class="sl-date">' + dateHtml + "</div>" +
        '<div class="sl-body"><span class="sl-badge">' + esc(kind === "early" ? tr("Early", "Về sớm") : tr("Off", "Nghỉ")) + "</span>" +
        '<div class="sl-note">' + esc(r.note) + "</div></div></button>";
    }).join("");
    var empty = tr("No days off or early dismissals in this month.", "Tháng này không có ngày nghỉ hoặc về sớm.");
    var meta = list.length ? '<div class="sl-counts">' +
      (off ? '<span class="c-off">' + off + " " + esc(tr(off === 1 ? "day off" : "days off", "ngày nghỉ")) + "</span>" : "") +
      (early ? '<span class="c-early">' + early + " " + esc(tr(early === 1 ? "early dismissal" : "early dismissals", "ngày về sớm")) + "</span>" : "") +
      "</div>" : "";
    var sheet = document.getElementById("sheet");
    sheet.hidden = false;
    sheet.innerHTML = '<div class="sheet school-sheet"><div class="grab"></div>' +
      '<div class="toolbar"><h2>' + esc(tr("School calendar", "Lịch học")) +
      '</h2><button class="iconbtn" id="slClose" aria-label="' + esc(tr("Close", "Đóng")) + '" title="' + esc(tr("Close", "Đóng")) + '" style="margin-left:auto">' + ico("close") + "</button></div>" +
      '<p class="sl-meta">' + esc(monthName(m) + " " + y) + " · " + esc(tr("days off & early dismissals", "ngày nghỉ & về sớm")) + "</p>" + meta +
      (list.length ? '<div class="school-list">' + rows + "</div>" : '<p class="sl-empty">' + esc(empty) + "</p>") + "</div>";
    var box = sheet.querySelector(".sheet");
    box.querySelector("#slClose").onclick = closeSheet;
    box.querySelectorAll("[data-sdate]").forEach(function (row) {
      row.onclick = function () { var id = row.getAttribute("data-sdate"); closeSheet(); openDay(id); };
    });
    sheet.onclick = function (e) { if (e.target.id === "sheet") closeSheet(); };
  }

  function pickDayBg() {
    var on = state.backgrounds.filter(function (b) { return state.prefs.bgOn.indexOf(b.id) >= 0; });
    if (!on.length) on = state.backgrounds.slice();
    if (!on.length) { state.dayBg = ""; return; }
    var pick = on[Math.floor(Math.random() * on.length)];
    var guard = 0;
    while (on.length > 1 && pick.id === state.dayBg && guard++ < 6) pick = on[Math.floor(Math.random() * on.length)];
    state.dayBg = pick.id;
  }
  function openDay(id, tear) {
    if (!id) return;
    if (tear) {
      var prev = document.querySelector(".hb-sheet");
      if (prev) state.dayGhost = prev.outerHTML.replace(/\sid="hbHerb"/g, "");
    }
    if (!state.day) {
      var mm0 = document.getElementById("main");
      dayOrigin = {
        y: state.y, m: state.m,
        mode: state.mode || "month",
        view: state.view || "cal",
        scroll: mm0 ? mm0.scrollTop : 0
      };
    }
    var changed = state.day !== id;
    state.day = id;
    var dp = id.split("-");
    state.y = +dp[0];
    state.m = +dp[1];
    state.ymFocus = state.m;
    state.view = "cal";
    state.sheet = null;
    document.getElementById("sheet").hidden = true;
    pickDayBg();
    render();
  }
  function closeDay() {
    if (!state.day) return;
    var o = dayOrigin;
    dayOrigin = null;
    state.day = null;
    if (o) {
      state.y = o.y; state.m = o.m;
      state.mode = o.mode || "month";
      state.view = o.view || "cal";
      state.ymFocus = o.m;
    } else {
      state.mode = "month";
      state.ymFocus = state.m;
    }
    render();
    if (o && o.scroll > 0) {
      var mm = document.getElementById("main");
      if (mm) mm.scrollTop = o.scroll;
    }
  }
  function stepDay(delta) {
    if (!state.day) return;
    var p = state.day.split("-");
    var dt = new Date(+p[0], +p[1] - 1, +p[2] + delta);
    openDay(iso(dt.getFullYear(), dt.getMonth() + 1, dt.getDate()), delta > 0);
    var mm = document.getElementById("main"); if (mm) mm.scrollTop = 0;
  }
  function closeSheet() {
    state.sheet = null;
    document.getElementById("sheet").hidden = true;
  }
  var MED_QUOTES = [
    { vi: "Lương y như từ mẫu.", en: "A good physician is like a loving mother.", by: "Hải Thượng Lãn Ông", byEn: "Hai Thuong Lan Ong" },
    { vi: "Đạo làm thuốc là một nhân thuật, lấy việc cứu mạng người làm trọng.", en: "The art of medicine is a humane art; saving lives comes first.", by: "Hải Thượng Lãn Ông", byEn: "Hai Thuong Lan Ong" },
    { vi: "Nam dược trị Nam nhân.", en: "Vietnamese medicine for the Vietnamese people.", by: "Tuệ Tĩnh", byEn: "Tue Tinh" },
    { vi: "Trước hết, đừng làm hại người bệnh.", en: "First, do no harm.", by: "Hippocrates", byEn: "Hippocrates" },
    { vi: "Cuộc đời ngắn ngủi, nghệ thuật dài lâu, cơ hội thoáng qua, kinh nghiệm dễ sai, phán đoán khó khăn.", en: "Life is short, the art long, opportunity fleeting, experience perilous, judgment difficult.", by: "Hippocrates", byEn: "Hippocrates" },
    { vi: "Y học là khoa học của sự bất định và nghệ thuật của xác suất.", en: "Medicine is a science of uncertainty and an art of probability.", by: "William Osler", byEn: "William Osler" },
    { vi: "Thầy thuốc giỏi chữa bệnh; thầy thuốc vĩ đại chữa người bệnh.", en: "The good physician treats the disease; the great physician treats the patient who has the disease.", by: "William Osler", byEn: "William Osler" },
    { vi: "Y học không chỉ là khoa học, mà còn là nghệ thuật.", en: "Medicine is not only a science; it is also an art.", by: "Avicenna", byEn: "Avicenna" }
  ];
  function dayHTML() {
    var id = state.day;
    if (!id) return "";
    var p = id.split("-"), y = +p[0], m = +p[1], d = +p[2];
    var dt = new Date(y, m - 1, d);
    var lun = lunOf(y, m, d);
    var hol = holsOf(y, m, d, lun);
    var ev = eventsOn(y, m, d, lun);
    var bday = ev.some(function (e) { return e.type === "birthday"; });
    var bdays = ev.filter(function (e) { return e.type === "birthday"; });
    var bdayImg = "";
    for (var bi = 0; bi < bdays.length; bi++) {
      if (bdays[bi].image) { bdayImg = evImg(bdays[bi]); break; }
    }
    var hi = HB.info(dt);
    var idx = HB.herbIndex(d, m);
    var hvn = HB.herbs[idx], hen = HB.herbsEn[idx] || hvn;
    var herbName = isVi() ? hvn.name : hen.name;
    var herbAlias = isVi() ? "" : hvn.name;
    var hPart = isVi() ? hvn.part : hen.part;
    var hTaste = isVi() ? hvn.taste : hen.taste;
    var hUse = isVi() ? hvn.use : hen.use;
    var hHow = isVi() ? hvn.how : hen.how;
    var hWarn = isVi() ? hvn.warn : hen.warn;
    var hL = hi.L;
    var starName = isVi() ? HB.STAR[hi.star] : ((HI18.stars && HI18.stars[HB.STAR[hi.star]]) || HB.STAR[hi.star]);
    var tietName = isVi() ? HB.TIET[hi.term] : ((HI18.tiets && HI18.tiets[HB.TIET[hi.term]]) || HB.TIET[hi.term]);
    var trucName = isVi() ? hi.truc : ((HI18.trics && HI18.trics[hi.truc]) || hi.truc);
    var tuName = isVi() ? hi.tu : ((HI18.tus && HI18.tus[hi.tu]) || hi.tu);
    var napamName = isVi() ? hi.napam : ((HI18.napams && HI18.napams[hi.napam]) || hi.napam);
    var canChi = HB.CAN[hi.can] + " " + HB.CHI[hi.chi];
    var monChi = HB.CAN[hi.mcan] + " " + HB.CHI[hi.mchi];
    var yCan = mod10(hL.y + 6), yChi = mod12(hL.y + 8);
    var yearCC = HB.CAN[yCan] + " " + HB.CHI[yChi];
    var canChiEnStr = canChiEn(hi.can, hi.chi);
    var monChiEnStr = canChiEn(hi.mcan, hi.mchi);
    var yearEnStr = canChiEn(yCan, yChi);
    var bg = state.dayBg ? bgUrl(state.dayBg) : "";
    var bgStyle = bg ? ' style="background-image:url(\'' + esc(bg.replace(/'/g, "%27")) + '\')"' : "";
    var feasts = hi.feasts.map(function (f) { return '<span class="day-feast">' + esc(feastName(f)) + "</span>"; }).join("");
    var school = state.student ? S.lookup(id) : null;
    var badges = "";
    if (school && (school.off || school.kind === "min")) {
      badges += '<span class="day-badge ' + (school.kind === "min" ? "early" : "off") + '">' + esc(school.kind === "min" ? tr("Early dismissal", "Về sớm") : tr("School closed", "Nghỉ học")) + "</span>";
    }
    var sceneFeastNames = hi.feasts.map(function (f) { return feastName(f); });
    var extraHols = hol.filter(function (h) { return sceneFeastNames.indexOf(holName(h.name)) < 0; });
    extraHols.forEach(function (h) { badges += '<span class="day-badge hol">' + esc(holName(h.name)) + "</span>"; });
    if (bdays.length) {
      badges += '<span class="day-badge bday">' + ico("cake") + esc(bdays.map(function (x) { return x.title; }).join(" · ")) + "</span>";
    }
    var clash = isVi() ? HB.CHI[(hi.chi + 6) % 12] : ((HI18.chi && HI18.chi[HB.CHI[(hi.chi + 6) % 12]]) || HB.CHI[(hi.chi + 6) % 12]);
    var hyDir = isVi() ? HB.HY[hi.can % 5] : dirEn(HB.HY[hi.can % 5]);
    var taiDir = isVi() ? HB.TAI[hi.can] : dirEn(HB.TAI[hi.can]);
    var medQ = MED_QUOTES[((hi.j % MED_QUOTES.length) + MED_QUOTES.length) % MED_QUOTES.length];
    var medQText = isVi() ? medQ.vi : medQ.en;
    var medQBy = isVi() ? medQ.by : medQ.byEn;
    var evCard = "";
    (function () {
      var rows = ev.map(function (item) {
        var t = EV_TYPES[item.type] ? item.type : "other";
        var meta = evTypeName(t);
        var isB = t === "birthday";
        var sub = item.note || [
          item.repeat === "yearly" ? tr("Every year", "Hằng năm") : tr("Once", "Một lần"),
          item.anchor === "lunar" ? tr("Lunar date", "Âm lịch") : ""
        ].filter(Boolean).join(" · ");
        return '<button class="de-row t-' + t + (isB ? " is-bday" : "") + '" data-act="edit-event" data-id="' + item.id + '">' +
          (isB && item.image
            ? '<span class="de-ico de-photo"><img src="' + esc(evImg(item)) + '" alt=""></span>'
            : '<span class="de-ico">' + evIco(t, "sm") + '</span>') +
          '<span class="de-main"><b>' + esc(item.title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : "") + '</span>' +
          '<span class="de-tag">' + esc(meta) + '</span>' +
          '<span class="de-pen" aria-hidden="true">' + ico("pencil") + '</span>' +
          '</button>';
      }).join("");
      evCard = '<section class="day-events' + (ev.length ? "" : " is-empty") + '">' +
        (ev.length
          ? '<div class="de-head"><span class="de-k">' + esc(tr("TODAY'S EVENTS", "SỰ KIỆN HÔM NAY")) + '</span>' +
            '<span class="de-n">' + ev.length + '</span>' +
            '<button class="de-add" data-act="add-event" aria-label="' + esc(tr("Add an event", "Thêm sự kiện")) + '" title="' + esc(tr("Add an event", "Thêm sự kiện")) + '">' + ico("plus") + '</button></div>' +
            '<div class="de-list">' + rows + '</div>'
          : '<button class="de-empty" data-act="add-event">' + ico("plus") + esc(tr("Add an event", "Thêm sự kiện")) + '</button>') +
        '</section>';
    })();
    var herbPhoto = hvn.photo || hen.photo || "";
    var artHtml = herbPhoto
      ? '<img src="' + esc(herbPhoto) + '" alt="' + esc(herbName) + '">'
      : '<svg viewBox="30 0 260 250" role="img" aria-label="' + esc(tr("Illustration of ", "Hình minh hoạ cây ") + herbName) + '">' + HB.draw(hvn, idx) + "</svg>";
    var lunarLine = tr("Lunar ", "Âm lịch ") + hL.d + " · " +
      (hL.m === 1 ? tr("month 1", "tháng Giêng") : hL.m === 12 ? tr("month 12", "tháng Chạp") : tr("month ", "tháng ") + hL.m) +
      (hL.leap ? (isVi() ? " nhuận" : " leap") : "") + " · " + yearCC;
    var bdayMedal = (bdays.length && !bdayImg)
      ? '<span class="bd-medal">' + ico("cake") + '</span>'
      : "";
    var bdayPhoto = bdayImg
      ? '<span class="bd-photo" style="background-image:url(\'' + esc(bdayImg.replace(/'/g, "%27")) + '\')"></span><span class="bd-veil"></span>'
      : "";
    return '<div class="day-page">' +
      '<div class="day-sheet' + (hi.red ? " day-red" : "") + '"' + bgStyle + '>' +
        '<div class="day-veil"></div>' +
        '<div class="day-layout">' +
          '<header class="day-head' + (bday ? " has-bday" : "") + (bdayImg ? " has-photo" : "") + '">' +
            bdayPhoto +
            '<div class="day-topline"><span class="day-month">' + esc(tr("Month ", "Tháng ") + m + " · " + y) + '</span><span class="day-lunarline">' + esc(lunarLine) + '</span>' +
              '<button class="day-close" data-act="close-day" aria-label="' + esc(tr("Close", "Đóng")) + '" title="' + esc(tr("Back to the calendar", "Về lịch")) + '">' + ico("close") + "</button></div>" +
            (bday ? '<span class="bday-spark day-bday-spark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' : "") +
            '<div class="day-daterow' + (bdayMedal ? " has-medal" : "") + '">' +
              '<div class="day-number">' + d + '</div>' +
              '<div class="day-datecopy">' +
                '<h1 class="day-weekday">' + esc(dowName(dt.getDay())) + '</h1>' +
                '<p class="day-canchi">' + esc(tr("Day " + canChi, "Ngày " + canChi)) + ' · ' + esc(tr("Month " + monChi, "Tháng " + monChi)) + '</p>' +
                '<p class="day-meta">' + esc(hi.good ? tr("Auspicious day", "Hoàng đạo") : tr("Inauspicious day", "Hắc đạo")) + ' · ' + esc(tr("Star ", "Sao ") + starName) + ' · ' + esc((isVi() ? (hi.newTerm ? "Tiết " : "Đang tiết ") : (hi.newTerm ? "Term begins: " : "Solar term: ")) + tietName) + '</p>' +
                (feasts ? '<div class="day-feasts">' + feasts + '</div>' : "") +
                (badges ? '<div class="day-badges">' + badges + '</div>' : "") +
              '</div>' +
              bdayMedal +
            '</div>' +
          '</header>' +
          evCard +
          '<div class="day-gap" aria-hidden="true"></div>' +
          '<section class="day-quote">' +
            '<span class="dq-mark" aria-hidden="true">“</span>' +
            '<p class="dq-text">' + esc(medQText) + '</p>' +
            '<span class="dq-by">— ' + esc(medQBy) + '</span>' +
          '</section>' +
          '<section class="hg-frame">' +
            '<div class="hg-art"><div class="hg-medal">' + artHtml + '</div></div>' +
            '<div class="hg-body">' +
              '<span class="hg-kicker">' + esc(tr("HERB OF THE DAY", "CÂY THUỐC HÔM NAY")) + '</span>' +
              '<h2>' + esc(herbName) + '</h2>' +
              (herbAlias ? '<p class="hg-alias">' + esc(herbAlias) + '</p>' : "") +
              '<p class="hg-latin">' + esc(hvn.latin) + '</p>' +
              '<p class="hg-use"><b>' + esc(tr("Uses", "Công dụng")) + '</b> ' + esc(hUse) + '</p>' +
              '<div class="hg-chips"><span>' + esc(hPart) + '</span><span>' + esc(hTaste) + '</span><span>' + esc(hHow) + '</span></div>' +
            '</div>' +
          '</section>' +
          '<footer class="day-foot">' +
            '<div class="day-footrow">' +
              '<div class="day-almanac"><span>' + esc(tr("Almanac", "Xem ngày")) + '</span><b>' + esc(trucName) + '</b><i>' + esc(napamName) + '</i><i>' + esc(tr("Clash ", "Xung ") + clash) + '</i><i>' + esc(tr("Joy ", "Hỷ ") + hyDir) + '</i><i>' + esc(tr("Wealth ", "Tài ") + taiDir) + '</i></div>' +
              '<span class="day-brand">Lịch Gia Đình</span>' +
            '</div>' +
          '</footer>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function openEventForm(dateId, eventId) {
    var ev = eventId ? state.events.filter(function (x) { return x.id === eventId; })[0] : null;
    evBack = state.day || "";
    var parts = (dateId || iso(state.y, state.m, 1)).split("-");
    var lun = lunOf(+parts[0], +parts[1], +parts[2]);
    var anchor = ev ? ev.anchor : "solar";
    var month = ev ? ev.month : (anchor === "lunar" ? lun.month : +parts[1]);
    var day = ev ? ev.day : (anchor === "lunar" ? lun.day : +parts[2]);
    state.sheet = "form";
    var sheet = document.getElementById("sheet");
    sheet.hidden = false;
    var whenHtml = "";
    if (!ev) {
      var wp = [+parts[0], +parts[1], +parts[2]];
      var wd = new Date(wp[0], wp[1] - 1, wp[2]);
      whenHtml = '<p class="ev-form-date">' + esc(dowName(wd.getDay()) + " · " + pad(wp[2]) + "/" + pad(wp[1]) + "/" + wp[0]) +
        " · " + esc((isVi() ? "Âm lịch " : "Lunar ") + lun.day + "/" + lun.month) + "</p>";
    }
    var typeChips = typeChipHTML(ev ? ev.type : "");
    sheet.innerHTML = '<div class="sheet"><div class="grab"></div><h2>' + (ev ? tr("Edit event", "Sửa sự kiện") : tr("Event", "Sự kiện")) +
      "</h2>" + whenHtml + '<label class="fld">' + esc(tr("Name", "Tên")) + '</label><input id="evTitle" value="' + esc(ev ? ev.title : "") + '">' +
      '<label class="fld">' + esc(tr("Note", "Ghi chú")) + '</label><textarea id="evNote">' + esc(ev ? ev.note : "") + "</textarea>" +
      '<label class="fld">' + esc(tr("Kind", "Loại sự kiện")) + '</label><div class="evtypes" id="evTypes">' + typeChips + "</div>" +
      '<div class="seg" style="margin-top:10px"><button type="button" data-anchor="solar" class="' + (anchor === "solar" ? "on" : "") +
      '">' + esc(tr("Solar", "Dương lịch")) + '</button><button type="button" data-anchor="lunar" class="' + (anchor === "lunar" ? "on" : "") + '">' + esc(tr("Lunar", "Âm lịch")) + '</button></div>' +
      '<div class="row3"><div><label class="fld">' + esc(tr("Day", "Ngày")) + '</label><input id="evDay" type="number" min="1" max="31" value="' + day +
      '"></div><div><label class="fld">' + esc(tr("Month", "Tháng")) + '</label><input id="evMonth" type="number" min="1" max="12" value="' + month +
      '"></div><div><label class="fld">' + esc(tr("Year", "Năm")) + '</label><input id="evYear" type="number" placeholder="' + esc(tr("any year", "mọi năm")) + '" value="' +
      (ev && ev.year ? ev.year : (ev ? "" : parts[0])) + '"></div></div>' +
      '<label class="check"><input id="evLeap" type="checkbox"' + (ev && ev.leap ? " checked" : "") + ">" + esc(tr("Leap month", "Tháng nhuận")) + '</label>' +
      '<div class="seg"><button type="button" data-repeat="yearly" class="' + (!ev || ev.repeat === "yearly" ? "on" : "") +
      '">' + esc(tr("Yearly", "Hằng năm")) + '</button><button type="button" data-repeat="once" class="' + (ev && ev.repeat === "once" ? "on" : "") + '">' + esc(tr("Once", "Một lần")) + '</button></div>' +
      '<label class="fld">' + esc(tr("Thumbnail", "Hình nhỏ")) + '</label><label class="filebtn icononly" aria-label="' + esc(tr("Choose a small image", "Chọn hình nhỏ")) + '" title="' + esc(tr("Choose a small image", "Chọn hình nhỏ")) + '">' + ico("image") + '<input id="evImg" type="file" accept="image/*"></label>' +
      '<div class="actions"><button class="primary icononly" id="evSave" aria-label="' + esc(tr("Save", "Lưu")) + '" title="' + esc(tr("Save", "Lưu")) + '">' + ico("check") + '</button>' +
      (ev ? '<button class="ghost icononly" id="evDel" aria-label="' + esc(tr("Delete", "Xóa")) + '" title="' + esc(tr("Delete", "Xóa")) + '">' + ico("trash") + '</button>' : "") +
      '<button class="ghost icononly" id="evCancel" aria-label="' + esc(tr("Close", "Đóng")) + '" title="' + esc(tr("Close", "Đóng")) + '">' + ico("close") + '</button></div></div>';
    var box = sheet.querySelector(".sheet");
    box.querySelectorAll("[data-anchor]").forEach(function (b) {
      b.onclick = function () {
        box.querySelectorAll("[data-anchor]").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
      };
    });
    box.querySelectorAll("[data-repeat]").forEach(function (b) {
      b.onclick = function () {
        box.querySelectorAll("[data-repeat]").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
      };
    });
    var typeBox = box.querySelector("#evTypes");
    function bindTypes() {
      typeBox.querySelectorAll("[data-evtype]").forEach(function (b) {
        b.onclick = function () {
          var was = b.classList.contains("on");
          typeBox.querySelectorAll("[data-evtype]").forEach(function (x) { x.classList.remove("on"); });
          if (!was) b.classList.add("on");
        };
      });
      var add = typeBox.querySelector("[data-evtype-add]");
      if (add) add.onclick = function () {
        openTypeDialog(null, function (id) {
          if (!id) return;
          typeBox.innerHTML = typeChipHTML(id);
          bindTypes();
        });
      };
    }
    bindTypes();
    sheet.querySelector("#evCancel").onclick = function () { if (evBack) { var cb = evBack; evBack = ""; openDay(cb); } else closeSheet(); };
    sheet.querySelector("#evSave").onclick = function () { saveEvent(ev && ev.id, dateId); };
    var del = sheet.querySelector("#evDel");
    if (del) del.onclick = function () { deleteEvent(ev.id); };
    sheet.onclick = function (e) { if (e.target.id === "sheet") closeSheet(); };
  }

  function fileToJpeg(file) {
    return new Promise(function (resolve) {
      if (!file) { resolve(""); return; }
      var img = new Image();
      img.onload = function () {
        var max = 640, w = img.width, h = img.height, s = Math.min(1, max / Math.max(w, h));
        var c = document.createElement("canvas");
        c.width = Math.round(w * s); c.height = Math.round(h * s);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.82));
      };
      img.src = URL.createObjectURL(file);
    });
  }
  function saveEvent(id, backDate) {
    var box = document.querySelector(".sheet");
    var anchorBtn = box.querySelector("[data-anchor].on");
    var repeatBtn = box.querySelector("[data-repeat].on");
    var typeBtn = box.querySelector("[data-evtype].on");
    var body = {
      title: box.querySelector("#evTitle").value.trim() || tr("Event", "Sự kiện"),
      note: box.querySelector("#evNote").value.trim(),
      type: typeBtn ? typeBtn.getAttribute("data-evtype") : "",
      anchor: anchorBtn ? anchorBtn.getAttribute("data-anchor") : "solar",
      day: +box.querySelector("#evDay").value,
      month: +box.querySelector("#evMonth").value,
      year: box.querySelector("#evYear").value ? +box.querySelector("#evYear").value : null,
      leap: box.querySelector("#evLeap").checked,
      repeat: repeatBtn ? repeatBtn.getAttribute("data-repeat") : "yearly"
    };
    var file = box.querySelector("#evImg").files[0];
    fileToJpeg(file).then(function (dataUrl) {
      if (!serverOn) {
        var ev = {
          id: id || ("e" + Date.now().toString(36)),
          title: body.title, note: body.note, anchor: body.anchor,
          type: body.type,
          day: body.day, month: body.month, year: body.year,
          leap: body.leap, repeat: body.repeat,
          image: dataUrl || ((state.events.filter(function (x) { return x.id === id; })[0] || {}).image || "")
        };
        state.events = state.events.filter(function (x) { return x.id !== ev.id; }).concat(ev);
        saveStore({ events: state.events });
        return state.events;
      }
      if (dataUrl) body.imageData = dataUrl;
      var req = id
        ? api("/api/events/" + id, { method: "PUT", body: body })
        : api("/api/events", { method: "POST", body: body });
      return req.then(function () { return api("/api/events"); });
    }).then(function (list) {
      state.events = list;
      if (evBack) { var bd = evBack; evBack = ""; openDay(bd); }
      else { closeSheet(); render(); }
    }).catch(function (err) { alert(err.message || tr("Could not save", "Không lưu được")); });
  }
  function deleteEvent(id) {
    if (!serverOn) {
      state.events = state.events.filter(function (x) { return x.id !== id; });
      saveStore({ events: state.events });
      closeSheet();
      render();
      return;
    }
    api("/api/events/" + id, { method: "DELETE" }).then(function (list) {
      state.events = list;
      closeSheet();
      render();
    });
  }

  /* ---- converter: pick a solar date, press Convert, read the lunar date ---- */
  /* ---- converter: pick a solar day / month / year; the lunar date updates at once ---- */
  function convPageHTML() {
    if (!state.conv) { var t = today(); state.conv = { y: t.y, m: t.m, d: t.d }; }
    if (!state.convOut) state.convOut = { y: state.conv.y, m: state.conv.m, d: state.conv.d };
    var c = state.conv;
    var maxD = daysIn(c.y, c.m);
    var dayOpts = "";
    for (var i = 1; i <= maxD; i++) dayOpts += '<option value="' + i + '"' + (i === c.d ? " selected" : "") + ">" + pad(i) + "</option>";
    var monthOpts = "";
    for (var mm = 1; mm <= 12; mm++) monthOpts += '<option value="' + mm + '"' + (mm === c.m ? " selected" : "") + ">" + esc(monthName(mm)) + "</option>";
    var yearOpts = "";
    for (var yy = 1900; yy <= 2100; yy++) yearOpts += '<option value="' + yy + '"' + (yy === c.y ? " selected" : "") + ">" + yy + "</option>";
    var wd = dowName(new Date(c.y, c.m - 1, c.d).getDay()) + " · " + pad(c.d) + "/" + pad(c.m) + "/" + c.y;
    return '<div class="page-shell conv-page">' + ornTitle(tr("SOLAR – LUNAR CONVERTER", "ĐỔI NGÀY ÂM - DƯƠNG")) +
      '<div class="conv-stack">' +
        '<div class="conv-card conv-solar-card">' +
          '<div class="conv-solar-head">' +
            '<span class="conv-ico">' + ico("cal") + "</span>" +
            '<div class="conv-body"><span class="conv-label">' + esc(tr("Solar date", "Dương lịch")) + '</span><b class="conv-value" id="convWeekday">' + esc(wd) + "</b></div>" +
            '<button class="ghost icononly conv-today" data-act="conv-today" aria-label="' + esc(tr("Today", "Hôm nay")) + '" title="' + esc(tr("Today", "Hôm nay")) + '">' + ico("today") + "</button>" +
          "</div>" +
          '<div class="conv-pick">' +
            '<label class="conv-sel"><span>' + esc(tr("Day", "Ngày")) + '</span><select id="convDay" aria-label="' + esc(tr("Solar day", "Ngày dương lịch")) + '">' + dayOpts + "</select></label>" +
            '<label class="conv-sel"><span>' + esc(tr("Month", "Tháng")) + '</span><select id="convMonth" aria-label="' + esc(tr("Solar month", "Tháng dương lịch")) + '">' + monthOpts + "</select></label>" +
            '<label class="conv-sel"><span>' + esc(tr("Year", "Năm")) + '</span><select id="convYear" aria-label="' + esc(tr("Solar year", "Năm dương lịch")) + '">' + yearOpts + "</select></label>" +
          "</div>" +
        "</div>" +
        '<div class="conv-swap" aria-hidden="true"><i>' + ico("right") + "</i></div>" +
        '<div id="convResult"></div>' +
        '<p class="conv-note">' + esc(tr("Vietnam calendar · UTC+7 · date only", "Lịch Việt Nam · UTC+7 · chỉ theo ngày")) + "</p>" +
      "</div></div>";
  }
  function convPaintResult() {
    var c = state.convOut || state.conv;
    if (!c) return;
    var lun = L.solarToLunarCached(c.d, c.m, c.y);
    var cc = L.dayCanChi(lun.jd);
    var mc = L.monthCanChi(lun.month, lun.year);
    var yc = L.yearCanChi(lun.year);
    var tiet = L.tietKhi(c.d, c.m, c.y);
    var huong = L.huongOf(cc.can);
    var box = document.getElementById("convResult");
    if (!box) return;
    var lines, monthLabel, dayLabel, monthCellLabel, yearCellLabel, lunarMonthName;
    lunarMonthName = L.monthLabel(lun.month, lun.leap);
    var lname = lunarMonthName.charAt(0).toUpperCase() + lunarMonthName.slice(1);
    if (isVi()) {
      dayLabel = "Ngày";
      monthCellLabel = lun.leap ? "Tháng nhuận" : "Tháng";
      yearCellLabel = "Năm " + lun.year;
      monthLabel = "Tháng " + lun.month + " · " + lname + (lun.leap ? " nhuận" : "");
      lines = "<p>Ngày " + esc(cc.text) + ", Tháng " + esc(mc.text) + "</p>" +
        "<p>Tiết " + esc(tiet.name) + " - Hướng " + esc(huong) + "</p>";
    } else {
      dayLabel = "Day";
      monthCellLabel = lun.leap ? "Month · leap" : "Month";
      yearCellLabel = "Year " + lun.year;
      monthLabel = "Lunar month " + lun.month + (lun.leap ? " (leap)" : "") + " · " + lname;
      lines = "<p>Day " + esc(cc.text) + " (" + esc(canChiEn(cc.can, cc.chi)) + ") · Month " + esc(mc.text) + " (" + esc(canChiEn(mc.can, mc.chi)) + ")</p>" +
        "<p>Solar term " + esc(tietEn(tiet.name)) + " · Direction " + esc(dirEn(huong)) + "</p>";
    }
    box.innerHTML = '<div class="conv-res-card">' +
      '<div class="conv-res-head"><span class="conv-ico">' + ico("cal") + "</span>" +
        '<div class="conv-body"><span class="conv-label">' + esc(tr("Lunar date", "Âm lịch")) + '</span><div class="conv-weekday">' + esc(monthLabel) + "</div></div>" +
      "</div>" +
      '<div class="conv-lgrid">' +
        '<div class="conv-lcell"><b>' + lun.day + '</b><span>' + esc(dayLabel) + "</span></div>" +
        '<div class="conv-lcell"><b>' + lun.month + '</b><span>' + esc(monthCellLabel) + "</span></div>" +
        '<div class="conv-lcell year"><b>' + esc(yc.text) + '</b><span>' + esc(yearCellLabel) + "</span></div>" +
      "</div>" +
      '<div class="conv-lines">' + lines + "</div>" +
    "</div>";
  }
  function initConv() {
    if (!state.conv) { var t = today(); state.conv = { y: t.y, m: t.m, d: t.d }; }
    if (!state.convOut) state.convOut = { y: state.conv.y, m: state.conv.m, d: state.conv.d };
    convPaintResult();
  }
  function rebuildConvDays(yy, mm, dd) {
    var d = document.getElementById("convDay");
    if (!d) return dd;
    var max = daysIn(yy, mm);
    if (d.options.length !== max) {
      var html = "";
      for (var i = 1; i <= max; i++) html += '<option value="' + i + '"' + (i === dd ? " selected" : "") + ">" + pad(i) + "</option>";
      d.innerHTML = html;
    }
    if (dd > max) { dd = max; d.value = String(dd); }
    return dd;
  }
  function convPick() {
    var d = document.getElementById("convDay"), m = document.getElementById("convMonth"), y = document.getElementById("convYear");
    if (!d || !m || !y) return;
    var yy = +y.value, mm = +m.value, dd = +d.value;
    dd = rebuildConvDays(yy, mm, dd);
    state.conv = { y: yy, m: mm, d: dd };
    state.convOut = { y: yy, m: mm, d: dd };
    var wk = document.getElementById("convWeekday");
    if (wk) wk.textContent = dowName(new Date(yy, mm - 1, dd).getDay()) + " · " + pad(dd) + "/" + pad(mm) + "/" + yy;
    convPaintResult();
  }
  function convApply() { convPick(); }
  window.__conv = {
    set: function (y, m, d) {
      state.conv = { y: y, m: m, d: d };
      state.convOut = { y: y, m: m, d: d };
      if (state.view === "convert") { render(); }
    },
    apply: convPick
  };

  function prayerHTML() {
    if (!state.prayerId) {
      var cats = [
        ["le-tet", tr("Festivals & Tết", "Lễ Tết")],
        ["mung-ram", tr("1st & 15th", "Mùng 1 & Rằm")],
        ["gia-tien", tr("Ancestors", "Gia Tiên")],
        ["than-tai", tr("Wealth God", "Thần Tài")],
        ["khac", tr("Everyday", "Thường ngày")]
      ];
      return '<div class="page-shell prayer-page">' +
        ornTitle(tr("TRADITIONAL PRAYERS", "VĂN KHẤN CỔ TRUYỀN")) +
        '<div class="prayer-search">' + ico("search") +
        '<input id="pq" type="search" placeholder="' + esc(tr("Search prayers...", "Tìm kiếm bài văn khấn...")) + '" value="' + esc(state.q) + '"></div>' +
        '<div class="prayer-chips">' + cats.map(function (c) {
          return '<button class="prayer-chip' + (state.prayerCat === c[0] ? " on" : "") + '" data-act="cat" data-cat="' + c[0] + '">' + esc(c[1]) + "</button>";
        }).join("") + '</div>' +
        '<div id="plist" class="prayer-list">' + prayerList() + "</div></div>";
    }
    var item = V.items.filter(function (it) { return it.id === state.prayerId; })[0];
    var filled = filledPrayer();
    var title = prayerTitle(item);
    var tools = '<div class="read-tools no-print" aria-label="' + esc(tr("Export and print", "Xuất file và in")) + '">' +
      '<button class="rtool" data-act="export-pdf" aria-label="PDF" title="PDF">' + ico("pdf") + '</button>' +
      '<button class="rtool" data-act="export-docx" aria-label="Word" title="Word">' + ico("doc") + '</button>' +
      '<button class="rtool" data-act="export-img" aria-label="' + esc(tr("Image", "Ảnh")) + '" title="' + esc(tr("Image", "Ảnh")) + '">' + ico("image") + '</button>' +
      '<button class="rtool" data-act="export-print" aria-label="' + esc(tr("Print", "In")) + '" title="' + esc(tr("Print", "In")) + '">' + ico("print") + '</button>' +
      '</div>';
    return '<div class="page prayer-detail">' +
      '<section class="panel prayer-top">' +
      '<div class="toolbar"><button class="iconbtn" data-act="back-prayer" aria-label="' + esc(tr("List", "Danh sách")) + '">' + ico("left") + '</button><h2>' + esc(title) + '</h2></div>' +
      prayerDateBar() +
      (filled.missing ? '<p class="muted">' + esc(tr("No family names yet. Fill them in Settings.", "Chưa có tên. Vào Cài đặt để điền.")) + "</p>" : "") +
      '</section>' +
      '<article class="read">' + tools +
      '<p class="kicker">' + esc(tr("PRAYER", "VĂN KHẤN")) + '</p><h3>' + esc(title) + "</h3>" +
      (isVi() ? "" : '<p class="read-vi" style="margin-top:-6px;font-style:italic;text-align:center;font-size:13px;color:#6a5d43">' + esc(item.title) + "</p>") +
      '<p class="when">' + esc(isVi() ? filled.whenLine : filled.whenLineEn) +
      '</p><div class="read-body">' + esc(filled.text) + '</div><div class="sign"><span>' + esc(filled.place) + '</span><b>' + esc(tr("Petitioner", "Tín chủ")) + '</b><span>' + esc(filled.names) + '</span></div></article></div>';
  }
  /* iOS-style: drag the prayer page to the right to go back to the list */
  function bindPrayerSwipe() {
    var page = document.querySelector(".prayer-detail");
    var main = document.getElementById("main");
    if (!page || !main) return;
    var hint = document.createElement("span");
    hint.className = "pd-hint no-print";
    hint.setAttribute("aria-hidden", "true");
    hint.innerHTML = ico("left") + "<b>" + esc(tr("List", "Danh sách")) + "</b>";
    main.insertBefore(hint, page);
    var x0 = 0, y0 = 0, dx = 0, on = false, axis = 0, pid = null;
    function settle() {
      page.classList.remove("swiping");
      page.style.transition = "transform .26s cubic-bezier(.22,.7,.3,1), opacity .26s ease";
      page.style.transform = "";
      page.style.opacity = "";
      hint.style.opacity = "0";
      setTimeout(function () { page.style.transition = ""; }, 300);
    }
    page.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" || state.sheet) return;
      if (e.button && e.button !== 0) return;
      on = true; axis = 0; dx = 0; pid = e.pointerId;
      x0 = e.clientX; y0 = e.clientY;
      page.style.transition = "none";
    });
    page.addEventListener("pointermove", function (e) {
      if (!on || e.pointerId !== pid) return;
      var mx = e.clientX - x0, my = e.clientY - y0;
      if (!axis) {
        if (Math.abs(mx) < 10 && Math.abs(my) < 10) return;
        if (Math.abs(my) >= Math.abs(mx)) { on = false; page.style.transition = ""; return; }
        axis = mx > 0 ? 1 : -1;
        if (axis < 0) { on = false; page.style.transition = ""; return; }
        page.classList.add("swiping");
        try { page.setPointerCapture(e.pointerId); } catch (err) { }
      }
      dx = Math.max(0, mx);
      var k = Math.min(1, dx / 170);
      page.style.transform = "translateX(" + (dx * .94) + "px)";
      page.style.opacity = String(1 - k * .28);
      hint.style.opacity = String(Math.min(1, k * 1.25));
    });
    function end(e) {
      if (!on || (e && e.pointerId !== pid)) return;
      on = false;
      if (axis <= 0) { page.style.transition = ""; return; }
      if (dx > 92) {
        page.style.transition = "transform .22s ease, opacity .22s ease";
        page.style.transform = "translateX(104%)";
        page.style.opacity = "0";
        setTimeout(function () { state.prayerId = null; render(); }, 170);
      } else {
        settle();
      }
    }
    page.addEventListener("pointerup", end);
    page.addEventListener("pointercancel", end);
  }
  function prayerDateBar() {    var p = state.prayerDate.split("-"), y = +p[0], m = +p[1], d = +p[2];
    var dt = new Date(y, m - 1, d);
    var lun = lunOf(y, m, d);
    var solar = dowShort(dt.getDay()) + " · " + d + "." + m + "." + y;
    var lunar = (isVi() ? "ÂL " : "Lunar ") + lun.day + "." + lun.month +
      (lun.leap ? (isVi() ? " nhuận" : " leap") : "") + " · " + L.yearCanChi(lun.year).text;
    return '<div class="prayer-datebar" data-act="open-pdate" role="button" tabindex="0" aria-label="' +
      esc(tr("Choose the ceremony date", "Chọn ngày làm lễ")) + '">' +
      '<span class="pdb-ico">' + ico("cal") + '</span>' +
      '<span class="pdb-label">' + esc(tr("Ceremony date", "Ngày làm lễ")) + '</span>' +
      '<b class="pdb-solar">' + esc(solar) + '</b>' +
      '<span class="pdb-lunar">' + esc(lunar) + '</span>' +
      '<button class="pdb-today" data-act="use-today" aria-label="' + esc(tr("Today", "Hôm nay")) + '" title="' + esc(tr("Today", "Hôm nay")) + '">' + ico("today") + '</button>' +
      '</div>';
  }
  function openPrayerDateSheet() {
    var p = state.prayerDate.split("-");
    state.prayerPick = { y: +p[0], m: +p[1] };
    state.sheet = "pdate";
    var sheet = document.getElementById("sheet");
    sheet.hidden = false;
    sheet.innerHTML = prayerDateSheetHTML();
    bindPrayerDateSheet();
    sheet.onclick = function (e) { if (e.target.id === "sheet") closeSheet(); };
  }
  function prayerDateSheetHTML() {
    var pick = state.prayerPick || (function () { var p = state.prayerDate.split("-"); return { y: +p[0], m: +p[1] }; })();
    var y = pick.y, m = pick.m;
    var first = new Date(y, m - 1, 1);
    var start = (first.getDay() + 6) % 7;
    var days = new Date(y, m, 0).getDate();
    var t = today(), todayId = iso(t.y, t.m, t.d);
    var cells = [];
    var i;
    for (i = 0; i < start; i++) cells.push('<span class="pds-day out"></span>');
    for (i = 1; i <= days; i++) {
      var id = iso(y, m, i);
      var lun = lunOf(y, m, i);
      var cls = "pds-day";
      if (id === state.prayerDate) cls += " sel";
      if (id === todayId) cls += " today";
      cells.push('<button class="' + cls + '" data-pd="' + id + '" aria-label="' +
        esc(dowName(new Date(y, m - 1, i).getDay()) + " " + i + "/" + m + "/" + y) + '"><b>' + i + '</b><i>' + lun.day + '</i></button>');
    }
    while (cells.length < 42) cells.push('<span class="pds-day out"></span>');
    var wd = [1, 2, 3, 4, 5, 6, 0].map(function (n) { return "<span>" + esc(dowShort(n)) + "</span>"; }).join("");
    return '<div class="sheet pdate-sheet">' +
      '<div class="grab"></div>' +
      '<div class="pds-head"><div><span class="pds-kicker">' + esc(tr("CEREMONY DATE", "NGÀY LÀM LỄ")) + '</span><h2>' + esc(tr("Choose a date", "Chọn ngày")) + '</h2></div>' +
      '<button class="iconbtn" data-pdclose aria-label="' + esc(tr("Close", "Đóng")) + '" title="' + esc(tr("Close", "Đóng")) + '">' + ico("close") + '</button></div>' +
      '<div class="pds-month"><button class="pds-nav" data-pm="-1" aria-label="' + esc(tr("Previous month", "Tháng trước")) + '">' + ico("left") + '</button>' +
      '<b>' + esc(monthName(m) + " " + y) + '</b>' +
      '<button class="pds-nav" data-pm="1" aria-label="' + esc(tr("Next month", "Tháng sau")) + '">' + ico("right") + '</button></div>' +
      '<div class="pds-wd">' + wd + '</div>' +
      '<div class="pds-grid">' + cells.join("") + '</div>' +
      '<div class="pds-foot"><button class="ghost" data-pd-today>' + ico("today") + esc(tr("Today", "Hôm nay")) + '</button>' +
      '<button class="primary" data-pdclose>' + esc(tr("Done", "Xong")) + '</button></div>' +
      '</div>';
  }
  function bindPrayerDateSheet() {
    var sheet = document.getElementById("sheet");
    sheet.querySelectorAll("[data-pm]").forEach(function (b) {
      b.onclick = function () {
        var m = state.prayerPick.m + (+b.getAttribute("data-pm")), y = state.prayerPick.y;
        if (m < 1) { m = 12; y--; } else if (m > 12) { m = 1; y++; }
        state.prayerPick = { y: y, m: m };
        sheet.innerHTML = prayerDateSheetHTML();
        bindPrayerDateSheet();
      };
    });
    sheet.querySelectorAll("[data-pd]").forEach(function (b) {
      b.onclick = function () {
        var v = b.getAttribute("data-pd");
        if (!v) return;
        state.prayerDate = v;
        closeSheet();
        render();
      };
    });
    var tb = sheet.querySelector("[data-pd-today]");
    if (tb) tb.onclick = function () {
      var t = today();
      state.prayerDate = iso(t.y, t.m, t.d);
      closeSheet();
      render();
    };
    sheet.querySelectorAll("[data-pdclose]").forEach(function (b) { b.onclick = function () { closeSheet(); }; });
  }

  var PRAYER_CAT = {
    "ong-tao": "le-tet", "tat-nien": "le-tet", "giao-thua-ngoai": "le-tet", "giao-thua-trong": "le-tet",
    "mung-1": "le-tet", "mung-2": "le-tet", "mung-3": "le-tet", "hoa-vang": "le-tet", "ram-gieng": "le-tet",
    "sao-giai-han": "le-tet", "trung-thu": "le-tet", "doan-ngo": "le-tet", "phat-dan": "le-tet",
    "mung-1-thang": "mung-ram", "ram-thang": "mung-ram",
    "vu-lan": "gia-tien", "gio-to": "gia-tien",
    "tho-cong": "than-tai", "khai-truong": "than-tai",
    "cau-an": "khac"
  };
  function prayerCatOf(it) { return PRAYER_CAT[it.id] || "khac"; }
  function excerptOf(text) {
    /* the first lines are the Buddhist opening and the list of addresses -
       show the part that says what this prayer is for instead */
    var lines = String(text || "").split("\n").map(function (s) { return s.trim(); }).filter(function (s) {
      if (!s) return false;
      var f = V.fold(s);
      return !/^(nam mo|con lay|con kinh lay|hom nay nham|con ten la|-)/.test(f);
    });
    var out = lines.slice(0, 2).join(" ").replace(/\s+/g, " ");
    return out.length > 170 ? out.slice(0, 170).replace(/\s+\S*$/, "") : out;
  }
  function prayerList() {
    var q = state.q.trim();
    var list = V.search(state.q).filter(function (it) {
      /* a search looks through every prayer; the category chips only narrow
         the browsable list */
      return q ? true : prayerCatOf(it) === state.prayerCat;
    });
    if (!list.length) return '<p class="prayer-empty">' + esc(tr("No prayers found.", "Không thấy bài nào.")) + "</p>";
    var t = today();
    var lun = lunOf(t.y, t.m, t.d);
    return list.map(function (it) {
      var filled = V.fill(it, {
        profile: state.profile,
        solar: "ngày " + t.d + " tháng " + t.m + " năm " + t.y + " dương lịch",
        lunar: L.phrase(lun),
        yearcc: L.yearCanChi(lun.year).text,
        daycc: L.dayCanChi(lun.jd).text
      });
      var excerpt = excerptOf(filled.text || it.text);
      return '<article class="prayer-card" role="button" tabindex="0" data-act="pick-prayer" data-id="' + it.id +
        '" aria-label="' + esc(prayerTitle(it) + " — " + tr("Read prayer", "Đọc bài khấn")) + '">' +
        '<h3>' + esc(prayerTitle(it)) + '</h3>' +
        '<p class="prayer-when">' + esc(prayerWhen(it)) + '</p>' +
        '<p class="prayer-excerpt">' + esc(excerpt) + '…</p>' +
        '<span class="pc-go" aria-hidden="true">' + ico("right") + '</span>' +
        '</article>';
    }).join("");
  }
  function filledPrayer() {
    var item = V.items.filter(function (it) { return it.id === state.prayerId; })[0];
    var p = state.prayerDate.split("-");
    var y = +p[0], m = +p[1], d = +p[2];
    var lun = lunOf(y, m, d);
    var filled = V.fill(item, {
      profile: state.profile,
      solar: "ngày " + d + " tháng " + m + " năm " + y + " dương lịch",
      lunar: L.phrase(lun),
      yearcc: L.yearCanChi(lun.year).text,
      daycc: L.dayCanChi(lun.jd).text
    });
    filled.whenLine = "Ngày " + d + "/" + m + "/" + y + " · " + L.phrase(lun);
    filled.whenLineEn = d + "/" + m + "/" + y + " · lunar " + lun.day + "/" + lun.month + "/" + lun.year + " (" + L.yearCanChi(lun.year).text + ")";
    filled.place = (state.profile.address || "").trim();
    filled.names = [state.profile.husband, state.profile.wife].filter(Boolean).join("  ·  ");
    filled.item = item;
    return filled;
  }
  function a4Markup(filled) {
    return '<article class="a4" id="a4page"><div class="rule"></div><p class="kicker">VĂN KHẤN</p><h2>' +
      esc(filled.item.title) + '</h2><p class="when">' + esc(filled.whenLine) + '</p><div class="pr-body" id="prBody">' +
      esc(filled.text) + '</div><div class="sign"><span>' + esc(filled.place) + '</span><b>Tín chủ</b><span>' + esc(filled.names) + '</span></div></article>';
  }
  function mountPrint() {
    var root = document.getElementById("printRoot");
    if (!root) return;
    if (state.view === "prayer" && state.prayerId) {
      document.body.classList.add("has-print");
      root.innerHTML = a4Markup(filledPrayer());
    } else {
      document.body.classList.remove("has-print");
      root.innerHTML = "";
    }
  }
  function fitPreview() {
    var page = document.getElementById("a4page");
    var body = document.getElementById("prBody");
    if (!page || !body) return;
    var size = 13.5;
    body.style.fontSize = size + "pt";
    var guard = 0;
    while (body.scrollHeight > body.clientHeight + 1 && size > 8 && guard++ < 40) {
      size = Math.round((size - 0.25) * 100) / 100;
      body.style.fontSize = size + "pt";
    }
    page.dataset.font = String(size);
  }
  function prayerModel() {
    var f = filledPrayer();
    var page = document.getElementById("a4page");
    return {
      title: f.item.title,
      when: f.whenLine,
      text: f.text,
      place: f.place,
      names: f.names,
      fontPt: page && page.dataset.font ? +page.dataset.font : 12
    };
  }
  function drawPrayer(ctx, model, fontPt, measureOnly) {
    var W = ctx.canvas.width, H = ctx.canvas.height;
    var pt = W / 595.28;
    var margin = 46 * pt;
    var maxW = W - margin * 2;
    function font(px, bold) { return (bold ? "700 " : "") + px + "px 'Times New Roman', Palatino, serif"; }
    function wrap(text, width, px) {
      ctx.font = font(px, false);
      var out = [];
      String(text).split("\n").forEach(function (para) {
        if (!para) { out.push(""); return; }
        var line = "";
        para.split(/\s+/).forEach(function (word) {
          var tryLine = line ? line + " " + word : word;
          if (ctx.measureText(tryLine).width > width && line) { out.push(line); line = word; }
          else line = tryLine;
        });
        if (line) out.push(line);
      });
      return out;
    }
    var y = margin;
    if (!measureOnly) {
      ctx.fillStyle = "#fffdf8";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#a3202c";
      ctx.lineWidth = 2.2 * pt;
      ctx.beginPath(); ctx.moveTo(margin, y); ctx.lineTo(W - margin, y); ctx.stroke();
      ctx.lineWidth = 0.8 * pt;
      ctx.beginPath(); ctx.moveTo(margin, y + 5 * pt); ctx.lineTo(W - margin, y + 5 * pt); ctx.stroke();
    }
    y += 22 * pt;
    ctx.textAlign = "center";
    ctx.fillStyle = "#a3202c";
    ctx.font = font(11 * pt, false);
    if (!measureOnly) ctx.fillText("VĂN KHẤN", W / 2, y);
    y += 26 * pt;
    ctx.fillStyle = "#1c140e";
    ctx.font = font(18 * pt, true);
    if (!measureOnly) ctx.fillText(model.title, W / 2, y);
    y += 18 * pt;
    ctx.font = font(11 * pt, false);
    ctx.fillStyle = "#5c4a3a";
    if (!measureOnly) ctx.fillText(model.when, W / 2, y);
    y += 16 * pt;
    var bodyPx = fontPt * pt;
    var lines = wrap(model.text, maxW, bodyPx);
    var lh = bodyPx * 1.42;
    var footer = 46 * pt;
    var need = y + lines.length * lh + footer + margin;
    if (measureOnly) return { fits: need <= H - 4 };
    ctx.textAlign = "left";
    ctx.fillStyle = "#1c140e";
    ctx.font = font(bodyPx, false);
    lines.forEach(function (line) {
      ctx.fillText(line, margin, y);
      y += lh;
    });
    y = Math.max(y + 8 * pt, H - margin - footer);
    ctx.textAlign = "right";
    ctx.font = font(12 * pt, false);
    if (model.place) { ctx.fillText(model.place, W - margin, y); y += 16 * pt; }
    ctx.font = font(12 * pt, true);
    ctx.fillText("Tín chủ", W - margin, y); y += 16 * pt;
    ctx.font = font(12 * pt, false);
    if (model.names) ctx.fillText(model.names, W - margin, y);
    return { fits: true };
  }
  function renderCanvas(model) {
    var c = document.createElement("canvas");
    c.width = 1240; c.height = 1754;
    var ctx = c.getContext("2d");
    var size = model.fontPt || 12.5;
    var guard = 0;
    while (!drawPrayer(ctx, model, size, true).fits && size > 8 && guard++ < 40) size -= 0.25;
    drawPrayer(ctx, model, size, false);
    model.fontPt = size;
    return c;
  }
  function shareBlob(blob, name) {
    var file = new File([blob], name, { type: blob.type });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      return navigator.share({ files: [file], title: name }).catch(function () {});
    }
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
  }
  function exportImage() {
    var model = prayerModel();
    renderCanvas(model).toBlob(function (blob) { shareBlob(blob, "van-khan.jpg"); }, "image/jpeg", 0.92);
  }
  function exportPdf() {
    var model = prayerModel();
    var canvas = renderCanvas(model);
    canvas.toBlob(function (blob) {
      blob.arrayBuffer().then(function (buf) {
        shareBlob(jpegPdf(new Uint8Array(buf), canvas.width, canvas.height), "van-khan.pdf");
      });
    }, "image/jpeg", 0.92);
  }
  function jpegPdf(jpg, w, h) {
    var enc = new TextEncoder();
    var chunks = [];
    function push(s) { chunks.push(typeof s === "string" ? enc.encode(s) : s); }
    function len() { return chunks.reduce(function (a, c) { return a + c.length; }, 0); }
    push("%PDF-1.4\n");
    var off = [0, 0, 0, 0, 0, 0];
    function objStart(n) { off[n] = len(); push(n + " 0 obj\n"); }
    objStart(1); push("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    objStart(2); push("<< /Type /Pages /Count 1 /Kids [3 0 R] >>\nendobj\n");
    objStart(3); push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Contents 4 0 R /Resources << /XObject << /Im 5 0 R >> >> >>\nendobj\n");
    var content = "q 595.28 0 0 841.89 0 0 cm /Im Do Q";
    objStart(4); push("<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream\nendobj\n");
    objStart(5);
    push("<< /Type /XObject /Subtype /Image /Width " + w + " /Height " + h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpg.length + " >>\nstream\n");
    push(jpg);
    push("\nendstream\nendobj\n");
    var xref = len();
    push("xref\n0 6\n0000000000 65535 f \n");
    for (var i = 1; i <= 5; i++) push(String(off[i]).padStart(10, "0") + " 00000 n \n");
    push("trailer << /Size 6 /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF");
    return new Blob(chunks, { type: "application/pdf" });
  }
  function clientDocx(title, lines, fontPt) {
    var half = Math.max(16, Math.min(32, Math.round((fontPt || 12) * 2)));
    function xe(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
    function para(text, sz, bold, center) {
      return "<w:p><w:pPr><w:jc w:val=\"" + (center ? "center" : "both") + "\"/><w:spacing w:after=\"80\" w:line=\"276\" w:lineRule=\"auto\"/></w:pPr><w:r><w:rPr>" +
        (bold ? "<w:b/>" : "") + "<w:sz w:val=\"" + sz + "\"/><w:rFonts w:ascii=\"Times New Roman\" w:hAnsi=\"Times New Roman\"/></w:rPr><w:t xml:space=\"preserve\">" +
        xe(text) + "</w:t></w:r></w:p>";
    }
    var body = para(title, half + 4, true, true) + lines.map(function (line) { return para(line, half, false, false); }).join("");
    var document = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' + body +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="794" w:right="850" w:bottom="794" w:left="850"/></w:sectPr></w:body></w:document>';
    var types = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
    return zipStore([
      { name: "[Content_Types].xml", text: types },
      { name: "_rels/.rels", text: rels },
      { name: "word/document.xml", text: document }
    ]);
  }
  function zipStore(files) {
    var enc = new TextEncoder();
    var parts = [];
    var central = [];
    var offset = 0;
    files.forEach(function (f) {
      var name = enc.encode(f.name);
      var data = enc.encode(f.text);
      var crc = crc32(data);
      var local = new Uint8Array(30 + name.length);
      var v = new DataView(local.buffer);
      v.setUint32(0, 0x04034b50, true);
      v.setUint16(4, 20, true);
      v.setUint16(8, 0, true);
      v.setUint16(10, 0, true);
      v.setUint32(14, crc, true);
      v.setUint32(18, data.length, true);
      v.setUint32(22, data.length, true);
      v.setUint16(26, name.length, true);
      local.set(name, 30);
      parts.push(local, data);
      var cen = new Uint8Array(46 + name.length);
      var c = new DataView(cen.buffer);
      c.setUint32(0, 0x02014b50, true);
      c.setUint16(4, 20, true);
      c.setUint16(6, 20, true);
      c.setUint32(16, crc, true);
      c.setUint32(20, data.length, true);
      c.setUint32(24, data.length, true);
      c.setUint16(28, name.length, true);
      c.setUint32(42, offset, true);
      cen.set(name, 46);
      central.push(cen);
      offset += local.length + data.length;
    });
    var cenStart = offset;
    var cenSize = central.reduce(function (a, x) { return a + x.length; }, 0);
    var end = new Uint8Array(22);
    var e = new DataView(end.buffer);
    e.setUint32(0, 0x06054b50, true);
    e.setUint16(8, files.length, true);
    e.setUint16(10, files.length, true);
    e.setUint32(12, cenSize, true);
    e.setUint32(16, cenStart, true);
    return new Blob(parts.concat(central).concat([end]), { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }
  function crc32(data) {
    if (!crc32.table) {
      var t = crc32.table = new Uint32Array(256);
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        t[n] = c >>> 0;
      }
    }
    var crc = 0xffffffff;
    for (var i = 0; i < data.length; i++) crc = crc32.table[(crc ^ data[i]) & 255] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }
  function exportDocx() {
    var model = prayerModel();
    var lines = [model.when, ""].concat(model.text.split("\n"));
    if (model.place) lines.push("", model.place);
    lines.push("", "Tín chủ", model.names || "");
    if (!serverOn) {
      shareBlob(clientDocx(model.title, lines, model.fontPt), "van-khan.docx");
      return;
    }
    api("/api/export/docx", { method: "POST", body: { title: model.title, lines: lines, fontPt: model.fontPt } })
      .then(function (blob) { shareBlob(blob, "van-khan.docx"); })
      .catch(function () { shareBlob(clientDocx(model.title, lines, model.fontPt), "van-khan.docx"); });
  }
  function scaleA4() { fitPreview(); }

  function eventsHTML() {
    var rows = state.events.slice().sort(function (a, b) { return (a.month - b.month) || (a.day - b.day); });
    var html = '<div class="page events-page">' + ornTitle(tr("EVENTS", "SỰ KIỆN")) +
      '<section class="ev-card"><div class="ev-head"><h2>' + esc(tr("Event list", "Danh sách sự kiện")) + '</h2>' +
      '<div class="ev-tools">' +
      '<button class="ev-sync" data-act="open-sync" aria-label="' + esc(tr("Sync and share", "Đồng bộ và chia sẻ")) + '" title="' + esc(tr("Sync and share", "Đồng bộ và chia sẻ")) + '">' + ico("sync") + '</button>' +
      '<button class="ev-add" data-act="add-event" aria-label="' + esc(tr("Add event", "Thêm sự kiện")) + '" title="' + esc(tr("Add event", "Thêm sự kiện")) + '">' + ico("plus") + "</button></div></div>";
    if (!rows.length) {
      html += '<div class="ev-empty">' +
        '<img class="ev-ill" src="' + url("images/events-empty.png?v=20261230d") + '" alt="">' +
        '<h3>' + esc(tr("No events yet", "Chưa có sự kiện nào")) + '</h3>' +
        '<p>' + esc(tr("Add birthdays, anniversaries or family dates — solar or lunar, repeated yearly.", "Thêm ngày giờ, sinh nhật, kỷ niệm, ngày riêng của gia đình – áp dụng dương lịch hoặc âm lịch, lặp lại hằng năm.")) + "</p></div>" +
        '<button class="ev-empty-add" data-act="add-event"><i>' + ico("plus") + "</i>" + esc(tr("Add the first event", "Thêm sự kiện đầu tiên")) + "</button>";
    } else {
      html += '<div class="ev-list">';
      rows.forEach(function (ev) {
        var when = isVi()
          ? (ev.anchor === "lunar" ? "Âm " : "") + ev.day + "/" + ev.month + (ev.leap ? " nhuận" : "") + (ev.repeat === "yearly" ? " · hằng năm" : " · " + (ev.year || ""))
          : (ev.anchor === "lunar" ? "Lunar " : "") + ev.day + "/" + ev.month + (ev.leap ? " leap" : "") + (ev.repeat === "yearly" ? " · yearly" : " · " + (ev.year || ""));
        html += '<div class="evrow' + (EV_TYPES[ev.type] ? " t-" + ev.type : "") + '">' +
          (ev.image ? '<img class="ev-thumb" alt="" src="' + esc(evImg(ev)) + '">' : '<div class="ev-date"><b>' + ev.day + '</b><span>' + esc(monthShort(ev.month)) + "</span></div>") +
          (EV_TYPES[ev.type] ? evIco(ev.type, "sm") : "") +
          '<div class="grow"><b>' + esc(ev.title) + '</b><div class="ev-when">' + esc((EV_TYPES[ev.type] ? evTypeName(ev.type) + " · " : "") + when) + (ev.note ? " · " + esc(ev.note) : "") +
          '</div></div><button class="ev-edit" data-act="edit-event" data-id="' + ev.id + '" aria-label="' + esc(tr("Edit", "Sửa")) + '" title="' + esc(tr("Edit", "Sửa")) + '">' + ico("pencil") + "</button></div>";
      });
      html += "</div>";
    }
    return html + "</section></div>";
  }

  function settingsHTML() {
    var p = state.profile;
    var kids = (p.children || []).map(function (k, i) {
      return '<div class="kid"><input data-kid="' + i + '" value="' + esc(k) + '" aria-label="' + esc(tr("Child's name", "Tên con")) + '"><button class="iconbtn" data-act="rm-kid" data-i="' + i + '" aria-label="' + esc(tr("Delete", "Xóa")) + '">' + ico("close") + "</button></div>";
    }).join("");
    var bgs = state.backgrounds.map(function (b) {
      var on = state.prefs.bgOn.indexOf(b.id) >= 0;
      return '<button class="bcell' + (on ? " on" : "") + '" data-act="toggle-bg" data-bg="' + esc(b.id) + '"><img alt="" src="' +
        esc(bgUrl(b.id)) + '"><i>' + (on ? "✓" : "") + "</i></button>";
    }).join("");
    var langSeg = '<div class="seg" style="margin-left:0"><button type="button" data-act="set-lang" data-lang="en" class="' + (!isVi() ? "on" : "") + '">English</button><button type="button" data-act="set-lang" data-lang="vi" class="' + (isVi() ? "on" : "") + '">Tiếng Việt</button></div>';
    var installPanel = '<section class="panel install-panel"><h2>' + esc(tr("Install as an app", "Cài như ứng dụng")) + "</h2>" +
      (isStandalone()
        ? '<p class="in-ok">' + ico("check") + "<span>" + esc(tr("Running as an app on this device.", "Đang chạy như ứng dụng trên máy này.")) + "</span></p>" +
          (IOS ? '<p class="in-hint in-gap">' + esc(tr("Gap below the tab bar? On iPhone, delete this Home Screen icon and add it again. iOS 26/27 keeps the screen shape from the first install; a re-added icon sits flush with the bottom.", "Có khoảng trống dưới thanh tab? Trên iPhone, hãy xoá biểu tượng này trên Màn hình chính rồi Thêm lại. iOS 26/27 giữ hình màn hình của lần cài đầu; cài lại thì thanh tab sẽ sát đáy.")) + "</p>" : "")
        : '<p class="muted">' + esc(tr("Add the calendar to the home screen. It then opens full screen, without the browser bar.", "Thêm lịch ra màn hình chính. Khi mở sẽ chạy toàn màn hình, không có thanh trình duyệt.")) + "</p>" +
          '<button class="primary in-cta" data-act="install">' + ico("install") + "<span>" + esc(tr("Add to Home Screen", "Thêm vào màn hình chính")) + "</span></button>" +
          '<p class="in-hint">' + esc(IOS ? tr("Safari → Share → Add to Home Screen.", "Safari → Chia sẻ → Thêm vào màn hình chính.") : tr("The browser will show its install steps.", "Trình duyệt sẽ hiện các bước cài đặt.")) + "</p>") +
      '<p class="in-url"><b>miphan888.github.io/calendar</b> · ' + esc(tr("Names and events stay on each device.", "Tên và sự kiện lưu trên từng máy.")) + "</p></section>";
    var syncPanel = '<section class="panel sync-panel"><h2>' + esc(tr("Sync & share", "Đồng bộ & chia sẻ")) + "</h2>" +
      '<p class="muted">' + esc(tr("Pull events in from your phone calendar (holidays are left out - this calendar already shows them) or hand your events to another phone.",
        "Lấy sự kiện từ lịch điện thoại vào đây (bỏ qua ngày lễ vì lịch này đã hiển thị sẵn) hoặc chép sự kiện sang máy khác.")) + "</p>" +
      '<button class="sy-row" data-act="open-sync"><span class="sy-ico">' + ico("sync") + '</span><span class="sy-tx"><b>' +
      esc(tr("Import, share or receive", "Nhập, chia sẻ hoặc nhận")) + '</b><small>' + esc(tr("Phone calendar · link · backup file", "Lịch điện thoại · liên kết · tệp sao lưu")) +
      '</small></span><span class="sy-go">' + ico("right") + "</span></button></section>";
    return '<div class="page settings-page">' + ornTitle(tr("SETTINGS", "CÀI ĐẶT")) + installPanel + syncPanel +
      workPanelHTML() + typePanelHTML() +
      '<section class="panel"><h2>' + esc(tr("Language", "Ngôn ngữ")) + "</h2>" + langSeg + "</section>" +
      '<section class="panel"><h2>' + esc(tr("Family", "Gia đình")) + '</h2><p class="muted">' + esc(tr("These names fill every prayer.", "Tên này được điền vào mọi bài văn khấn.")) + "</p>" +
      '<div class="row2"><div><label class="fld">' + esc(tr("Husband's name", "Tên chồng")) + '</label><input data-field="husband" value="' + esc(p.husband) + '"></div>' +
      '<div><label class="fld">' + esc(tr("Wife's name", "Tên vợ")) + '</label><input data-field="wife" value="' + esc(p.wife) + '"></div></div>' +
      '<label class="fld">' + esc(tr("Children", "Các con")) + '</label><div class="kids">' + kids + '</div><button class="ghost icononly" data-act="add-kid" style="margin-top:8px" aria-label="' + esc(tr("Add child", "Thêm con")) + '" title="' + esc(tr("Add child", "Thêm con")) + '">' + ico("plus") + '</button>' +
      '<label class="fld">' + esc(tr("Current address", "Địa chỉ đang ở")) + '</label><input data-field="address" value="' + esc(p.address) + '">' +
      '<label class="fld">' + esc(tr("Hometown", "Quê")) + '</label><input data-field="hometown" value="' + esc(p.hometown) + '">' +
      '<div class="row2"><div><label class="fld">' + esc(tr("Paternal family", "Họ nội")) + '</label><input data-field="hoNoi" value="' + esc(p.hoNoi) + '"></div>' +
      '<div><label class="fld">' + esc(tr("Maternal family", "Họ ngoại")) + '</label><input data-field="hoNgoai" value="' + esc(p.hoNgoai) + '"></div></div>' +
      '<button class="primary icononly" data-act="save-profile" aria-label="' + esc(tr("Save family", "Lưu gia đình")) + '" title="' + esc(tr("Save family", "Lưu gia đình")) + '">' + ico("check") + '</button></section>' +
      '<section class="panel"><h2>' + esc(tr("Day backgrounds", "Hình nền ngày")) + '</h2><p class="muted">' + esc(tr("The library used for the day calendar background. A random picture is chosen for each day.", "Thư viện dùng làm nền cho trang lịch ngày. Mỗi ngày chọn ngẫu nhiên một hình.")) + '</p><div class="bgrid">' + bgs + "</div>" +
      '<label class="fld">' + esc(tr("Add image", "Thêm hình")) + '</label><label class="filebtn icononly" aria-label="' + esc(tr("Choose an image", "Chọn hình ảnh")) + '" title="' + esc(tr("Choose an image", "Chọn hình ảnh")) + '">' + ico("upload") + '<input id="bgFile" type="file" accept="image/*"></label></section></div>';
  }
  /* ------------------------------------------------------- work schedule UI */
  function workPanelHTML() {
    var w = state.work || defaultWork();
    var seg = [["off", tr("Off", "Tắt")], ["b", tr("B shift", "Ca B")], ["custom", tr("Custom", "Tự đặt")]]
      .map(function (x) {
        return '<button type="button" data-act="work-mode" data-work-mode="' + x[0] + '" class="' +
          (w.mode === x[0] ? "on" : "") + '">' + esc(x[1]) + "</button>";
      }).join("");
    return '<section class="panel work-panel"><h2>' + esc(tr("Work schedule", "Lịch làm việc")) + "</h2>" +
      '<p class="muted">' + esc(tr("Shade the days you work. Off clears every work colour; Custom repeats a two-week pattern (AWS style) on any date.",
        "Tô màu những ngày bạn đi làm. Tắt sẽ bỏ hết màu ngày làm việc; Tự đặt lặp lại một mẫu 2 tuần (kiểu AWS) cho mọi ngày.")) + "</p>" +
      '<div class="seg work-seg">' + seg + "</div>" +
      (w.mode === "custom" ? workEditorHTML(w) : "") + "</section>";
  }
  function workEditorHTML(w) {
    var DOW = isVi() ? ["T2", "T3", "T4", "T5", "T6", "T7", "CN"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    function row(k, label) {
      var days = "";
      for (var i = 0; i < 7; i++) {
        days += '<button type="button" class="wd' + (w.weeks[k][i] ? " on" : "") + '" data-act="work-day" data-week="' +
          k + '" data-dow="' + i + '">' + esc(DOW[i]) + "</button>";
      }
      return '<div class="wg-row"><span class="wg-lab">' + esc(label) + '</span><div class="wg-days">' + days + "</div></div>";
    }
    return '<div class="work-grid">' + row(0, tr("Week 1", "Tuần 1")) + row(1, tr("Week 2", "Tuần 2")) + "</div>" +
      '<label class="fld">' + esc(tr("Week 1 starts with the week of", "Tuần 1 bắt đầu từ tuần của ngày")) + "</label>" +
      '<input id="workAnchor" type="date" value="' + esc(w.anchor) + '">' +
      '<p class="work-hint">' + esc(workPreview(w)) + "</p>";
  }
  function workPreview(w) {
    var t = today(), n = 0;
    for (var i = 0; i < 14; i++) {
      var d = new Date(t.y, t.m - 1, t.d + i);
      if (workDay(d.getFullYear(), d.getMonth() + 1, d.getDate())) n++;
    }
    return isVi()
      ? "Lặp lại mỗi 2 tuần · 14 ngày tới: " + n + " ngày làm việc"
      : "Repeats every 2 weeks · next 14 days: " + n + " work days";
  }

  /* ---------------------------------------------------------- event kinds UI */
  function typePanelHTML() {
    var rows = EV_ORDER.filter(function (t) {
      return EV_TYPES[t] && !EV_TYPES[t].hidden && !isOptType(t);
    }).map(function (t) {
      var x = EV_TYPES[t];
      return '<button class="ty-row" data-act="type-edit" data-type="' + esc(t) + '">' + evIco(t, "sm") +
        '<span class="ty-name">' + esc(isVi() ? x.vi : x.en) + "</span>" +
        (x.builtin ? "" : '<span class="ty-tag">' + esc(tr("own", "tự thêm")) + "</span>") +
        '<span class="ty-pen">' + ico("pencil") + "</span></button>";
    }).join("");
    var hidden = EV_ORDER.filter(function (t) {
      return EV_TYPES[t] && EV_TYPES[t].hidden && !isOptType(t);
    });
    var hidRow = hidden.length
      ? '<p class="ty-hidden">' + esc(tr("Hidden:", "Đã ẩn:")) + " " + hidden.map(function (t) {
          return '<button data-act="type-unhide" data-type="' + esc(t) + '">' + esc(evTypeName(t)) + "</button>";
        }).join(" · ") + "</p>"
      : "";
    /* the five Vietnamese ceremonies: off until the family switches them on */
    var opts = optTypeIds().map(function (t) {
      var x = EV_TYPES[t], on = !x.hidden;
      return '<button class="ty-row ty-opt' + (on ? " on" : "") + '" data-act="type-opt" data-type="' + esc(t) + '">' +
        evIco(t, "sm") + '<span class="ty-name">' + esc(isVi() ? x.vi : x.en) + "</span>" +
        '<span class="ty-pen" data-act="type-edit" data-type="' + esc(t) + '" title="' +
        esc(tr("Rename", "Đổi tên")) + '">' + ico("pencil") + "</span>" +
        '<span class="ty-sw" aria-hidden="true"></span></button>';
    }).join("");
    var optBlock = opts
      ? '<h3 class="ty-sub">' + esc(tr("Vietnamese ceremonies", "Loại phong tục Việt Nam")) + "</h3>" +
        '<p class="muted">' + esc(tr("Off by default. Switch on the ones your family uses - they then appear when you add an event.",
          "Mặc định tắt. Bật những loại gia đình bạn dùng - khi đó chúng sẽ hiện ra lúc thêm sự kiện.")) + "</p>" +
        '<div class="ty-list ty-opts">' + opts + "</div>"
      : "";
    return '<section class="panel type-panel"><h2>' + esc(tr("Event kinds", "Loại sự kiện")) + "</h2>" +
      '<p class="muted">' + esc(tr("Tap a kind to rename it or change its icon. Add your own when the list is missing one.",
        "Chạm vào một loại để đổi tên hoặc đổi biểu tượng. Thêm loại riêng khi danh sách còn thiếu.")) + "</p>" +
      '<div class="ty-list">' + rows + "</div>" +
      '<button class="ghost ty-add" data-act="type-add">' + ico("plus") + "<span>" +
      esc(tr("Add an event kind", "Thêm loại sự kiện")) + "</span></button>" +
      optBlock + hidRow + "</section>";
  }
  function typeChipHTML(selected) {
    return typePickerOrder().map(function (t) {
      var x = EV_TYPES[t];
      return '<button type="button" class="evtype t-' + t + (selected === t ? " on" : "") +
        '" data-evtype="' + t + '"' + evVars(t) + ">" + evIco(t, "sm") + "<span>" +
        esc(isVi() ? x.vi : x.en) + "</span></button>";
    }).join("") +
      '<button type="button" class="evtype evtype-add" data-evtype-add="1"><i class="evtype-plus">' +
      ico("plus") + "</i><span>" + esc(tr("New kind", "Loại mới")) + "</span></button>";
  }
  function openTypeDialog(typeId, onDone) {
    var editing = typeId && EV_TYPES[typeId] ? typeId : null;
    var cur = editing ? EV_TYPES[editing] : null;
    var pick = cur ? cur.icon : "star";
    var colour = cur ? cur.c : EV_COLOUR_CHOICES[EV_ORDER.length % EV_COLOUR_CHOICES.length];
    var el = document.getElementById("typeDlg");
    if (!el) {
      el = document.createElement("div");
      el.id = "typeDlg";
      el.className = "tdlg-wrap";
      document.body.appendChild(el);
    }
    el.hidden = false;
    el.innerHTML = '<div class="tdlg" role="dialog" aria-modal="true">' +
      "<h3>" + esc(editing ? tr("Edit event kind", "Sửa loại sự kiện") : tr("New event kind", "Loại sự kiện mới")) + "</h3>" +
      '<label class="fld">' + esc(tr("Name", "Tên loại")) + "</label>" +
      '<input id="tdName" maxlength="30" value="' + esc(cur ? (isVi() ? cur.vi : cur.en) : "") + '" placeholder="' +
      esc(tr("e.g. Grandma's memorial", "ví dụ: Giỗ bà ngoại")) + '">' +
      '<label class="fld">' + esc(tr("Icon", "Biểu tượng")) + "</label>" +
      '<div class="td-icons">' + EV_ICON_CHOICES.map(function (n) {
        return '<button type="button" class="td-ico' + (n === pick ? " on" : "") + '" data-icon="' + n +
          '" aria-label="' + n + '">' + ico(n) + "</button>";
      }).join("") + "</div>" +
      '<label class="fld">' + esc(tr("Colour", "Màu")) + "</label>" +
      '<div class="td-colors">' + EV_COLOUR_CHOICES.map(function (c) {
        return '<button type="button" class="td-color' + (c.toLowerCase() === colour.toLowerCase() ? " on" : "") +
          '" data-colour="' + c + '" style="--c:' + c + '" aria-label="' + c + '"></button>';
      }).join("") + "</div>" +
      '<div class="td-actions"><button class="primary" id="tdSave">' + esc(tr("Save", "Lưu")) + "</button>" +
      '<button class="ghost" id="tdCancel">' + esc(tr("Cancel", "Huỷ")) + "</button></div>" +
      (editing && !cur.builtin ? '<button class="td-hide" id="tdHide">' + esc(tr("Hide this kind", "Ẩn loại này")) + "</button>" : "") +
      "</div>";
    var box = el.querySelector(".tdlg");
    function close() { el.hidden = true; el.innerHTML = ""; }
    el.onclick = function (e) { if (e.target === el) close(); };
    box.querySelectorAll("[data-icon]").forEach(function (b) {
      b.onclick = function () {
        pick = b.getAttribute("data-icon");
        box.querySelectorAll("[data-icon]").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
      };
    });
    box.querySelectorAll("[data-colour]").forEach(function (b) {
      b.onclick = function () {
        colour = b.getAttribute("data-colour");
        box.querySelectorAll("[data-colour]").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
      };
    });
    box.querySelector("#tdCancel").onclick = close;
    var hide = box.querySelector("#tdHide");
    if (hide) hide.onclick = function () { typeHide(editing); close(); if (onDone) onDone(""); };
    box.querySelector("#tdSave").onclick = function () {
      var name = box.querySelector("#tdName").value.trim();
      if (!name) { box.querySelector("#tdName").focus(); return; }
      var id = editing;
      if (id) typeUpdate(id, name, pick, colour);
      else id = typeAdd(name, pick, colour);
      close();
      if (onDone) onDone(id);
    };
    var nm = box.querySelector("#tdName");
    if (!editing) setTimeout(function () { try { nm.focus(); } catch (e) { } }, 60);
    nm.onkeydown = function (e) { if (e.key === "Enter") box.querySelector("#tdSave").click(); };
  }

  function sel(n) { return state.prefs.interval === n ? " selected" : ""; }
  function saveProfile() {
    if (!serverOn) { saveStore({ profile: state.profile }); render(); return; }
    api("/api/profile", { method: "POST", body: state.profile }).then(function (p) {
      state.profile = p;
      render();
    });
  }
  function savePrefs() {
    if (!serverOn) { saveStore({ prefs: state.prefs }); return; }
    api("/api/prefs", { method: "POST", body: state.prefs }).catch(function () {});
  }
  function toggleBg(id) {
    var i = state.prefs.bgOn.indexOf(id);
    if (i >= 0) state.prefs.bgOn.splice(i, 1);
    else state.prefs.bgOn.push(id);
    if (!state.prefs.bgOn.length) state.prefs.bgOn.push(id);
    savePrefs();
    if (state.dayBg && state.prefs.bgOn.indexOf(state.dayBg) < 0) pickDayBg();
    render();
  }
  function applyVeil() {
    document.documentElement.style.setProperty("--veil", String((state.prefs.veil || 0) / 100));
  }
  function measureBgs() {
    return Promise.all(state.backgrounds.map(function (b) {
      return new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () { state.bgSize[b.id] = { w: img.naturalWidth, h: img.naturalHeight }; resolve(); };
        img.onerror = function () { resolve(); };
        img.src = bgUrl(b.id);
      });
    }));
  }
  function bgPool() {
    var portrait = window.innerHeight >= window.innerWidth;
    var on = state.backgrounds.filter(function (b) { return state.prefs.bgOn.indexOf(b.id) >= 0; });
    if (!on.length) on = state.backgrounds.slice();
    var match = on.filter(function (b) {
      var s = state.bgSize[b.id];
      if (!s) return false;
      return portrait ? s.h >= s.w : s.w > s.h;
    });
    return match.length ? match : on;
  }
  function showBg(id) {
    if (!id) return;
    bgShown = id;
    var els = [document.getElementById("bgA"), document.getElementById("bgB")];
    var next = els[1 - bgLayer];
    var cur = els[bgLayer];
    next.style.backgroundImage = "url('" + bgUrl(id).replace(/'/g, "%27") + "')";
    next.style.opacity = "1";
    cur.style.opacity = "0";
    bgLayer = 1 - bgLayer;
  }
  function armBg(now) {
    clearInterval(bgTimer);
    var pool = bgPool();
    if (!pool.length) return;
    if (now || !bgShown) {
      var pick = pool[Math.floor(Math.random() * pool.length)];
      showBg(pick.id);
    }
    if (pool.length < 2) return;
    bgTimer = setInterval(function () {
      var list = bgPool();
      if (list.length < 2) return;
      var pick = list[Math.floor(Math.random() * list.length)];
      var guard = 0;
      while (pick.id === bgShown && guard++ < 6) pick = list[Math.floor(Math.random() * list.length)];
      showBg(pick.id);
    }, Math.max(15, state.prefs.interval || 45) * 1000);
  }

  document.getElementById("main").addEventListener("change", function (e) {
    if (e.target.id !== "bgFile" || !e.target.files[0]) return;
    fileToJpeg(e.target.files[0]).then(function (dataUrl) {
      if (!serverOn) {
        var id = "w" + Date.now().toString(36);
        var walls = loadStore().wallpapers || [];
        walls.push({ id: id, data: dataUrl });
        saveStore({ wallpapers: walls });
        state.backgrounds = SHIPPED.concat(walls.map(function (w) { return { id: w.id, kind: "upload" }; }));
        if (state.prefs.bgOn.indexOf(id) < 0) state.prefs.bgOn.push(id);
        savePrefs();
        render();
        return;
      }
      return api("/api/backgrounds", { method: "POST", body: { imageData: dataUrl } }).then(function (list) {
        state.backgrounds = list;
        var last = list[list.length - 1];
        if (last && state.prefs.bgOn.indexOf(last.id) < 0) state.prefs.bgOn.push(last.id);
        savePrefs();
        render();
      });
    });
  });

  function applyDeskFrame() {
    var ua = navigator.userAgent;
    var tablet = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    var on = window.innerWidth >= 900 && !tablet;
    var was = document.documentElement.classList.contains("deskframe");
    document.documentElement.classList.toggle("deskframe", on);
    if (was !== on && state.view === "convert") requestAnimationFrame(initConv);
  }
  applyDeskFrame();
  window.addEventListener("resize", applyDeskFrame);
  var resizeYearT = 0;
  window.addEventListener("resize", function () {
    clearTimeout(resizeYearT);
    resizeYearT = setTimeout(function () {
      if (state.view === "cal" && state.mode === "year") render();
    }, 180);
  });

  /* ======================================================================
     Sync & share
     - import a phone calendar (.ics): holidays are left out because this
       calendar already draws them, and events you already have are skipped
     - hand the whole list to another phone: a link (text) or a backup file
       (with photos). Nothing is uploaded anywhere unless the user asks.
     ====================================================================== */
  var SHARE_TAG = "lichgiadinh";
  var SHARE_VER = 1;
  var HOL_ANYDAY = { "tet": 1, "giao thua": 1, "tat nien": 1, "ram": 1, "mung 1": 1, "mung 2": 1, "mung 3": 1 };
  var HOL_ALIAS = (function () {
    var list = ["washington s birthday", "lincoln s birthday", "juneteenth national independence day",
      "independence day", "fourth of july", "4th of july", "new years day", "thanksgiving day",
      "christmas", "xmas", "boxing day", "victoria day", "canada day", "remembrance day", "mlk day",
      "labor day", "labour day", "memorial day", "veterans day", "columbus day", "presidents day",
      "easter sunday", "good friday", "new year s eve", "christmas eve",
      "gio to hung vuong", "quoc khanh", "ngay giai phong", "quoc te lao dong", "tet duong lich",
      "tet nguyen dan", "ram thang gieng", "tet han thuc", "phat dan", "tet doan ngo", "le vu lan",
      "tet trung thu", "ong cong ong tao", "ngay phu nu viet nam", "ngay nha giao viet nam",
      "ngay thuong binh liet si", "quoc te thieu nhi", "quoc te phu nu"];
    var o = {};
    list.forEach(function (s) { o[s] = 1; });
    return o;
  })();

  function normTxt(s) {
    var t = String(s == null ? "" : s).toLowerCase();
    try { t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { }
    return t.replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function holKey(s) {
    return normTxt(String(s == null ? "" : s).replace(/\([^)]*\)/g, " "))
      .replace(/\b(observed|holiday|holidays|day|us|usa|vn|vietnam)\b/g, " ")
      .replace(/\b\d{1,4}\b/g, " ")
      .replace(/\s+/g, " ").trim();
  }
  function holidayKeysAt(y, m, d) {
    var out = {};
    var H = window.Holidays || {};
    try {
      (H.solarOn ? H.solarOn(y, m, d) : []).forEach(function (h) { var k = holKey(h.name); if (k) out[k] = 1; });
      var lun = lunOf(y, m, d);
      (H.lunarOn ? H.lunarOn(lun) : []).forEach(function (h) { var k = holKey(h.name); if (k) out[k] = 1; });
      var tn = H.tatNien ? H.tatNien(lun, L) : null;
      if (tn) out[holKey(tn.name)] = 1;
    } catch (e) { }
    return out;
  }
  function isHolidayTitle(title, y, m, d) {
    var k = holKey(title);
    if (!k || k.length < 3) return false;
    if (HOL_ANYDAY[k] || HOL_ALIAS[k]) return true;
    if (!y) return false;
    return !!holidayKeysAt(y, m, d)[k];
  }
  function evSolarDate(e, year) {
    if (e.anchor !== "lunar") {
      return { y: year, m: Math.max(1, Math.min(12, +e.month || 1)), d: Math.max(1, Math.min(31, +e.day || 1)) };
    }
    try {
      var s = L.lunarToSolar(+e.day || 1, +e.month || 1, year, !!e.leap);
      if (s) return { y: s.year, m: s.month, d: s.day };
    } catch (err) { }
    return null;
  }
  function eventIsHoliday(e) {
    var y = (e.repeat === "once" && e.year) ? +e.year : today().y;
    var k = holKey(e.title);
    if (!k) return false;
    if (HOL_ANYDAY[k] || HOL_ALIAS[k]) return true;
    var dt = evSolarDate(e, y) || evSolarDate(e, today().y);
    if (!dt) return false;
    return isHolidayTitle(e.title, dt.y, dt.m, dt.d);
  }

  /* ---------------------------------------------------------------- .ics */
  function icsUnesc(s) {
    return String(s == null ? "" : s)
      .replace(/\\n/gi, "\n").replace(/\\,/g, ",").replace(/\\;/g, ";").replace(/\\\\/g, "\\");
  }
  function icsDate(val) {
    var m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/.exec(String(val || "").trim());
    if (!m) return null;
    var y = +m[1], mo = +m[2], d = +m[3];
    if (!m[4]) return { y: y, m: mo, d: d, hh: 0, mi: 0, allDay: true };
    var hh = +m[4], mi = +m[5];
    if (m[7]) {
      var dt = new Date(Date.UTC(y, mo - 1, d, hh, mi, 0));
      return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate(), hh: dt.getHours(), mi: dt.getMinutes(), allDay: false };
    }
    return { y: y, m: mo, d: d, hh: hh, mi: mi, allDay: false };
  }
  function parseIcs(text) {
    var src = String(text || "").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\n[ \t]/g, "");
    var out = [], cur = null;
    src.split("\n").forEach(function (line) {
      var up = line.toUpperCase();
      if (up === "BEGIN:VEVENT") { cur = {}; return; }
      if (up === "END:VEVENT") { if (cur) out.push(cur); cur = null; return; }
      if (!cur) return;
      var c = line.indexOf(":");
      if (c < 0) return;
      var head = line.slice(0, c), val = line.slice(c + 1);
      var semi = head.indexOf(";");
      var name = (semi < 0 ? head : head.slice(0, semi)).toUpperCase();
      if (name === "SUMMARY") cur.summary = icsUnesc(val);
      else if (name === "DESCRIPTION") cur.description = icsUnesc(val);
      else if (name === "UID") cur.uid = String(val).trim();
      else if (name === "DTSTART") cur.start = icsDate(val);
      else if (name === "DTEND") cur.end = icsDate(val);
      else if (name === "RRULE") cur.rrule = String(val).toUpperCase();
      else if (name === "STATUS") cur.status = String(val).trim().toUpperCase();
    });
    return out;
  }
  function guessEvType(t) {
    var f = normTxt(t);
    if (/\bsinh nhat\b|\bbirthday\b|\bbday\b/.test(f)) return "birthday";
    if (/\bgio\b|\bmemorial\b|death anniversary/.test(f)) return "gio";
    if (/du lich|\btrip\b|vacation|resort|flight|tour\b/.test(f)) return "travel";
    if (/ky niem|anniversary|wedding|ket hon/.test(f)) return "anniversary";
    if (/\btiec\b|\bparty\b|gathering|celebration/.test(f)) return "party";
    return "other";
  }
  function icsToEvent(v) {
    if (!v || !v.start || !v.summary) return null;
    if (v.status === "CANCELLED") return null;
    var s = v.start;
    var rule = v.rrule || "";
    var yearly = /(^|;)FREQ=YEARLY(;|$)/.test(rule);
    var otherRec = /FREQ=(DAILY|WEEKLY|MONTHLY|HOURLY|MINUTELY)/.test(rule) && !yearly;
    var bits = [];
    if (v.description) bits.push(String(v.description).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 220));
    if (!s.allDay) bits.push(pad(s.hh) + ":" + pad(s.mi) + (v.end && !v.end.allDay ? "–" + pad(v.end.hh) + ":" + pad(v.end.mi) : ""));
    if (v.end && v.end.y) {
      var days = Math.round((Date.UTC(v.end.y, v.end.m - 1, v.end.d) - Date.UTC(s.y, s.m - 1, s.d)) / 86400000);
      if (days > 0) bits.push(isVi() ? (days + 1) + " ngày" : (days + 1) + " days");
    }
    if (otherRec) bits.push(isVi() ? "lặp lại: chỉ lần đầu" : "repeating: first only");
    return {
      title: String(v.summary).replace(/\s+/g, " ").trim().slice(0, 80),
      note: bits.filter(Boolean).join(" · ").slice(0, 300),
      type: guessEvType(v.summary),
      anchor: "solar",
      day: s.d, month: s.m,
      year: yearly ? null : s.y,
      leap: false,
      repeat: yearly ? "yearly" : "once",
      uid: "ics:" + (v.uid || (normTxt(v.summary) + s.y + s.m + s.d)),
      _start: { y: s.y, m: s.m, d: s.d }
    };
  }
  function icsEvents(text) {
    return parseIcs(text).map(icsToEvent).filter(Boolean);
  }

  /* ---------------------------------------------------------- .ics export
     Used to hand the events to the phone's own calendar in one tap: the
     Calendar app answers a text/calendar resource with its "add all" sheet,
     so nothing has to be found in Files afterwards. */
  function icsEsc(s) {
    return String(s == null ? "" : s)
      .replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }
  function dtstamp() {
    var d = new Date();
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" +
      pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z";
  }
  function ymd(y, m, d) { return String(y) + pad(m) + pad(d); }
  function nextDayOf(dt) {
    var d = new Date(dt.y, dt.m - 1, dt.d + 1);
    return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
  }
  /* RFC 5545: no line longer than 75 octets - Vietnamese titles are long */
  function foldLine(line) {
    var out = "", cur = "";
    for (var i = 0; i < line.length; i++) {
      cur += line.charAt(i);
      if (cur.length >= 70) { out += cur + "\r\n "; cur = ""; }
    }
    return out + cur;
  }
  function evUid(e) {
    var raw = e.uid || e.id || (normTxt(e.title) + "-" + e.anchor + "-" + e.day + "-" + e.month);
    return String(raw).replace(/[^A-Za-z0-9._:-]/g, "").slice(0, 60) + "@lichgiadinh";
  }
  function icsWhen(e, year) {
    var dt = evSolarDate(e, year);
    return dt && dt.y ? dt : null;
  }
  function icsNextYear(e) {
    var t = today(), key0 = t.y * 10000 + t.m * 100 + t.d;
    for (var i = 0; i < 4; i++) {
      var dt = icsWhen(e, t.y + i);
      if (!dt) continue;
      if (dt.y * 10000 + dt.m * 100 + dt.d >= key0) return t.y + i;
    }
    return t.y;
  }
  function vevent(e, when, yearly, suffix) {
    var out = ["BEGIN:VEVENT", "UID:" + evUid(e) + (suffix || ""), "DTSTAMP:" + dtstamp(),
      "DTSTART;VALUE=DATE:" + ymd(when.y, when.m, when.d),
      "DTEND;VALUE=DATE:" + ymd(nextDayOf(when).y, nextDayOf(when).m, nextDayOf(when).d),
      "SUMMARY:" + icsEsc(e.title)];
    var desc = [e.note || "", evTypeName(e.type) || ""].filter(Boolean).join(" \u00b7 ");
    if (desc) out.push("DESCRIPTION:" + icsEsc(desc));
    if (yearly) out.push("RRULE:FREQ=YEARLY");
    out.push("TRANSP:TRANSPARENT", "END:VEVENT");
    return out;
  }
  function buildIcs(items) {
    var head = ["BEGIN:VCALENDAR", "VERSION:2.0", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "PRODID:-//Lich Gia Dinh//Lich Gia Dinh//VI",
      "X-WR-CALNAME:" + icsEsc(isVi() ? "Lịch Gia Đình" : "My Calendar")];
    var body = [];
    (items || []).forEach(function (e) {
      if (!e || !e.title) return;
      if (e.repeat === "yearly" && e.anchor === "lunar") {
        /* a lunar date walks across the solar year, so a yearly rule would be
           wrong: write the next 8 real dates instead */
        var t = today(), key0 = t.y * 10000 + t.m * 100 + t.d;
        for (var i = 0; i < 8; i++) {
          var dt = icsWhen(e, t.y + i);
          if (!dt) continue;
          if (dt.y * 10000 + dt.m * 100 + dt.d < key0) continue;
          body = body.concat(vevent(e, dt, false, "-" + ymd(dt.y, dt.m, dt.d)));
        }
        return;
      }
      if (e.repeat === "yearly") {
        var dt0 = icsWhen(e, icsNextYear(e));
        if (dt0) body = body.concat(vevent(e, dt0, true, ""));
        return;
      }
      var dt1 = icsWhen(e, e.year || today().y);
      if (dt1) body = body.concat(vevent(e, dt1, false, ""));
    });
    var lines = head.concat(body, ["END:VCALENDAR"]);
    return lines.map(foldLine).join("\r\n") + "\r\n";
  }
  /* open it so the calendar app takes over; a browser that cannot show
     text/calendar simply downloads the file, which is the old path */
  function isPhoneUA() {
    return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || "") ||
      (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform || ""));
  }
  function pushToCalendar(ics, name) {
    var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    if (!isPhoneUA()) {
      /* no calendar app on a desktop browser answers text/calendar - save the
         file with its proper name instead of a random blob name */
      downloadBlob(blob, name || "Lich-Gia-Dinh.ics");
      return "download";
    }
    var url = URL.createObjectURL(blob);
    try { window.open(url, "_self"); } catch (e) { try { location.href = url; } catch (e2) { } }
    setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) { } }, 60000);
    return "open";
  }

  /* -------------------------------------------------------------- merging */
  function evSig(e) {
    return [normTxt(e.title), e.anchor || "solar", +e.day, +e.month, (e.repeat === "once") ? (+e.year || "") : ""].join("|");
  }
  function planIncoming(items, opt) {
    var seen = Object.create(null), res = { add: [], dup: [], hol: [], past: 0, total: items.length };
    var t0 = today(), nowK = t0.y * 10000 + t0.m * 100 + t0.d;
    state.events.forEach(function (e) {
      seen["s:" + evSig(e)] = 1;
      if (e.uid) seen["u:" + e.uid] = 1;
    });
    items.forEach(function (it) {
      if (opt.hol && eventIsHoliday(it)) { res.hol.push(it); return; }
      if (opt.dedupe && (seen["s:" + evSig(it)] || (it.uid && seen["u:" + it.uid]))) { res.dup.push(it); return; }
      if (opt.past && it.repeat === "once" && it._start) {
        var k = it._start.y * 10000 + it._start.m * 100 + it._start.d;
        if (k < nowK) { res.past++; return; }
      }
      seen["s:" + evSig(it)] = 1;
      if (it.uid) seen["u:" + it.uid] = 1;
      res.add.push(it);
    });
    return res;
  }
  function cleanIncoming(e) {
    var o = {
      title: String(e.title || "").slice(0, 80),
      note: String(e.note || "").slice(0, 500),
      type: EV_TYPES[e.type] ? e.type : "",
      anchor: e.anchor === "lunar" ? "lunar" : "solar",
      day: Math.max(1, Math.min(31, +e.day || 1)),
      month: Math.max(1, Math.min(12, +e.month || 1)),
      year: e.year ? +e.year : null,
      leap: !!e.leap,
      repeat: e.repeat === "once" ? "once" : "yearly"
    };
    if (e.uid) o.uid = String(e.uid).slice(0, 120);
    if (e.image) o.image = String(e.image);
    return o;
  }
  function addEvents(items) {
    if (!items.length) return Promise.resolve(state.events);
    if (!serverOn) {
      var list = state.events.slice();
      items.forEach(function (e) {
        e.id = "e" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        list.push(e);
      });
      state.events = list;
      saveStore({ events: list });
      return Promise.resolve(list);
    }
    var body = items.map(function (e) {
      var o = Object.assign({}, e);
      if (o.image && o.image.indexOf("data:") === 0) { o.imageData = o.image; delete o.image; }
      return o;
    });
    return api("/api/events/bulk", { method: "POST", body: { events: body } })
      .then(function (list) { return Array.isArray(list) ? list : api("/api/events"); })
      .catch(function () {
        return body.reduce(function (p, e) {
          return p.then(function () { return api("/api/events", { method: "POST", body: e }); });
        }, Promise.resolve()).then(function () { return api("/api/events"); });
      });
  }
  function saveIncoming(items) {
    var clean = items.map(cleanIncoming);
    return addEvents(clean).then(function (list) {
      state.events = list;
      closeSheet();
      render();
      toast(clean.length
        ? (isVi() ? "Đã thêm " + clean.length + " sự kiện" : "Added " + clean.length + " events")
        : (isVi() ? "Không có sự kiện nào để thêm" : "Nothing to add"));
    }).catch(function (err) {
      toast((err && err.message) || (isVi() ? "Không lưu được" : "Could not save"));
    });
  }

  /* -------------------------------------------------------- share payload */
  function b64url(bytes) {
    var b = new Uint8Array(bytes), s = "", i;
    for (i = 0; i < b.length; i += 4096) s += String.fromCharCode.apply(null, b.subarray(i, i + 4096));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function unb64url(str) {
    var t = String(str || "").replace(/-/g, "+").replace(/_/g, "/").replace(/\s+/g, "");
    while (t.length % 4) t += "=";
    var bin = atob(t), b = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    return b.buffer;
  }
  function deflateRaw(bytes) {
    if (!window.CompressionStream) return Promise.resolve(null);
    try {
      var cs = new CompressionStream("deflate-raw");
      return new Response(new Blob([bytes]).stream().pipeThrough(cs)).arrayBuffer()
        .catch(function () { return null; });
    } catch (e) { return Promise.resolve(null); }
  }
  function inflateRaw(buf) {
    if (!window.DecompressionStream) return Promise.reject(new Error("no inflate"));
    var ds = new DecompressionStream("deflate-raw");
    return new Response(new Blob([buf]).stream().pipeThrough(ds)).arrayBuffer();
  }
  function shareRows(withImages) {
    return state.events.map(function (e) {
      var row = [e.title, e.note || "", e.type || "", e.anchor || "solar", +e.day, +e.month, e.year ? +e.year : 0,
        e.leap ? 1 : 0, e.repeat === "once" ? "once" : "yearly", e.uid || ""];
      if (withImages) row.push(e.image || "");
      return row;
    });
  }
  /* an event photo is a data URL when the app runs on localStorage, but the
     desktop server keeps a file name under /uploads - turn both into a data
     URL so the backup file really carries the picture to the other phone */
  function imageToDataUrl(src) {
    if (!src) return Promise.resolve("");
    var s = String(src);
    if (s.indexOf("data:") === 0) return Promise.resolve(s);
    return fetch(url("uploads/" + encodeURIComponent(s)))
      .then(function (r) {
        if (!r.ok) throw new Error("img " + r.status);
        return r.blob();
      })
      .then(function (b) {
        return new Promise(function (res) {
          var fr = new FileReader();
          fr.onload = function () { res(String(fr.result || "")); };
          fr.onerror = function () { res(""); };
          fr.readAsDataURL(b);
        });
      })
      .catch(function () { return ""; });
  }
  function shareRowsFull() {
    return Promise.all(state.events.map(function (e) {
      return imageToDataUrl(e.image).then(function (img) {
        var row = [e.title, e.note || "", e.type || "", e.anchor || "solar", +e.day, +e.month,
          e.year ? +e.year : 0, e.leap ? 1 : 0, e.repeat === "once" ? "once" : "yearly", e.uid || ""];
        row.push(img);
        return row;
      });
    }));
  }
  function fullBackup() {
    return shareRowsFull().then(function (rows) {
      var body = { a: SHARE_TAG, v: SHARE_VER, t: Date.now(), e: rows };
      var json = JSON.stringify(body);
      return {
        blob: new Blob([json], { type: "application/json" }),
        name: "Lich-Gia-Dinh-" + iso(today().y, today().m, today().d) + ".json",
        size: json.length,
        photos: rows.filter(function (r) { return r[10]; }).length
      };
    });
  }
  function fmtBytes(n) {
    if (!n) return "0 B";
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return Math.round(n / 1024) + " KB";
    return (n / 1024 / 1024).toFixed(1).replace(".", isVi() ? "," : ".") + " MB";
  }
  function rowsToEvents(rows) {
    return (rows || []).map(function (r) {
      if (!r) return null;
      var o = {
        title: String(r[0] || "").trim().slice(0, 80),
        note: String(r[1] || "").slice(0, 500),
        type: EV_TYPES[r[2]] ? r[2] : "",
        anchor: r[3] === "lunar" ? "lunar" : "solar",
        day: +r[4] || 1, month: +r[5] || 1,
        year: +r[6] || null,
        leap: !!r[7],
        repeat: r[8] === "once" ? "once" : "yearly",
        uid: String(r[9] || "")
      };
      if (r.length > 10 && r[10]) o.image = String(r[10]);
      if (!o.title) return null;
      return o;
    }).filter(Boolean);
  }
  function packShare(withImages) {
    var body = { a: SHARE_TAG, v: SHARE_VER, t: Date.now(), e: shareRows(withImages) };
    var bytes = new TextEncoder().encode(JSON.stringify(body));
    return deflateRaw(bytes).then(function (z) {
      if (z) return "1" + b64url(z);
      return "0" + b64url(bytes);
    });
  }
  function unpackShare(text) {
    var s = String(text || "").trim();
    var m = /[#?]share=([A-Za-z0-9\-_]+)/.exec(s);
    if (m) s = m[1];
    s = s.replace(/\s+/g, "");
    if (!s) return Promise.reject(new Error("empty"));
    var mode = s.charAt(0), body = s.slice(1);
    if (mode !== "1" && mode !== "0") { body = s; mode = "0"; }
    var buf;
    try { buf = unb64url(body); } catch (e) { return Promise.reject(new Error("bad code")); }
    var toJson = function (ab) {
      var txt = new TextDecoder().decode(new Uint8Array(ab));
      var obj = JSON.parse(txt);
      if (!obj || !obj.e) throw new Error("bad payload");
      return { events: rowsToEvents(obj.e), at: obj.t || 0 };
    };
    if (mode === "1") {
      return inflateRaw(buf).then(toJson).catch(function () {
        throw new Error("bad payload");
      });
    }
    try { return Promise.resolve(toJson(buf)); } catch (e) { return Promise.reject(e); }
  }
  function shareBaseUrl() {
    return location.origin + location.pathname;
  }
  function shareLink(payload) {
    return shareBaseUrl() + "#share=" + payload;
  }

  /* --------------------------------------------------------------- sheets */
  function sheetBase(html, kind) {
    state.sheet = kind || "sync";
    var sh = document.getElementById("sheet");
    sh.hidden = false;
    sh.innerHTML = '<div class="sheet sync"><div class="grab"></div>' + html + "</div>";
    sh.onclick = function (e) { if (e.target.id === "sheet") closeSheet(); };
    var box = sh.querySelector(".sheet");
    var x = box.querySelector(".sy-x");
    if (x) x.onclick = function () { closeSheet(); };
    return box;
  }
  function syHead(title, sub) {
    return '<div class="sy-head"><h2>' + esc(title) + '</h2><button class="iconbtn sy-x" aria-label="' +
      esc(tr("Close", "Đóng")) + '" title="' + esc(tr("Close", "Đóng")) + '">' + ico("close") + "</button></div>" +
      (sub ? '<p class="sy-sub">' + esc(sub) + "</p>" : "");
  }
  function syRow(icon, title, sub, go) {
    return '<button class="sy-row"' + (go ? ' data-go="' + go + '"' : "") + '><span class="sy-ico">' + ico(icon) +
      '</span><span class="sy-tx"><b>' + esc(title) + "</b><small>" + esc(sub) + "</small></span>" +
      '<span class="sy-go">' + ico("right") + "</span></button>";
  }
  function toast(msg) {
    var el = document.getElementById("vtoast");
    if (!el) {
      el = document.createElement("div");
      el.id = "vtoast";
      el.className = "vtoast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("on"); }, 2800);
  }
  function copyText(txt) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(txt);
    }
    return new Promise(function (res, rej) {
      try {
        var ta = document.createElement("textarea");
        ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        document.execCommand("copy");
        ta.remove(); res();
      } catch (e) { rej(e); }
    });
  }
  function readTextFile(f) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res(String(r.result || "")); };
      r.onerror = function () { rej(r.error || new Error("read")); };
      r.readAsText(f, "utf-8");
    });
  }
  function downloadBlob(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
  }
  function syWhen(e) {
    var d = pad(+e.day) + "/" + pad(+e.month);
    if (e.anchor === "lunar") return (isVi() ? "ÂL " : "L ") + d;
    if (e.repeat === "once" && e.year) return d + "/" + String(e.year).slice(2);
    return d;
  }

  /* ----------------------------------------------------------- sync sheet */
  function openSyncSheet() {
    var box = sheetBase(syHead(tr("Sync & share", "Đồng bộ & chia sẻ"),
      tr("Events stay on this phone. Send them to your own calendar, pull them in from another one, or copy everything to another phone.",
        "Sự kiện vẫn lưu trên máy này. Đưa sang Lịch của máy, lấy từ lịch khác, hoặc chép toàn bộ sang máy khác.")) +
      '<div class="sy-list">' +
      syRow("cal", tr("Add to phone calendar", "Đưa vào Lịch điện thoại"),
        tr("One tap · nothing to save", "Một chạm · không phải lưu tệp"), "push") +
      syRow("file", tr("Import from another calendar", "Nhập từ lịch khác"),
        tr(".ics file from iPhone or Google Calendar", "Tệp .ics xuất từ iPhone hoặc Google Lịch"), "ics") +
      syRow("share", tr("Share my events", "Chia sẻ sự kiện của tôi"),
        tr("Send a link or a backup file", "Gửi liên kết hoặc tệp sao lưu"), "share") +
      syRow("download", tr("Receive events", "Nhận sự kiện được chia sẻ"),
        tr("Open a link, paste a code or pick a file", "Mở liên kết, dán mã hoặc chọn tệp"), "recv") +
      syRow("archive", tr("Full backup & restore", "Sao lưu & phục hồi toàn bộ"),
        tr("Every event, photo and setting in one file", "Toàn bộ sự kiện, hình ảnh và thiết lập trong một tệp"), "backup") +
      "</div>" +
      '<p class="sy-note">' + esc(tr("Holidays are never imported from a calendar: this one already shows them.",
        "Ngày lễ không bao giờ được nhập từ lịch khác: lịch này đã hiển thị sẵn.")) + "</p>");
    box.querySelector('[data-go="push"]').onclick = function () { openPushSheet(); };
    box.querySelector('[data-go="ics"]').onclick = function () { openIcsSheet(); };
    box.querySelector('[data-go="share"]').onclick = function () { openShareSheet(); };
    box.querySelector('[data-go="recv"]').onclick = function () { openReceiveSheet(); };
    box.querySelector('[data-go="backup"]').onclick = function () { openBackupSheet(); };
  }

  /* ------------------------------------------- send the events to Calendar */
  function openPushSheet() {
    var n = state.events.length;
    var box = sheetBase(syHead(tr("Add to phone calendar", "Đưa vào Lịch điện thoại"),
      n ? (isVi() ? n + " sự kiện. Máy sẽ hỏi thêm tất cả vào Lịch, không phải lưu tệp đi đâu cả."
        : n + " events. Your phone offers to add them all - no file to look for afterwards.")
        : tr("There are no events yet.", "Chưa có sự kiện nào.")) +
      '<div class="sy-actions"><button class="primary" id="puGo">' +
      esc(tr("Add to calendar", "Thêm vào Lịch")) + "</button>" +
      '<button class="ghost" id="puFile">' + esc(tr("Save an .ics file", "Lưu tệp .ics")) + "</button></div>" +
      '<p class="sy-note">' + esc(tr("If nothing opens, use the .ics file: opening it also lets the calendar take the events.",
        "Nếu không có gì mở ra, dùng tệp .ics: mở tệp đó Lịch cũng sẽ hỏi thêm sự kiện.")) + "</p>" +
      '<p class="sy-note">' + esc(tr("Lunar anniversaries repeat on a moving solar date, so the next 8 real dates are written. A birthday already in the calendar would be added twice - check before you confirm.",
        "Ngày âm lặp lại rơi vào ngày dương khác nhau, nên 8 ngày thật sắp tới được ghi ra. Sinh nhật đã có trong Lịch sẽ bị thêm lần nữa - xem lại trước khi xác nhận.")) + "</p>");
    if (!n) return;
    var ics = buildIcs(state.events);
    var fname = "Lich-Gia-Dinh-" + iso(today().y, today().m, today().d) + ".ics";
    box.querySelector("#puGo").onclick = function () { pushToCalendar(ics, fname); };
    box.querySelector("#puFile").onclick = function () {
      downloadBlob(new Blob([ics], { type: "text/calendar;charset=utf-8" }), fname);
      toast(isVi() ? "Đã tải tệp .ics" : ".ics file downloaded");
    };
  }

  /* ------------------------------------------------ full backup / restore */
  function fullState() {
    return {
      prefs: {
        bgOn: (state.prefs.bgOn || []).slice(),
        interval: state.prefs.interval || 45,
        veil: state.prefs.veil == null ? 12 : state.prefs.veil,
        student: !!state.prefs.student,
        lang: state.lang
      },
      profile: JSON.parse(JSON.stringify(state.profile || {})),
      work: JSON.parse(JSON.stringify(state.work || {})),
      types: typesSnapshot()
    };
  }
  function fullArchive() {
    return shareRowsFull().then(function (rows) {
      var body = { a: SHARE_TAG, v: 2, kind: "full", t: Date.now(), e: rows, s: fullState() };
      var json = JSON.stringify(body);
      return {
        blob: new Blob([json], { type: "application/json" }),
        name: "Lich-Gia-Dinh-Full-" + iso(today().y, today().m, today().d) + ".json",
        size: json.length,
        events: rows.length,
        photos: rows.filter(function (r) { return r[10]; }).length,
        kinds: rows.length ? true : false
      };
    });
  }
  function restoreArchive(obj) {
    var st = obj.s || {};
    if (st.types && st.types.length) { applyTypes(st.types); saveTypes(); }
    if (st.work && st.work.mode) { state.work = normalizeWork(st.work); saveWork(); }
    if (st.prefs) {
      var p = st.prefs;
      if (Array.isArray(p.bgOn) && p.bgOn.length) state.prefs.bgOn = p.bgOn.slice();
      if (p.interval) state.prefs.interval = Math.max(15, Math.min(900, +p.interval || 45));
      if (p.veil != null) state.prefs.veil = Math.max(0, Math.min(70, +p.veil));
      state.prefs.student = !!p.student;
      state.student = state.prefs.student;
      if (p.lang === "vi" || p.lang === "en") {
        state.lang = p.lang;
        state.prefs.lang = p.lang;
        document.documentElement.lang = p.lang;
      }
      applyVeil();
      savePrefs();
    }
    if (st.profile) {
      state.profile = Object.assign({}, state.profile, st.profile);
      if (!Array.isArray(state.profile.children)) state.profile.children = [];
      saveProfile();
    }
    var evs = rowsToEvents(obj.e || []).map(cleanIncoming);
    return addEvents(evs).then(function (list) {
      state.events = list;
      return { added: evs.length, total: list.length };
    });
  }
  function openRestoreSheet(obj) {
    var s = obj.s || {};
    var evs = rowsToEvents(obj.e || []);
    var plan = planIncoming(evs, { hol: false, dedupe: true, past: false });
    var bits = [];
    if (s.types && s.types.length) bits.push(tr("event kinds", "loại sự kiện"));
    if (s.work) bits.push(tr("work schedule", "lịch làm việc"));
    if (s.prefs) bits.push(tr("display & language", "hiển thị & ngôn ngữ"));
    if (s.profile) bits.push(tr("family names", "tên gia đình"));
    var sub = plan.add.length
      ? (isVi() ? plan.add.length + " sự kiện mới sẽ được thêm, " + plan.dup.length + " sự kiện đã có giữ nguyên."
        : plan.add.length + " new events will be added, " + plan.dup.length + " already here stay untouched.")
      : tr("No new events, but the settings can still be restored.",
        "Không có sự kiện mới, nhưng vẫn có thể phục hồi phần thiết lập.");
    var rows = plan.add.slice(0, 14).map(function (e) {
      return '<div class="sy-item"><span>' + esc(syWhen(e)) + "</span><b>" + esc(e.title) + "</b></div>";
    }).join("");
    if (!plan.add.length) rows = '<div class="sy-empty">' + esc(tr("Nothing new to add.", "Không có gì mới để thêm.")) + "</div>";
    var box = sheetBase(syHead(tr("Restore this backup", "Phục hồi bản sao lưu này"), sub) +
      '<div class="sy-sum">' +
      (plan.add.length ? '<span class="sy-pill add">' + plan.add.length + " " + esc(tr("to add", "sẽ thêm")) + "</span>" : "") +
      (plan.dup.length ? '<span class="sy-pill dup">' + plan.dup.length + " " + esc(tr("already have", "đã có")) + "</span>" : "") +
      "</div>" +
      (bits.length ? '<p class="sy-note">' + esc(tr("Also restored: ", "Cũng phục hồi: ") + bits.join(", ")) + "</p>" : "") +
      '<div class="sy-preview">' + rows + "</div>" +
      '<div class="sy-actions"><button class="primary" id="rsGo">' +
      esc(tr("Restore", "Phục hồi")) + "</button>" +
      '<button class="ghost" id="rsBack">' + esc(tr("Back", "Quay lại")) + "</button></div>");
    box.querySelector("#rsBack").onclick = function () { openBackupSheet(); };
    box.querySelector("#rsGo").onclick = function () {
      box.querySelector("#rsGo").disabled = true;
      restoreArchive(obj).then(function (res) {
        closeSheet();
        render();
        toast(isVi() ? "Đã phục hồi " + res.added + " sự kiện" : "Restored " + res.added + " events");
      }).catch(function (err) {
        box.querySelector("#rsGo").disabled = false;
        toast((err && err.message) || (isVi() ? "Không phục hồi được" : "Could not restore"));
      });
    };
  }
  function openBackupSheet() {
    var n = state.events.length;
    var box = sheetBase(syHead(tr("Full backup & restore", "Sao lưu & phục hồi toàn bộ"),
      tr("One file holds every event, every photo, the family names, the work schedule, the event kinds and the display settings. Any phone can restore it.",
        "Một tệp gồm toàn bộ sự kiện, hình ảnh, tên gia đình, lịch làm việc, loại sự kiện và thiết lập hiển thị. Máy nào cũng phục hồi được.")) +
      '<div class="sy-list">' +
      '<button class="sy-row" id="bkSave" disabled><span class="sy-ico">' + ico("download") +
      '</span><span class="sy-tx"><b>' + esc(tr("Save the backup file", "Lưu tệp sao lưu")) +
      '</b><small id="bkInfo">' + esc(tr("Preparing…", "Đang chuẩn bị…")) + "</small></span>" +
      '<span class="sy-go">' + ico("right") + "</span></button>" +
      '<button class="sy-row" id="bkSend" disabled><span class="sy-ico">' + ico("share") +
      '</span><span class="sy-tx"><b>' + esc(tr("Send it to the other phone", "Gửi sang máy kia")) +
      "</b><small>" + esc(tr("AirDrop, Zalo, Messages…", "AirDrop, Zalo, Messages…")) + "</small></span>" +
      '<span class="sy-go">' + ico("right") + "</span></button>" +
      '<button class="sy-row" id="bkRestore"><span class="sy-ico">' + ico("archive") +
      '</span><span class="sy-tx"><b>' + esc(tr("Restore from a backup", "Phục hồi từ tệp sao lưu")) +
      "</b><small>" + esc(tr("Pick the .json file on this phone", "Chọn tệp .json trên máy này")) + "</small></span>" +
      '<span class="sy-go">' + ico("right") + "</span></button>" +
      "</div>" +
      '<input id="bkFile" type="file" hidden>' +
      '<p class="sy-note">' + esc(tr("Restoring never deletes anything: it adds events this phone does not have and takes over the settings.",
        "Phục hồi không xoá gì: chỉ thêm sự kiện máy này chưa có và lấy lại phần thiết lập.")) + "</p>");
    if (!n) box.querySelector("#bkInfo").textContent = tr("No events yet", "Chưa có sự kiện nào");
    fullArchive().then(function (a) {
      box.querySelector("#bkSave").disabled = false;
      box.querySelector("#bkSend").disabled = false;
      box.querySelector("#bkInfo").textContent = fmtBytes(a.size) + " · " + a.events + " " +
        (a.events === 1 ? tr("event", "sự kiện") : tr("events", "sự kiện")) + " · " + a.photos + " " +
        (a.photos === 1 ? tr("photo", "hình ảnh") : tr("photos", "hình ảnh"));
      var send = function () {
        var file = null;
        try { file = new File([a.blob], a.name, { type: "application/json" }); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: "Lịch Gia Đình" }).catch(function () { });
        } else {
          downloadBlob(a.blob, a.name);
          toast(isVi() ? "Đã tải tệp sao lưu" : "Backup downloaded");
        }
      };
      box.querySelector("#bkSave").onclick = function () {
        downloadBlob(a.blob, a.name);
        toast(isVi() ? "Đã lưu tệp sao lưu" : "Backup saved");
      };
      box.querySelector("#bkSend").onclick = send;
    }).catch(function () {
      box.querySelector("#bkInfo").textContent = isVi() ? "Không tạo được tệp trên máy này." : "Could not build the file on this device.";
    });
    var fin = box.querySelector("#bkFile");
    box.querySelector("#bkRestore").onclick = function () { fin.click(); };
    fin.onchange = function () {
      var f = fin.files && fin.files[0];
      if (!f) return;
      readTextFile(f).then(function (txt) {
        var obj = null;
        try { obj = JSON.parse(txt); } catch (e) { obj = null; }
        if (!obj || !obj.e) {
          toast(isVi() ? "Tệp này không phải bản sao lưu" : "That is not a backup file");
          return;
        }
        openRestoreSheet(obj);
      }).catch(function () {
        toast(isVi() ? "Không đọc được tệp" : "Could not read the file");
      });
    };
  }

  /* ----------------------------------------------------------- ICS import */
  /* Where each calendar keeps its export. Labels are the ones the English
     phone/browser UI actually shows, because that is what the family sees. */
  function sySources() {
    return [
      {
        id: "apple",
        name: "Apple iCloud",
        open: "https://www.icloud.com/calendar/",
        openLabel: tr("Open iCloud Calendar", "Mở iCloud Calendar"),
        steps: [
          tr("On a computer, open <b>icloud.com</b> and sign in to <b>Calendar</b>.",
            "Trên máy tính, mở <b>icloud.com</b> rồi vào <b>Calendar</b>."),
          tr("Click the <b>share icon</b> beside the calendar → turn on <b>Public Calendar</b> → <b>Copy Link</b>.",
            "Bấm <b>biểu tượng chia sẻ</b> cạnh lịch → bật <b>Public Calendar</b> → <b>Copy Link</b>."),
          tr("Open that link in a new tab and change <b>webcal://</b> to <b>https://</b> - the .ics file downloads.",
            "Mở liên kết đó ở tab mới, đổi <b>webcal://</b> thành <b>https://</b> - tệp .ics sẽ tải xuống."),
          tr("Turn <b>Public Calendar</b> off again: while it is on, anyone holding the link can read the calendar.",
            "Tắt lại <b>Public Calendar</b>: khi còn bật, ai có liên kết đều đọc được lịch.")
        ],
        warn: tr("The iPhone Calendar app has no export at all. On the phone alone you can reach <b>Calendars</b> → <b>ⓘ</b> → <b>Public Calendar</b> → <b>Share Link</b>, but iOS hands an .ics straight to Calendar instead of saving a file - so do this on a computer.",
          "App Lịch trên iPhone không có chức năng xuất. Nếu chỉ có điện thoại, bạn vào được <b>Calendars</b> → <b>ⓘ</b> → <b>Public Calendar</b> → <b>Share Link</b>, nhưng iOS đưa .ics thẳng vào Lịch chứ không lưu thành tệp - nên làm trên máy tính.")
      },
      {
        id: "google",
        name: "Google",
        open: "https://calendar.google.com/calendar/r/settings/export",
        openLabel: tr("Open Google export", "Mở trang xuất của Google"),
        steps: [
          tr("On a computer, open <b>calendar.google.com</b> → <b>Settings</b> (the gear).",
            "Trên máy tính, mở <b>calendar.google.com</b> → <b>Settings</b> (bánh răng)."),
          tr("<b>Import &amp; export</b> → <b>Export</b> downloads a .zip of every calendar. For one calendar: <b>My calendars</b> → ⋮ → <b>Settings and sharing</b> → <b>Export calendar</b>.",
            "<b>Import &amp; export</b> → <b>Export</b> tải một .zip gồm mọi lịch. Muốn một lịch: <b>My calendars</b> → ⋮ → <b>Settings and sharing</b> → <b>Export calendar</b>."),
          tr("Unzip it if needed, then send the .ics to this phone.",
            "Giải nén nếu cần, rồi gửi tệp .ics sang điện thoại này.")
        ],
        warn: tr("Google says plainly that the Google Calendar app cannot export - it only works on the web. No computer? In Safari choose <b>Request Desktop Website</b>, run the same export, and the .zip lands in Files; tap it once to unzip.",
          "Google ghi rõ app Google Lịch không xuất được, chỉ xuất trên web. Không có máy tính? Trong Safari chọn <b>Request Desktop Website</b>, làm đúng như trên, tệp .zip sẽ nằm trong Tệp; chạm một lần để giải nén.")
      },
      {
        id: "outlook",
        name: "Outlook",
        open: "https://outlook.live.com/calendar/0/options/calendar/sharedcalendars",
        openLabel: tr("Open Outlook calendar settings", "Mở cài đặt lịch Outlook"),
        steps: [
          tr("Open <b>outlook.com</b> → <b>Settings</b> → <b>Calendar</b> → <b>Shared calendars</b>.",
            "Mở <b>outlook.com</b> → <b>Settings</b> → <b>Calendar</b> → <b>Shared calendars</b>."),
          tr("Under <b>Publish a calendar</b> pick the calendar, choose <b>Can view all details</b>, then <b>Publish</b>.",
            "Ở mục <b>Publish a calendar</b> chọn lịch, chọn <b>Can view all details</b>, rồi bấm <b>Publish</b>."),
          tr("Copy the <b>ICS</b> link and open it in a browser on a computer - the .ics downloads.",
            "Sao chép liên kết <b>ICS</b> và mở bằng trình duyệt trên máy tính - tệp .ics sẽ tải xuống."),
          tr("Click <b>Unpublish</b> when you are done.",
            "Bấm <b>Unpublish</b> khi xong.")
        ],
        warn: tr("A work or school Microsoft 365 calendar can be blocked from publishing by the admin.",
          "Lịch Microsoft 365 của công ty/trường có thể bị quản trị viên chặn xuất bản.")
      }
    ];
  }
  function openIcsSheet(items) {
    if (!items) {
      var srcs = sySources();
      var box = sheetBase(syHead(tr("Import from a calendar", "Nhập từ lịch khác"),
        tr("iPhone and Android give a web page no way to read the calendar inside the phone, so it has to be exported once. Pick the calendar you use:",
          "iPhone và Android không cho trang web đọc lịch bên trong máy, nên phải xuất lịch một lần. Chọn lịch bạn đang dùng:")) +
        '<div class="seg sy-src" id="icsSrc">' + srcs.map(function (s, i) {
          return '<button type="button" data-src="' + s.id + '" class="' + (i === 0 ? "on" : "") + '">' +
            esc(s.name) + "</button>";
        }).join("") + "</div>" +
        '<div id="icsSteps"></div>' +
        '<label class="primary sy-pick">' + ico("file") + "<span>" + esc(tr("Choose the .ics file", "Chọn tệp .ics")) +
        '</span><input id="icsFile" type="file" hidden></label>' +
        '<div class="sy-help">' +
        "<p>" + tr("The file has to be in <b>Files</b> (<b>Downloads</b> or <b>iCloud Drive</b>) on this phone first. Sent by email? Long-press the attachment → <b>Save to Files</b> - tapping it opens Calendar instead.",
          "Tệp phải nằm trong <b>Tệp</b> (<b>Downloads</b> hoặc <b>iCloud Drive</b>) trên máy này trước đã. Nếu nhận qua email, nhấn giữ tệp đính kèm → <b>Save to Files</b> - chạm vào sẽ mở Lịch.") + "</p>" +
        "</div>" +
        '<p class="sy-note">' + esc(tr("Holidays are skipped and events you already have are not added twice.",
          "Ngày lễ được bỏ qua và sự kiện đã có không bị thêm trùng.")) + "</p>");
      var stepsEl = box.querySelector("#icsSteps");
      function paint(id) {
        var s = srcs.filter(function (x) { return x.id === id; })[0] || srcs[0];
        stepsEl.innerHTML =
          '<ol class="sy-steps">' + s.steps.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol>" +
          (s.warn ? '<p class="sy-warn">' + s.warn + "</p>" : "") +
          '<a class="sy-link" href="' + s.open + '" target="_blank" rel="noopener">' + ico("right") +
          "<span>" + esc(s.openLabel) + "</span></a>";
      }
      box.querySelectorAll("#icsSrc [data-src]").forEach(function (b) {
        b.onclick = function () {
          box.querySelectorAll("#icsSrc [data-src]").forEach(function (x) { x.classList.remove("on"); });
          b.classList.add("on");
          paint(b.getAttribute("data-src"));
        };
      });
      paint(srcs[0].id);
      var inp = box.querySelector("#icsFile");
      inp.onchange = function () {
        var f = inp.files && inp.files[0];
        if (!f) return;
        readTextFile(f).then(function (txt) {
          if (!/BEGIN:VCALENDAR/i.test(txt)) {
            toast(isVi() ? "Tệp này không phải lịch .ics" : "That is not an .ics calendar file");
            return;
          }
          var evs = icsEvents(txt);
          if (!evs.length) {
            toast(isVi() ? "Tệp lịch này không có sự kiện nào" : "That calendar has no events");
            return;
          }
          openIcsSheet(evs);
        }).catch(function () {
          toast(isVi() ? "Không đọc được tệp" : "Could not read the file");
        });
      };
      return;
    }
    showPreview(items, "ics");
  }

  /* ------------------------------------------------------------ share out */
  function openShareSheet() {
    var n = state.events.length;
    var withImg = state.events.filter(function (e) { return e.image; }).length;
    var box = sheetBase(syHead(tr("Share my events", "Chia sẻ sự kiện của tôi"),
      n ? (isVi() ? n + " sự kiện trên máy này. Gửi qua Zalo, Messages, AirDrop…"
        : n + " events on this phone. Send them with Zalo, Messages, AirDrop…")
        : tr("There are no events to share yet.", "Chưa có sự kiện nào để chia sẻ.")) +
      '<div class="sy-list">' +
      '<button class="sy-row" id="shLink" disabled><span class="sy-ico">' + ico("share") + '</span><span class="sy-tx"><b>' +
      esc(tr("Send a link", "Gửi liên kết")) + '</b><small>' +
      esc(withImg
        ? (isVi() ? "Mở một chạm · không kèm " + withImg + " hình ảnh" : "One tap · no photos (" + withImg + ")")
        : tr("Opens on the other phone in one tap", "Máy kia mở một chạm là xong")) +
      '</small></span><span class="sy-go">' + ico("right") + "</span></button>" +
      '<button class="sy-row" id="shCopy" disabled><span class="sy-ico">' + ico("file") + '</span><span class="sy-tx"><b>' +
      esc(tr("Copy the link", "Sao chép liên kết")) + '</b><small>' + esc(tr("Paste it in any chat", "Dán vào bất kỳ cuộc trò chuyện")) +
      '</small></span><span class="sy-go">' + ico("right") + "</span></button>" +
      '<button class="sy-row" id="shFile" disabled><span class="sy-ico">' + ico("download") + '</span><span class="sy-tx"><b>' +
      esc(tr("Send the full file", "Gửi tệp đầy đủ")) + "</b><small>" +
      esc(withImg ? (isVi() ? "Kèm " + withImg + " hình ảnh" : "With " + withImg + " photos") : (isVi() ? "Bản sao lưu .json" : ".json backup")) +
      '</small></span><span class="sy-go">' + ico("right") + "</span></button>" +
      "</div>" +
      '<p class="sy-note">' + esc(tr("The link carries the event text only. The file also carries the photos. Nothing is uploaded: you choose where to send it.",
        "Liên kết chỉ chứa nội dung sự kiện. Tệp có thêm hình ảnh. Không có gì được tải lên máy chủ: bạn tự chọn nơi gửi.")) + "</p>" +
      '<p class="sy-note" id="shState">' + esc(tr("Preparing…", "Đang chuẩn bị…")) + "</p>");
    if (!n) return;
    var st = box.querySelector("#shState");
    var say = function (t) { if (st) st.textContent = t || ""; };
    var enable = function (ids, on) {
      ids.forEach(function (id) { var b = box.querySelector("#" + id); if (b) b.disabled = !on; });
    };
    var payload = "", backup = null;
    say(tr("Preparing…", "Đang chuẩn bị…"));
    var linkReady = packShare(false).then(function (p) {
      payload = p;
      enable(["shLink", "shCopy"], true);
      var url = shareLink(payload);
      box.querySelector("#shLink").onclick = function () {
        if (navigator.share) {
          navigator.share({
            title: "Lịch Gia Đình",
            text: tr("My family calendar — tap to add these events", "Lịch Gia Đình — chạm để thêm các sự kiện này"),
            url: url
          }).catch(function () { });
        } else {
          copyText(url).then(function () { toast(isVi() ? "Đã sao chép liên kết" : "Link copied"); })
            .catch(function () { toast(url); });
        }
      };
      box.querySelector("#shCopy").onclick = function () {
        copyText(url).then(function () { toast(isVi() ? "Đã sao chép liên kết" : "Link copied"); })
          .catch(function () { toast(isVi() ? "Không sao chép được" : "Could not copy"); });
      };
    });
    var fileReady = fullBackup().then(function (b) {
      backup = b;
      enable(["shFile"], true);
      box.querySelector("#shFile").onclick = function () {
        if (!backup) return;
        var file = null;
        try { file = new File([backup.blob], backup.name, { type: "application/json" }); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: "Lịch Gia Đình" }).catch(function () { });
        } else {
          downloadBlob(backup.blob, backup.name);
          toast(isVi() ? "Đã tải tệp" : "File downloaded");
        }
      };
    }).catch(function () {
      say(isVi() ? "Không tạo được tệp sao lưu trên máy này." : "Could not build the backup file on this device.");
    });
    Promise.all([linkReady, fileReady]).then(function () {
      if (!backup) return;
      say((backup.photos
        ? (isVi() ? "Tệp " : "File ") + fmtBytes(backup.size) + " · " + backup.photos + (isVi() ? " hình ảnh" : " photos")
        : (isVi() ? "Tệp " : "File ") + fmtBytes(backup.size) + (isVi() ? " · không có hình ảnh" : " · no photos")));
    });
  }

  /* --------------------------------------------------------------- receive */
  function openReceiveSheet(parsed, fileName) {
    if (parsed) { showPreview(parsed, fileName || "share"); return; }
    var box = sheetBase(syHead(tr("Receive events", "Nhận sự kiện được chia sẻ"),
      tr("Open the link you were sent, paste it here, or pick the backup file.",
        "Mở liên kết được gửi, dán vào đây, hoặc chọn tệp sao lưu.")) +
      '<label class="fld">' + esc(tr("Link or code", "Liên kết hoặc mã")) + "</label>" +
      '<textarea id="syIn" class="sy-in" rows="3" placeholder="' +
      esc(tr("https://…/#share=…", "https://…/#share=…")) + '"></textarea>' +
      '<div class="sy-actions"><button class="primary" id="syGet">' + esc(tr("Open", "Mở")) + "</button>" +
      '<label class="filebtn" id="syPick">' + esc(tr("Pick a file", "Chọn tệp")) +
      '<input id="syFileIn" type="file" hidden></label></div>' +
      '<p class="sy-note">' + esc(tr("The backup file ends with .json (older .lichgd files still open). Holidays are skipped and events you already have are not added twice.",
        "Tệp sao lưu có đuôi .json (tệp .lichgd cũ vẫn mở được). Ngày lễ được bỏ qua và sự kiện đã có không bị thêm trùng.")) + "</p>");
    var run = function (txt, name) {
      var s = String(txt || "").trim();
      if (!s) return;
      if (/BEGIN:VCALENDAR/i.test(s)) {
        var evs = icsEvents(s);
        if (evs.length) { openIcsSheet(evs); return; }
        toast(isVi() ? "Tệp này không có sự kiện nào" : "No events in that file");
        return;
      }
      if (s.charAt(0) === "{" || /"e"\s*:/.test(s)) {
        try {
          var obj = JSON.parse(s);
          if (obj && obj.kind === "full" && obj.e) { openRestoreSheet(obj); return; }
          var evs2 = rowsToEvents(obj && obj.e ? obj.e : (Array.isArray(obj) ? obj : []));
          if (evs2.length) { showPreview(evs2, name || "share"); return; }
        } catch (e) { }
      }
      unpackShare(s).then(function (res) {
        if (res.events.length) showPreview(res.events, name || "share");
        else toast(isVi() ? "Không có sự kiện nào trong liên kết này" : "No events in that link");
      }).catch(function () {
        toast(isVi() ? "Liên kết hoặc mã không hợp lệ" : "That link or code is not valid");
      });
    };
    box.querySelector("#syGet").onclick = function () {
      run(box.querySelector("#syIn").value, "share");
    };
    var fin = box.querySelector("#syFileIn");
    fin.onchange = function () {
      var f = fin.files && fin.files[0];
      if (!f) return;
      readTextFile(f).then(function (txt) { run(txt, f.name); })
        .catch(function () { toast(isVi() ? "Không đọc được tệp" : "Could not read the file"); });
    };
  }

  /* --------------------------------------------------------------- preview */
  function showPreview(items, source) {
    var opt = { hol: true, dedupe: true, past: source === "ics" };
    var warn = (source === "link" && IOS && !isStandalone())
      ? '<p class="sy-warn">' + esc(tr("You opened this in Safari. If you use the app from the Home Screen, open the app, tap Receive and paste the link there - a Home Screen app keeps its own events.",
        "Bạn đang mở trong Safari. Nếu dùng app ngoài màn hình chính, hãy mở app, vào Nhận sự kiện và dán liên kết ở đó - app ngoài màn hình chính lưu sự kiện riêng.")) + "</p>"
      : "";
    var box = sheetBase(syHead(tr("Ready to import", "Sẵn sàng nhập"),
      tr("Have a look, then add the ones you want.", "Xem qua rồi thêm những mục bạn muốn.")) +
      warn +
      '<div class="sy-sum" id="sySum"></div>' +
      '<div class="sy-opts">' +
      '<button class="sy-tog" data-opt="hol"><i>' + ico("check") + "</i>" + esc(tr("Skip holidays", "Bỏ qua ngày lễ")) + "</button>" +
      '<button class="sy-tog" data-opt="dedupe"><i>' + ico("check") + "</i>" + esc(tr("Skip events I already have", "Bỏ qua sự kiện đã có")) + "</button>" +
      '<button class="sy-tog" data-opt="past"><i>' + ico("check") + "</i>" + esc(tr("Skip events that already passed", "Bỏ qua sự kiện đã qua")) + "</button>" +
      "</div>" +
      '<div class="sy-preview" id="syPrev"></div>' +
      '<div class="sy-actions"><button class="primary" id="syGo"></button>' +
      '<button class="ghost" id="syBack">' + esc(tr("Back", "Quay lại")) + "</button></div>");
    var sumEl = box.querySelector("#sySum"), prevEl = box.querySelector("#syPrev"),
      goEl = box.querySelector("#syGo"), plan = null;

    function pill(cls, n, label) {
      return n ? '<span class="sy-pill ' + cls + '">' + n + " " + esc(label) + "</span>" : "";
    }
    function paint() {
      plan = planIncoming(items, opt);
      sumEl.innerHTML = pill("add", plan.add.length, tr("to add", "sẽ thêm")) +
        pill("hol", plan.hol.length, plan.hol.length === 1 ? tr("holiday", "ngày lễ") : tr("holidays", "ngày lễ")) +
        pill("dup", plan.dup.length, tr("already have", "đã có")) +
        pill("past", plan.past, tr("passed", "đã qua"));
      var rows = plan.add.slice(0, 14).map(function (e) {
        return '<div class="sy-item"><span>' + esc(syWhen(e)) + "</span><b>" + esc(e.title) + "</b></div>";
      }).join("");
      if (!plan.add.length) rows = '<div class="sy-empty">' + esc(tr("Nothing new to add.", "Không có gì mới để thêm.")) + "</div>";
      else if (plan.add.length > 14) rows += '<div class="sy-more">+ ' + (plan.add.length - 14) + " " + esc(tr("more", "mục nữa")) + "</div>";
      prevEl.innerHTML = rows;
      goEl.textContent = plan.add.length
        ? (isVi() ? "Thêm " + plan.add.length + " sự kiện" : "Add " + plan.add.length + " events")
        : (isVi() ? "Không có gì để thêm" : "Nothing to add");
      goEl.disabled = !plan.add.length;
    }
    box.querySelectorAll("[data-opt]").forEach(function (b) {
      var k = b.getAttribute("data-opt");
      b.classList.toggle("on", !!opt[k]);
      b.onclick = function () {
        opt[k] = !opt[k];
        b.classList.toggle("on", opt[k]);
        paint();
      };
    });
    goEl.onclick = function () { if (plan && plan.add.length) saveIncoming(plan.add); };
    box.querySelector("#syBack").onclick = function () { openSyncSheet(); };
    paint();
  }

  /* ------------------------------------------------------- share link boot */
  function checkShareHash() {
    var m = /[#&]share=([A-Za-z0-9\-_]+)/.exec(location.hash || "");
    if (!m) return;
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { }
    unpackShare(m[1]).then(function (res) {
      if (!res.events.length) return;
      setTimeout(function () { openReceiveSheet(res.events, "link"); }, 300);
    }).catch(function () { });
  }
  window.addEventListener("hashchange", checkShareHash);
  setTimeout(checkShareHash, 700);

  window.__lich = { state: state, Lunar: L, School: S, openDay: openDay,
    work: { day: workDay, mode: workMode, save: saveWork, preview: workPreview, monday: mondayISO },
    types: { list: function () { return EV_ORDER.map(function (t) { return { id: t, name: evTypeName(t), hidden: !!EV_TYPES[t].hidden, builtin: !!EV_TYPES[t].builtin, opt: isOptType(t) }; }); },
      add: typeAdd, rename: typeRename, update: typeUpdate, hide: typeHide, dialog: openTypeDialog, chips: typeChipHTML,
      opts: optTypeIds, on: optTypeOn, setOn: typeSetOn, snapshot: typesSnapshot },
    sync: {
      open: openSyncSheet, ics: openIcsSheet, share: openShareSheet, receive: openReceiveSheet,
      parseIcs: parseIcs, icsEvents: icsEvents, plan: planIncoming, add: addEvents,
      pack: packShare, unpack: unpackShare, link: shareLink, rows: rowsToEvents,
      backup: fullBackup, photo: imageToDataUrl,
      archive: fullArchive, restore: restoreArchive, state: fullState, buildIcs: buildIcs,
      push: pushToCalendar, pushSheet: openPushSheet, backupSheet: openBackupSheet, restoreSheet: openRestoreSheet,
      isHol: isHolidayTitle, evHol: eventIsHoliday, preview: showPreview, clean: cleanIncoming
    } };
  document.getElementById("bgA").style.opacity = "1";
  document.getElementById("bgB").style.opacity = "0";
  boot();
})();
