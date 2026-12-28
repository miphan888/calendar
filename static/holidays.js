/* North America holidays (computed, any year) and Vietnamese solar holidays.
   Lunar holidays are added by the caller once it has the lunar date. */
(function (root) {
  "use strict";

  function date(y, m, d) { return new Date(y, m - 1, d); }

  function nthWeekday(y, m, weekday, n) {
    var first = new Date(y, m - 1, 1);
    var d = 1 + (weekday - first.getDay() + 7) % 7 + (n - 1) * 7;
    return new Date(y, m - 1, d);
  }
  function lastWeekday(y, m, weekday) {
    var last = new Date(y, m, 0);
    var d = last.getDate() - (last.getDay() - weekday + 7) % 7;
    return new Date(y, m - 1, d);
  }
  function observed(y, m, d) {
    var dt = date(y, m, d);
    var w = dt.getDay();
    if (w === 6) return new Date(y, m - 1, d - 1);
    if (w === 0) return new Date(y, m - 1, d + 1);
    return null;
  }
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100;
    var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * e + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31);
    var day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, month - 1, day);
  }

  var cache = Object.create(null);

  function yearList(y) {
    if (cache[y]) return cache[y];
    var list = [];
    function add(dt, name, kind) {
      if (!dt) return;
      list.push({
        y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate(),
        name: name, kind: kind
      });
    }
    function fixed(m, d, name, kind) {
      add(date(y, m, d), name, kind);
      var obs = observed(y, m, d);
      if (obs) add(obs, name + " (observed)", kind);
    }

    fixed(1, 1, "New Year's Day", "us");
    add(nthWeekday(y, 1, 1, 3), "Martin Luther King Jr. Day", "us");
    add(nthWeekday(y, 2, 1, 3), "Presidents Day", "us");
    add(lastWeekday(y, 5, 1), "Memorial Day", "us");
    fixed(6, 19, "Juneteenth", "us");
    fixed(7, 4, "Independence Day", "us");
    add(nthWeekday(y, 9, 1, 1), "Labor Day", "us");
    add(nthWeekday(y, 10, 1, 2), "Columbus Day", "us");
    fixed(11, 11, "Veterans Day", "us");
    var thanks = nthWeekday(y, 11, 4, 4);
    add(thanks, "Thanksgiving", "us");
    add(new Date(thanks.getFullYear(), thanks.getMonth(), thanks.getDate() + 1), "Day after Thanksgiving", "observe");
    fixed(12, 25, "Christmas Day", "us");
    add(date(y, 12, 24), "Christmas Eve", "observe");
    add(date(y, 12, 31), "New Year's Eve", "observe");

    var eas = easter(y);
    add(eas, "Easter", "observe");
    add(new Date(eas.getFullYear(), eas.getMonth(), eas.getDate() - 2), "Good Friday", "observe");
    add(nthWeekday(y, 5, 0, 2), "Mother's Day", "observe");
    add(nthWeekday(y, 6, 0, 3), "Father's Day", "observe");

    /* Canada. Victoria Day = last Monday on or before May 24. */
    var may24 = date(y, 5, 24);
    var vic = new Date(y, 4, 24 - (may24.getDay() === 0 ? 6 : (may24.getDay() + 6) % 7));
    add(vic, "Victoria Day", "ca");
    fixed(7, 1, "Canada Day", "ca");
    add(nthWeekday(y, 10, 1, 2), "Thanksgiving", "ca");
    add(date(y, 12, 26), "Boxing Day", "ca");

    add(date(y, 1, 1), "Tết Dương lịch", "vn");
    add(date(y, 3, 8), "Quốc tế Phụ nữ", "vn");
    add(date(y, 4, 30), "Ngày Giải phóng", "vn");
    add(date(y, 5, 1), "Quốc tế Lao động", "vn");
    add(date(y, 6, 1), "Quốc tế Thiếu nhi", "vn");
    add(date(y, 7, 27), "Ngày Thương binh Liệt sĩ", "vn");
    add(date(y, 9, 2), "Quốc khánh Việt Nam", "vn");
    add(date(y, 10, 20), "Ngày Phụ nữ Việt Nam", "vn");
    add(date(y, 11, 20), "Ngày Nhà giáo Việt Nam", "vn");

    cache[y] = list;
    return list;
  }

  function solarOn(y, m, d) {
    var out = [];
    [y - 1, y, y + 1].forEach(function (yy) {
      yearList(yy).forEach(function (h) {
        if (h.y === y && h.m === m && h.d === d) out.push(h);
      });
    });
    return out;
  }

  function lunarOn(lun) {
    if (!lun) return [];
    var out = [];
    function add(name) { out.push({ name: name, kind: "lunar" }); }
    var day = lun.day, month = lun.month, leap = lun.leap;
    if (leap) return out;
    if (month === 1 && day === 1) add("Tết Nguyên Đán");
    else if (month === 1 && day === 2) add("Mùng 2 Tết");
    else if (month === 1 && day === 3) add("Mùng 3 Tết");
    else if (month === 1 && day === 15) add("Rằm tháng Giêng");
    else if (month === 3 && day === 3) add("Tết Hàn thực");
    else if (month === 3 && day === 10) add("Giỗ tổ Hùng Vương");
    else if (month === 4 && day === 15) add("Phật Đản");
    else if (month === 5 && day === 5) add("Tết Đoan Ngọ");
    else if (month === 7 && day === 15) add("Lễ Vu Lan");
    else if (month === 8 && day === 15) add("Tết Trung thu");
    else if (month === 12 && day === 23) add("Ông Công ông Táo");
    return out;
  }

  function tatNien(lun, L) {
    if (!lun || lun.leap || lun.month !== 12) return null;
    var len = L.monthLength(12, lun.year, 0);
    if (lun.day === len) return { name: len === 30 ? "Tất niên · 30 Tết" : "Tất niên · 29 Tết", kind: "lunar" };
    return null;
  }

  root.Holidays = { solarOn: solarOn, lunarOn: lunarOn, tatNien: tatNien, easter: easter };
})(typeof globalThis !== "undefined" ? globalThis : this);
