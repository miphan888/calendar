(function () {
  "use strict";
  var L = window.Lunar;
  var H = window.Holidays;
  var S = window.School;
  var V = window.VanKhan;

  var MONTHS = ["", "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
  var WK = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  var TABS = [
    ["cal", "Lịch", "cal"],
    ["convert", "Đổi ngày", "swap"],
    ["prayer", "Văn khấn", "scroll"],
    ["events", "Sự kiện", "plus"],
    ["settings", "Cài đặt", "gear"]
  ];
  var ICONS = {
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3.5v3M16 3.5v3M4 10h16"/>',
    swap: '<path d="M7 8h11M15 5l3 3-3 3M17 16H6M9 13l-3 3 3 3"/>',
    scroll: '<path d="M7 4.5h8.5A2.5 2.5 0 0 1 18 7v12.5l-3-1.4-3 1.4-3-1.4L6 19.5V7A2.5 2.5 0 0 1 8.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M18.2 5.8l-1.4 1.4M7.2 16.8l-1.4 1.4"/>',
    left: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    right: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
    today: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3.5v3M16 3.5v3M4 10h16"/><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none"/>',
    close: '<path d="M7 7l10 10M17 7 7 17"/>',
    student: '<path d="M3 10 12 6l9 4-9 4-9-4z"/><path d="M7 12.2V16c0 .5 2.2 2.2 5 2.2s5-1.7 5-2.2v-3.8"/>',
    pdf: '<path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5A1 1 0 0 1 7 3.5z"/><path d="M14 3.5V8h4"/>',
    doc: '<path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5A1 1 0 0 1 7 3.5z"/><path d="M9 12.5h6M9 16h6"/>',
    image: '<rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="9" cy="10" r="1.3"/><path d="m5.5 16 3.8-3 2.4 1.8 2.2-1.6L18.5 16"/>',
    print: '<path d="M7 8V4.5h10V8"/><path d="M6 14h12v5.5H6z"/><path d="M6 10.5h12a1 1 0 0 1 1 1V15H5v-3.5a1 1 0 0 1 1-1z"/>'
  };
  function ico(name) {
    return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  var now = new Date();
  var state = {
    view: "cal",
    mode: "year",
    y: now.getFullYear(),
    m: now.getMonth() + 1,
    student: false,
    events: [],
    profile: { husband: "", wife: "", children: [], address: "", hometown: "", hoNoi: "", hoNgoai: "" },
    prefs: { bgOn: [], interval: 45, veil: 12, student: false },
    backgrounds: [],
    info: { lan: "", local: "" },
    sheet: null,
    conv: null,
    prayerId: null,
    prayerDate: iso(now.getFullYear(), now.getMonth() + 1, now.getDate()),
    q: "",
    bgSize: {}
  };
  var bgLayer = 0;
  var bgShown = "";
  var bgTimer = 0;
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
    { id: "IMG_2995.jpeg", kind: "shipped" }
  ];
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
    var d = new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
  }
  function lunOf(y, m, d) { return L.solarToLunarCached(d, m, y); }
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
    document.getElementById("sheet").addEventListener("click", function (e) {
      if (e.target.id === "sheet") closeSheet();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSheet();
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      if (state.view !== "cal") return;
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    });
    var touchX = 0;
    var main = document.getElementById("main");
    main.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    main.addEventListener("touchend", function (e) {
      if (state.view !== "cal" || state.mode !== "month") return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 56) move(dx < 0 ? 1 : -1);
    });
    window.addEventListener("resize", function () { scaleA4(); armBg(); });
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
  function finishBoot() {
    if (!state.profile.children) state.profile.children = [];
    if (!state.prefs.bgOn.length) state.prefs.bgOn = SHIPPED.map(function (b) { return b.id; });
    if (state.prefs.veil == null || state.prefs.veil === 32 || state.prefs.veil === 12) state.prefs.veil = 0;
    state.student = !!state.prefs.student;
    applyVeil();
    measureBgs().then(function () { armBg(true); });
    render();
  }

  function bindTabs() {
    document.getElementById("tab").innerHTML = TABS.map(function (t) {
      return '<button class="tabbtn" data-view="' + t[0] + '">' + ico(t[2]) + t[1] + "</button>";
    }).join("");
    document.getElementById("tab").addEventListener("click", function (e) {
      var b = e.target.closest("[data-view]");
      if (!b) return;
      state.view = b.getAttribute("data-view");
      closeSheet();
      render();
    });
  }

  function render() {
    document.querySelectorAll(".tabbtn").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-view") === state.view);
    });
    var top = document.getElementById("top");
    var main = document.getElementById("main");
    top.innerHTML = headerHTML();
    top.onclick = onHeader;
    top.onchange = onHeaderChange;
    if (state.view === "cal") main.innerHTML = state.mode === "year" ? yearHTML() : monthHTML();
    else if (state.view === "convert") main.innerHTML = convPageHTML();
    else if (state.view === "prayer") main.innerHTML = prayerHTML();
    else if (state.view === "events") main.innerHTML = eventsHTML();
    else main.innerHTML = settingsHTML();
    main.onclick = onMain;
    main.onchange = onMainChange;
    mountPrint();
    if (state.view === "convert") requestAnimationFrame(initConv);
    if (state.view === "prayer" && state.prayerId) requestAnimationFrame(fitPreview);
    if (state.sheet) paintSheet();
  }

  function headerHTML() {
    var sub;
    if (state.view !== "cal") {
      var vn = L.zonedParts(Date.now(), 7);
      var lvn = lunOf(vn.year, vn.month, vn.day);
      sub = "Việt Nam " + vn.day + "/" + vn.month + " · " + L.yearCanChi(lvn.year).text;
    } else if (state.mode === "year") {
      var tet = L.lunarToSolar(1, 1, state.y, 0);
      sub = "Tết " + (tet ? tet.day + "/" + tet.month : "") + " · " + L.yearCanChi(state.y).text;
    } else {
      var lun1 = lunOf(state.y, state.m, 1);
      var last = daysIn(state.y, state.m);
      var lunN = lunOf(state.y, state.m, last);
      var span = L.monthLabel(lun1.month, lun1.leap);
      if (lunN.month !== lun1.month || lunN.year !== lun1.year) span += " – " + L.monthLabel(lunN.month, lunN.leap);
      sub = span + " · " + L.yearCanChi(lun1.year).text;
    }
    var navLabel = state.mode === "year" ? String(state.y) : MONTHS[state.m] + " " + state.y;
    var nav = state.view === "cal"
      ? '<div class="nav"><button class="navbtn" data-act="prev" aria-label="Trước">' + ico("left") +
        '</button><button class="navlabel" data-act="today" title="Về hôm nay">' + esc(navLabel) +
        '</button><button class="navbtn" data-act="next" aria-label="Sau">' + ico("right") + "</button></div>"
      : "";
    var seg = state.view === "cal"
      ? '<div class="seg"><button data-act="year" class="' + (state.mode === "year" ? "on" : "") + '">Năm</button><button data-act="month" class="' + (state.mode === "month" ? "on" : "") + '">Tháng</button></div>'
      : "";
    var student = state.view === "cal"
      ? '<label class="switch' + (state.student ? " on" : "") + '" title="Student Calendar">' + ico("student") +
        '<input type="checkbox" id="stu"' + (state.student ? " checked" : "") + '><span class="sw-txt">Học</span></label>'
      : "";
    return '<div class="bar' + (state.view === "cal" ? "" : " slim") + '">' +
      '<div class="bar-left"><div class="brand"><img src="' + url("apple-touch-icon.png") + '" alt="Lịch Việt"></div>' +
      '<div class="who"><div class="title">Lịch <em>Việt</em></div><div class="sub">' + esc(sub) + "</div></div></div>" +
      nav + '<div class="bar-right">' + seg + student + "</div></div>";
  }
  function onHeader(e) {
    var el = e.target.closest ? e.target.closest("[data-act]") : null;
    var act = el && el.getAttribute("data-act");
    if (act === "month" || act === "year") { state.mode = act; render(); }
    else if (act === "prev") move(-1);
    else if (act === "next") move(1);
    else if (act === "today") { var t = today(); state.y = t.y; state.m = t.m; render(); }
  }
  function onHeaderChange(e) {
    if (e.target.id === "stu") {
      state.student = e.target.checked;
      state.prefs.student = state.student;
      api("/api/prefs", { method: "POST", body: state.prefs }).catch(function () {});
      render();
    }
  }

  function monthHTML() {
    var y = state.y, m = state.m;
    var last = daysIn(y, m);
    var html = '<div class="wrap month"><div class="wk">' + WK.map(function (w) { return "<span>" + w + "</span>"; }).join("") + "</div>";
    if (state.student) {
      html += '<div class="sch-legend">' +
        '<span><i class="lg-closed"></i>Nghỉ</span>' +
        '<span><i class="lg-summer"></i>Hè</span>' +
        '<span><i class="lg-prep"></i>Prep</span>' +
        '<span><i class="lg-insvc"></i>Học vụ</span>' +
        '<span><i class="lg-min"></i>Tan sớm</span></div>';
    }
    html += '<div class="grid">';
    var start = new Date(y, m - 1, 1).getDay();
    var prevN = daysIn(shift(y, m, -1).y, shift(y, m, -1).m);
    var cells = 42;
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
      html += dayCell(yy, mm, dayNum, out, i % 7 === 0);
    }
    html += "</div></div>";
    return html;
  }

  function dayCell(y, m, d, out, sun) {
    var lun = lunOf(y, m, d);
    var hol = holsOf(y, m, d, lun);
    var ev = eventsOn(y, m, d, lun);
    var t = today();
    var cls = "day" + (out ? " out" : "") + (sun ? " sun" : "");
    if (t.y === y && t.m === m && t.d === d) cls += " today";
    if (!lun.leap && lun.month === 1 && lun.day <= 3) cls += " tet";
    else if (!lun.leap && ((lun.month === 12 && lun.day === 23) || (lun.month === 12 && lun.day >= 29))) cls += " gold";
    var lunarTxt = lun.day === 1 ? ("1/" + lun.month + (lun.leap ? "*" : "")) : String(lun.day);
    var dots = "";
    var seen = {};
    hol.forEach(function (h) {
      if (seen[h.kind]) return;
      seen[h.kind] = 1;
      dots += '<i class="' + h.kind + '"></i>';
    });
    if (ev.length) dots += '<i class="ev"></i>';
    var sch = "";
    if (state.student) {
      var info = S.lookup(iso(y, m, d));
      if (info && info.kind === "min") {
        cls += " sch-min";
        sch = '<span class="sch min">' + esc(info.code || "M") + "</span>";
      } else if (info && info.off) {
        cls += " sch-off sch-" + info.kind;
        sch = '<span class="sch ' + info.kind + '">' + esc(info.chip || "") + "</span>";
      } else if (info && info.chip) {
        cls += " sch-day";
        sch = '<span class="sch school">' + esc(info.chip) + "</span>";
      }
    }
    var thumb = "";
    var withImg = ev.filter(function (e) { return e.image; })[0];
    if (withImg && !out) thumb = '<img class="thumb-dot" alt="" src="' + esc(evImg(withImg)) + '">';
    var dotRow = sch ? "" : '<div class="dots">' + dots + "</div>";
    return '<button class="' + cls + '" data-date="' + iso(y, m, d) + '"><div class="n">' + d +
      '</div><div class="l' + (lun.day === 1 || lun.day === 15 ? " one" : "") + '">' + lunarTxt +
      "</div>" + dotRow + sch + thumb + "</button>";
  }

  function yearHTML() {
    var y = state.y;
    var now = new Date();
    var tallCard = window.matchMedia && window.matchMedia("(min-width: 700px) and (min-height: 700px)").matches;
    var html = '<div class="wrap year"><div class="year-grid">';
    for (var m = 1; m <= 12; m++) {
      var isNow = y === now.getFullYear() && m === now.getMonth() + 1;
      html += '<button class="mini' + (isNow ? " now" : "") + '" data-month="' + m + '"><h3>' + MONTHS[m] + "</h3>";
      var start = new Date(y, m - 1, 1).getDay();
      var last = daysIn(y, m);
      var weeks = tallCard ? 6 : Math.ceil((start + last) / 7);
      html += '<div class="wk">' + WK.map(function (w) { return "<span>" + w + "</span>"; }).join("") +
        '</div><div class="grid"' + (weeks !== 6 ? ' style="grid-template-rows:repeat(' + weeks + ',minmax(0,1fr))"' : "") + ">";
      for (var i = 0; i < weeks * 7; i++) {
        if (i < start || i >= start + last) { html += '<div class="day"></div>'; continue; }
        var d = i - start + 1;
        var lun = lunOf(y, m, d);
        var t = today();
        var cls = "day" + (i % 7 === 0 ? " sun" : "") + (t.y === y && t.m === m && t.d === d ? " today" : "") +
          (lun.day === 1 ? " l1" : "");
        if (!lun.leap && lun.month === 1 && lun.day <= 3) cls += " tet";
        var sinfo = state.student ? S.lookup(iso(y, m, d)) : null;
        var sdot = "";
        if (sinfo && sinfo.kind === "min") { cls += " sch-min"; sdot = '<i class="smin"></i>'; }
        else if (sinfo && sinfo.off) { cls += " sch-off sch-" + sinfo.kind; sdot = '<i class="soff"></i>'; }
        var mark = holsOf(y, m, d, lun).length || eventsOn(y, m, d, lun).length;
        html += '<div class="' + cls + '"><div class="n">' + d + '</div><div class="l">' + (lun.day === 1 ? "1/" + lun.month : lun.day) +
          '</div><div class="dots">' + sdot + (mark ? '<i class="lunar"></i>' : "") + "</div></div>";
      }
      html += "</div></button>";
    }
    html += "</div></div>";
    return html;
  }

  function onMain(e) {
    var date = e.target.closest && e.target.closest("[data-date]");
    if (date && state.view === "cal") { openDay(date.getAttribute("data-date")); return; }
    var month = e.target.closest && e.target.closest("[data-month]");
    if (month) { state.m = +month.getAttribute("data-month"); state.mode = "month"; render(); return; }
    var act = e.target.getAttribute && e.target.getAttribute("data-act");
    if (!act && e.target.closest) {
      var b = e.target.closest("[data-act]");
      act = b && b.getAttribute("data-act");
    }
    if (act === "prev") move(-1);
    if (act === "next") move(1);
    if (act === "today") {
      var t = today();
      state.y = t.y; state.m = t.m; render();
    }
    if (act === "open-prayer") {
      state.prayerId = e.target.getAttribute("data-id");
      state.view = "prayer";
      render();
    }
    if (act === "back-prayer") { state.prayerId = null; render(); }
    if (act === "add-event") openEventForm(state.sheet);
    if (act === "save-event") saveEvent();
    if (act === "del-event") deleteEvent(e.target.getAttribute("data-id"));
    if (act === "edit-event") openEventForm(null, e.target.getAttribute("data-id"));
    if (act === "add-kid") { state.profile.children.push(""); render(); }
    if (act === "rm-kid") { state.profile.children.splice(+e.target.getAttribute("data-i"), 1); saveProfile(); }
    if (act === "save-profile") saveProfile();
    if (act === "toggle-bg") toggleBg(e.target.closest("[data-bg]").getAttribute("data-bg"));
    if (act === "export-img") exportImage();
    if (act === "export-pdf") exportPdf();
    if (act === "export-docx") exportDocx();
    if (act === "export-print") window.print();
    if (act === "pick-prayer") {
      state.prayerId = e.target.closest("[data-id]").getAttribute("data-id");
      render();
    }
    if (act === "use-today") {
      var t2 = today();
      state.prayerDate = iso(t2.y, t2.m, t2.d);
      render();
    }
  }
  function onMainChange(e) {
    if (e.target.id === "pq") { state.q = e.target.value; renderListOnly(); return; }
    if (e.target.id === "pdate") { state.prayerDate = e.target.value; render(); }
    if (e.target.name === "anchor" || e.target.name === "repeat") return;
    if (e.target.id === "veilRange") {
      state.prefs.veil = +e.target.value;
      applyVeil();
      savePrefs();
    }
    if (e.target.id === "interval") {
      state.prefs.interval = +e.target.value;
      savePrefs();
      armBg(true);
    }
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

  function openDay(id) {
    state.sheet = id;
    paintSheet();
  }
  function closeSheet() {
    state.sheet = null;
    document.getElementById("sheet").hidden = true;
  }
  function paintSheet() {
    var id = state.sheet;
    if (!id) return;
    var p = id.split("-");
    var y = +p[0], m = +p[1], d = +p[2];
    var lun = lunOf(y, m, d);
    var cc = L.dayCanChi(lun.jd);
    var yc = L.yearCanChi(lun.year);
    var mc = L.monthCanChi(lun.month, lun.year);
    var hol = holsOf(y, m, d, lun);
    var ev = eventsOn(y, m, d, lun);
    var tiet = L.tietKhi(d, m, y);
    var school = state.student ? S.lookup(id) : null;
    var vn = L.zonedParts(Date.now(), 7);
    var html = '<div class="sheet"><div class="grab"></div><div style="display:flex;align-items:flex-start"><div class="grow"><h2>' +
      d + " " + MONTHS[m] + " " + y + "</h2><p class=\"muted\" style=\"margin:4px 0 0\">" + esc(L.phrase(lun)) + "</p></div>" +
      '<button class="x" id="sheetx" aria-label="Đóng">' + ico("close") + "</button></div>";
    html += '<p style="margin:8px 0 0">Ngày ' + esc(cc.text) + " · tháng " + esc(mc.text) + " · năm " + esc(yc.text) + "</p>";
    if (tiet.starts) html += '<p class="muted">Tiết ' + esc(tiet.name) + "</p>";
    if (vn.year === y && vn.month === m && vn.day === d) html += '<p class="muted">Hôm nay theo giờ Việt Nam</p>';
    if (hol.length) {
      html += '<div class="hol">' + hol.map(function (h) {
        return '<span class="' + h.kind + '">' + esc(h.name) + "</span>";
      }).join("") + "</div>";
    }
    if (school) {
      html += '<p><b>' + esc(school.district) + " " + esc(school.year) + "</b><br>" +
        esc(school.note || (school.off ? "Không có học sinh" : "Ngày học")) +
        (school.code ? " · minimum " + school.code : "") + "</p>";
    }
    ev.forEach(function (item) {
      html += '<div class="evrow">' + (item.image ? '<img alt="" src="' + esc(evImg(item)) + '">' : "") +
        '<div class="grow"><b>' + esc(item.title) + "</b><div class=\"muted\">" + esc(item.note || "") +
        (item.repeat === "yearly" ? " · hằng năm" : "") + "</div></div>" +
        '<button class="ghost" data-act="edit-event" data-id="' + item.id + '">Sửa</button></div>';
    });
    var suggested = V.suggest(lun);
    if (H.tatNien(lun, L)) suggested = suggested.concat(V.items.filter(function (it) { return it.id === "tat-nien"; }));
    if (suggested.length) {
      html += '<div class="hol">' + suggested.map(function (it) {
        return '<button class="ghost" data-act="open-prayer" data-id="' + it.id + '">' + esc(it.title) + "</button>";
      }).join("") + "</div>";
    }
    html += '<div class="actions"><button class="primary" data-act="add-event">' + ico("plus") + " Thêm sự kiện</button></div></div>";
    var sheet = document.getElementById("sheet");
    sheet.hidden = false;
    sheet.innerHTML = html;
    sheet.querySelector("#sheetx").onclick = closeSheet;
    sheet.querySelector(".sheet").onclick = function (e) {
      var b = e.target.closest("[data-act]");
      if (!b) return;
      var act = b.getAttribute("data-act");
      if (act === "add-event") openEventForm(id);
      if (act === "edit-event") openEventForm(id, b.getAttribute("data-id"));
      if (act === "open-prayer") {
        state.prayerId = b.getAttribute("data-id");
        state.prayerDate = id;
        state.view = "prayer";
        closeSheet();
        render();
      }
    };
  }

  function openEventForm(dateId, eventId) {
    var ev = eventId ? state.events.filter(function (x) { return x.id === eventId; })[0] : null;
    var parts = (dateId || iso(state.y, state.m, 1)).split("-");
    var lun = lunOf(+parts[0], +parts[1], +parts[2]);
    var anchor = ev ? ev.anchor : "solar";
    var month = ev ? ev.month : (anchor === "lunar" ? lun.month : +parts[1]);
    var day = ev ? ev.day : (anchor === "lunar" ? lun.day : +parts[2]);
    state.sheet = "form";
    var sheet = document.getElementById("sheet");
    sheet.hidden = false;
    sheet.innerHTML = '<div class="sheet"><div class="grab"></div><h2>' + (ev ? "Sửa sự kiện" : "Sự kiện") +
      '</h2><label class="fld">Tên</label><input id="evTitle" value="' + esc(ev ? ev.title : "") + '">' +
      '<label class="fld">Ghi chú</label><textarea id="evNote">' + esc(ev ? ev.note : "") + "</textarea>" +
      '<div class="seg" style="margin-top:10px"><button type="button" data-anchor="solar" class="' + (anchor === "solar" ? "on" : "") +
      '">Dương lịch</button><button type="button" data-anchor="lunar" class="' + (anchor === "lunar" ? "on" : "") + '">Âm lịch</button></div>' +
      '<div class="row3"><div><label class="fld">Ngày</label><input id="evDay" type="number" min="1" max="31" value="' + day +
      '"></div><div><label class="fld">Tháng</label><input id="evMonth" type="number" min="1" max="12" value="' + month +
      '"></div><div><label class="fld">Năm</label><input id="evYear" type="number" placeholder="mọi năm" value="' +
      (ev && ev.year ? ev.year : (ev ? "" : parts[0])) + '"></div></div>' +
      '<label class="check"><input id="evLeap" type="checkbox"' + (ev && ev.leap ? " checked" : "") + ">Tháng nhuận</label>" +
      '<div class="seg"><button type="button" data-repeat="yearly" class="' + (!ev || ev.repeat === "yearly" ? "on" : "") +
      '">Hằng năm</button><button type="button" data-repeat="once" class="' + (ev && ev.repeat === "once" ? "on" : "") + '">Một lần</button></div>' +
      '<label class="fld">Hình nhỏ</label><input id="evImg" type="file" accept="image/*">' +
      '<div class="actions"><button class="primary" id="evSave">Lưu</button>' +
      (ev ? '<button class="ghost" id="evDel">Xóa</button>' : "") +
      '<button class="ghost" id="evCancel">Đóng</button></div></div>';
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
    sheet.querySelector("#evCancel").onclick = function () { if (dateId && dateId !== "form") openDay(dateId); else closeSheet(); };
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
    var body = {
      title: box.querySelector("#evTitle").value.trim() || "Sự kiện",
      note: box.querySelector("#evNote").value.trim(),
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
      if (backDate && backDate !== "form") openDay(backDate);
      else { closeSheet(); render(); }
    }).catch(function (err) { alert(err.message || "Không lưu được"); });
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

  var DOW = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  /* ---- converter: swipe the solar date, read the lunar date below ---- */
  var CONV_Y0 = 1900;
  var CONV_Y1 = 2100;

  function convPageHTML() {
    return '<div class="page"><section class="panel conv">' +
      '<div class="conv-top"><h2>Đổi ngày</h2><p>Chỉ ngày, không cần giờ. Kéo ngày, tháng, năm.</p></div>' +
      '<div class="conv-solar">' +
        '<div class="conv-solar-head"><p class="conv-k">Dương lịch</p><p class="conv-dow" id="convDow"></p></div>' +
        '<div class="conv-wlabels"><span>Ngày</span><span>Tháng</span><span class="year">Năm</span></div>' +
        '<div class="conv-wheels">' +
          '<div class="conv-wcol"><div class="conv-wheel" id="wDay" tabindex="0" role="listbox" aria-label="Ngày dương"></div></div>' +
          '<div class="conv-wcol"><div class="conv-wheel" id="wMonth" tabindex="0" role="listbox" aria-label="Tháng dương"></div></div>' +
          '<div class="conv-wcol year"><div class="conv-wheel" id="wYear" tabindex="0" role="listbox" aria-label="Năm dương"></div></div>' +
        "</div>" +
        '<p class="conv-full" id="convFull"></p>' +
      "</div>" +
      '<div class="conv-divider"></div>' +
      '<div class="conv-lunar" id="convLunar"></div>' +
    "</section></div>";
  }

  function buildWheel(id, min, max, value) {
    var el = document.getElementById(id);
    if (!el) return;
    var html = "";
    for (var v = min; v <= max; v++) {
      html += '<div class="wi' + (v === value ? " on" : "") + '" role="option" data-i="' + (v - min) + '" data-v="' + v + '"' +
        (v === value ? ' aria-selected="true"' : "") + ">" + v + "</div>";
    }
    el.innerHTML = html;
    el._on = el.querySelector(".wi.on");
    el._lock = true;
    if (el._lockTimer) clearTimeout(el._lockTimer);
    requestAnimationFrame(function () {
      var item = el.querySelector(".wi");
      var itemH = item ? item.offsetHeight : 46;
      el.scrollTop = (value - min) * itemH;
      el._lockTimer = setTimeout(function () {
        var items = el.children;
        var idx = value - min;
        if (idx < 0 || idx >= items.length) { el._lock = false; return; }
        for (var k = 0; k < items.length; k++) {
          items[k].classList.toggle("on", k === idx);
          if (k === idx) items[k].setAttribute("aria-selected", "true");
          else items[k].removeAttribute("aria-selected");
        }
        el._on = items[idx];
        el.scrollTop = idx * itemH;
        el._lock = false;
      }, 120);
    });
    if (!el._bound) { bindWheel(el); el._bound = true; }
  }

  function bindWheel(el) {
    var timer = null;
    el.addEventListener("scroll", function () {
      if (el._lock) return;
      if (!el._raf) {
        el._raf = requestAnimationFrame(function () {
          el._raf = 0;
          markWheel(el);
        });
      }
      if (timer) clearTimeout(timer);
      timer = setTimeout(applyConv, 90);
    }, { passive: true });
    el.addEventListener("click", function (e) {
      var item = e.target.closest ? e.target.closest(".wi") : null;
      if (!item) return;
      el._lock = false;
      if (el._lockTimer) clearTimeout(el._lockTimer);
      var first = el.querySelector(".wi");
      var itemH = first ? first.offsetHeight : 46;
      el.scrollTo({ top: (+item.getAttribute("data-i")) * itemH, behavior: "smooth" });
    });
    el.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      var first = el.querySelector(".wi");
      var itemH = first ? first.offsetHeight : 46;
      el.scrollBy({ top: (e.key === "ArrowDown" ? 1 : -1) * itemH, behavior: "smooth" });
    });
  }

  function wheelIndex(el) {
    var first = el.querySelector(".wi");
    var itemH = first ? first.offsetHeight : 46;
    var n = el.children.length;
    var i = Math.round(el.scrollTop / itemH);
    if (i < 0) i = 0;
    if (i >= n) i = n - 1;
    return i;
  }

  function snapWheel(el, idx) {
    var first = el.querySelector(".wi");
    if (!first) return;
    var itemH = first.offsetHeight;
    var target = idx * itemH;
    if (Math.abs(el.scrollTop - target) > 0.5) {
      el.scrollTo({ top: target, behavior: "smooth" });
    }
  }

  function markWheel(el) {
    var i = wheelIndex(el);
    var item = el.children[i];
    if (!item || el._on === item) return;
    if (el._on) {
      el._on.classList.remove("on");
      el._on.removeAttribute("aria-selected");
    }
    item.classList.add("on");
    item.setAttribute("aria-selected", "true");
    el._on = item;
  }

  function applyConv() {
    var dEl = document.getElementById("wDay");
    var mEl = document.getElementById("wMonth");
    var yEl = document.getElementById("wYear");
    if (!dEl || !mEl || !yEl || !state.conv) return;
    var dIdx = wheelIndex(dEl);
    var mIdx = wheelIndex(mEl);
    var yIdx = wheelIndex(yEl);
    var y = +yEl.children[yIdx].getAttribute("data-v");
    var m = +mEl.children[mIdx].getAttribute("data-v");
    var d = +dEl.children[dIdx].getAttribute("data-v");
    snapWheel(yEl, yIdx);
    snapWheel(mEl, mIdx);
    var max = daysIn(y, m);
    if (dEl.children.length !== max) {
      d = Math.min(d, max);
      buildWheel("wDay", 1, max, d);
    } else {
      snapWheel(dEl, dIdx);
    }
    state.conv = { y: y, m: m, d: d };
    paintConv();
  }

  function paintConv() {
    var c = state.conv;
    if (!c) return;
    var lun = L.solarToLunarCached(c.d, c.m, c.y);
    var dowEl = document.getElementById("convDow");
    var fullEl = document.getElementById("convFull");
    var box = document.getElementById("convLunar");
    if (!dowEl || !fullEl || !box) return;
    dowEl.textContent = DOW[new Date(c.y, c.m - 1, c.d).getDay()];
    fullEl.textContent = c.d + " tháng " + c.m + " năm " + c.y;
    var dayTxt = L.dayLabel(lun.day);
    dayTxt = dayTxt.charAt(0).toUpperCase() + dayTxt.slice(1);
    var ycc = L.yearCanChi(lun.year);
    var mcc = L.monthCanChi(lun.month, lun.year);
    var dcc = L.dayCanChi(lun.jd);
    box.innerHTML =
      '<p class="conv-k">Âm lịch</p>' +
      '<h3 class="conv-big">' + esc(dayTxt) + " " + esc(L.monthLabel(lun.month, lun.leap)) + "</h3>" +
      '<p class="conv-year">năm ' + esc(ycc.text) + ' <span>· ' + lun.year + "</span></p>" +
      '<div class="conv-cans">' +
        '<div><span>Năm</span><b>' + esc(ycc.text) + "</b></div>" +
        '<div><span>Tháng</span><b>' + esc(mcc.text) + "</b></div>" +
        '<div><span>Ngày</span><b>' + esc(dcc.text) + "</b></div>" +
      "</div>" +
      '<p class="conv-note">Lịch Việt Nam · chỉ theo ngày</p>';
  }

  function initConv() {
    if (!state.conv) {
      var t = today();
      state.conv = { y: t.y, m: t.m, d: t.d };
    }
    var c = state.conv;
    var max = daysIn(c.y, c.m);
    if (c.d > max) c.d = max;
    buildWheel("wDay", 1, max, c.d);
    buildWheel("wMonth", 1, 12, c.m);
    buildWheel("wYear", CONV_Y0, CONV_Y1, c.y);
    paintConv();
  }

  window.__conv = {
    set: function (y, m, d) {
      state.conv = { y: y, m: m, d: d };
      if (state.view === "convert") initConv();
    },
    paint: paintConv
  };

  function prayerHTML() {
    if (!state.prayerId) {
      return '<div class="page"><section class="panel"><h2 class="sec">Văn khấn</h2><input id="pq" type="search" placeholder="Tìm giao thừa, táo quân, vu lan…" value="' +
        esc(state.q) + '"><div id="plist" class="plist" style="margin-top:10px">' + prayerList() + "</div></section></div>";
    }
    var item = V.items.filter(function (it) { return it.id === state.prayerId; })[0];
    var filled = filledPrayer();
    return '<div class="page"><section class="panel">' +
      '<div class="toolbar"><button class="iconbtn" data-act="back-prayer" aria-label="Danh sách">' + ico("left") + '</button><h2>' + esc(item.title) + '</h2></div>' +
      '<label class="fld">Ngày làm lễ</label><div class="date-row"><input id="pdate" type="date" value="' +
      state.prayerDate + '"><button class="ghost" data-act="use-today">Hôm nay</button></div>' +
      (filled.missing ? '<p class="muted">Chưa có tên. Vào Cài đặt để điền.</p>' : "") +
      '<div class="actions"><button class="primary" data-act="export-pdf">' + ico("pdf") + ' PDF</button><button class="ghost" data-act="export-docx">' + ico("doc") + ' Word</button><button class="ghost" data-act="export-img">' + ico("image") + ' Ảnh</button><button class="ghost" data-act="export-print">' + ico("print") + ' In</button></div></section>' +
      '<article class="read"><p class="kicker">VĂN KHẤN</p><h3>' + esc(item.title) + '</h3><p class="when">' + esc(filled.whenLine) +
      '</p><div class="read-body">' + esc(filled.text) + '</div><div class="sign"><span>' + esc(filled.place) + '</span><b>Tín chủ</b><span>' + esc(filled.names) + '</span></div></article></div>';
  }
  function prayerList() {
    return V.search(state.q).map(function (it) {
      return '<button class="pitem" data-act="pick-prayer" data-id="' + it.id + '"><b>' + esc(it.title) + "</b><span>" + esc(it.when) + "</span></button>";
    }).join("") || '<p class="muted">Không thấy bài nào.</p>';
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
    var html = '<div class="page"><section class="panel"><h2 class="sec">Sự kiện</h2><button class="primary" data-act="add-event">' + ico("plus") + ' Thêm sự kiện</button><div style="margin-top:8px">';
    if (!rows.length) html += '<p class="muted">Chưa có sự kiện. Giỗ, sinh nhật, ngày riêng — dương lịch hoặc âm lịch, hằng năm.</p>';
    rows.forEach(function (ev) {
      var when = (ev.anchor === "lunar" ? "Âm " : "") + ev.day + "/" + ev.month + (ev.leap ? " nhuận" : "") + (ev.repeat === "yearly" ? " · hằng năm" : " · " + (ev.year || ""));
      html += '<div class="evrow">' + (ev.image ? '<img alt="" src="' + esc(evImg(ev)) + '">' : "") +
        '<div class="grow"><b>' + esc(ev.title) + '</b><div class="muted">' + esc(when) + (ev.note ? " · " + esc(ev.note) : "") +
        '</div></div><button class="ghost" data-act="edit-event" data-id="' + ev.id + '">Sửa</button></div>';
    });
    return html + "</div></section></div>";
  }

  function settingsHTML() {
    var p = state.profile;
    var kids = (p.children || []).map(function (k, i) {
      return '<div class="kid"><input data-kid="' + i + '" value="' + esc(k) + '" aria-label="Tên con"><button class="iconbtn" data-act="rm-kid" data-i="' + i + '" aria-label="Xóa">' + ico("close") + "</button></div>";
    }).join("");
    var bgs = state.backgrounds.map(function (b) {
      var on = state.prefs.bgOn.indexOf(b.id) >= 0;
      return '<button class="bcell' + (on ? " on" : "") + '" data-act="toggle-bg" data-bg="' + esc(b.id) + '"><img alt="" src="' +
        esc(bgUrl(b.id)) + '"><i>' + (on ? "✓" : "") + "</i></button>";
    }).join("");
    return '<div class="page"><section class="panel"><h2>Gia đình</h2><p class="muted">Tên này được điền vào mọi bài văn khấn.</p>' +
      '<div class="row2"><div><label class="fld">Tên chồng</label><input data-field="husband" value="' + esc(p.husband) + '"></div>' +
      '<div><label class="fld">Tên vợ</label><input data-field="wife" value="' + esc(p.wife) + '"></div></div>' +
      '<label class="fld">Các con</label><div class="kids">' + kids + '</div><button class="ghost" data-act="add-kid" style="margin-top:8px">' + ico("plus") + ' Thêm con</button>' +
      '<label class="fld">Địa chỉ đang ở</label><input data-field="address" value="' + esc(p.address) + '">' +
      '<label class="fld">Quê</label><input data-field="hometown" value="' + esc(p.hometown) + '">' +
      '<div class="row2"><div><label class="fld">Họ nội</label><input data-field="hoNoi" value="' + esc(p.hoNoi) + '"></div>' +
      '<div><label class="fld">Họ ngoại</label><input data-field="hoNgoai" value="' + esc(p.hoNgoai) + '"></div></div>' +
      '<button class="primary" data-act="save-profile">Lưu gia đình</button></section>' +
      '<section class="panel"><h2>Hình nền</h2><div class="bgrid">' + bgs + "</div>" +
      '<label class="fld">Đổi nền sau</label><select id="interval"><option value="30"' + sel(30) + '>30 giây</option><option value="45"' + sel(45) +
      '>45 giây</option><option value="60"' + sel(60) + '>1 phút</option><option value="300"' + sel(300) + '>5 phút</option><option value="900"' + sel(900) +
      '>15 phút</option></select><label class="fld">Che nền để dễ đọc · ' + state.prefs.veil +
      '%</label><input id="veilRange" type="range" min="0" max="70" value="' + state.prefs.veil + '">' +
      '<label class="fld">Thêm hình</label><label class="filebtn">Chọn hình ảnh<input id="bgFile" type="file" accept="image/*"></label></section>' +
      '<section class="panel"><h2>iPhone / iPad</h2>' +
      '<p>Mở trang này, không cần máy nhà:</p><p><b>miphan888.github.io/calendar</b></p>' +
      '<p class="muted">Share → Add to Home Screen. Tên và sự kiện lưu trên từng máy.</p></section></div>';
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
    armBg(true);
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
        measureBgs().then(function () { armBg(true); render(); });
        return;
      }
      return api("/api/backgrounds", { method: "POST", body: { imageData: dataUrl } }).then(function (list) {
        state.backgrounds = list;
        var last = list[list.length - 1];
        if (last && state.prefs.bgOn.indexOf(last.id) < 0) state.prefs.bgOn.push(last.id);
        savePrefs();
        measureBgs().then(function () { armBg(true); render(); });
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

  window.__lich = { state: state, Lunar: L, School: S, openDay: openDay };
  document.getElementById("bgA").style.opacity = "1";
  document.getElementById("bgB").style.opacity = "0";
  boot();
})();
