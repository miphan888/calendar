/* Vietnamese lunisolar calendar.
   Astronomical rules of Ho Ngoc Duc (the algorithm behind lich bloc and
   Vietnamese calendar sites), civil day boundary at midnight ICT (UTC+7).
   Reliable against published Tet dates for 1900-2100. Outside that range
   the same formulas still run, but a printed van nien should be checked. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Lunar = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var PI = Math.PI;
  var VN = 7;

  function INT(d) { return Math.floor(d); }

  function jdFromDate(dd, mm, yy) {
    var a = INT((14 - mm) / 12);
    var y = yy + 4800 - a;
    var m = mm + 12 * a - 3;
    var jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
    if (jd < 2299161) {
      jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
    }
    return jd;
  }

  function jdToDate(jd) {
    var a, b, c, d, e, m, day, month, year;
    if (jd > 2299160) {
      a = jd + 32044;
      b = INT((4 * a + 3) / 146097);
      c = a - INT((b * 146097) / 4);
    } else {
      b = 0;
      c = jd + 32082;
    }
    d = INT((4 * c + 3) / 1461);
    e = c - INT((1461 * d) / 4);
    m = INT((5 * e + 2) / 153);
    day = e - INT((153 * m + 2) / 5) + 1;
    month = m + 3 - 12 * INT(m / 10);
    year = b * 100 + d - 4800 + INT(m / 10);
    return [day, month, year];
  }

  function getNewMoonDay(k, timeZone) {
    var T = k / 1236.85;
    var T2 = T * T;
    var T3 = T2 * T;
    var dr = PI / 180;
    var Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
    Jd1 = Jd1 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
    var M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
    var Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
    var F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
    var C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
    C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
    C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
    C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
    C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
    C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
    C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
    var deltat = T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
    return INT(Jd1 + C1 - deltat + 0.5 + timeZone / 24);
  }

  function getSunLongitude(jdn, timeZone) {
    var T = (jdn - 2451545.5 - timeZone / 24) / 36525;
    var T2 = T * T;
    var dr = PI / 180;
    var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    var L = (L0 + DL) * dr;
    L = L - PI * 2 * INT(L / (PI * 2));
    return INT(L / PI * 6);
  }

  function sunDeg(jdn, timeZone) {
    var T = (jdn - 2451545.5 - timeZone / 24) / 36525;
    var T2 = T * T;
    var dr = PI / 180;
    var M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
    var DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
    DL = DL + (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
    var L = (L0 + DL) % 360;
    if (L < 0) L += 360;
    return L;
  }

  function getLunarMonth11(yy, timeZone) {
    var off = jdFromDate(31, 12, yy) - 2415021;
    var k = INT(off / 29.530588853);
    var nm = getNewMoonDay(k, timeZone);
    var sunLong = getSunLongitude(nm, timeZone);
    if (sunLong >= 9) nm = getNewMoonDay(k - 1, timeZone);
    return nm;
  }

  function getLeapMonthOffset(a11, timeZone) {
    var k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
    var last = 0;
    var i = 1;
    var arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
    do {
      last = arc;
      i++;
      arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
    } while (arc !== last && i < 14);
    return i - 1;
  }

  function solarToLunar(dd, mm, yy, timeZone) {
    if (timeZone == null) timeZone = VN;
    var dayNumber = jdFromDate(dd, mm, yy);
    var k = INT((dayNumber - 2415021.076998695) / 29.530588853);
    var monthStart = getNewMoonDay(k + 1, timeZone);
    if (monthStart > dayNumber) monthStart = getNewMoonDay(k, timeZone);
    var a11 = getLunarMonth11(yy, timeZone);
    var b11 = a11;
    var lunarYear;
    if (a11 >= monthStart) {
      lunarYear = yy;
      a11 = getLunarMonth11(yy - 1, timeZone);
    } else {
      lunarYear = yy + 1;
      b11 = getLunarMonth11(yy + 1, timeZone);
    }
    var lunarDay = dayNumber - monthStart + 1;
    var diff = INT((monthStart - a11) / 29);
    var lunarLeap = 0;
    var lunarMonth = diff + 11;
    if (b11 - a11 > 365) {
      var leapMonthDiff = getLeapMonthOffset(a11, timeZone);
      if (diff >= leapMonthDiff) {
        lunarMonth = diff + 10;
        if (diff === leapMonthDiff) lunarLeap = 1;
      }
    }
    if (lunarMonth > 12) lunarMonth -= 12;
    if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
    return { day: lunarDay, month: lunarMonth, year: lunarYear, leap: lunarLeap, jd: dayNumber };
  }

  function lunarToSolar(lunarDay, lunarMonth, lunarYear, lunarLeap, timeZone) {
    if (timeZone == null) timeZone = VN;
    var a11, b11;
    if (lunarMonth < 11) {
      a11 = getLunarMonth11(lunarYear - 1, timeZone);
      b11 = getLunarMonth11(lunarYear, timeZone);
    } else {
      a11 = getLunarMonth11(lunarYear, timeZone);
      b11 = getLunarMonth11(lunarYear + 1, timeZone);
    }
    var off = lunarMonth - 11;
    if (off < 0) off += 12;
    if (b11 - a11 > 365) {
      var leapOff = getLeapMonthOffset(a11, timeZone);
      var leapMonth = leapOff - 2;
      if (leapMonth < 0) leapMonth += 12;
      if (lunarLeap && lunarMonth !== leapMonth) return null;
      if (lunarLeap || off >= leapOff) off += 1;
    } else if (lunarLeap) {
      return null;
    }
    var k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
    var monthStart = getNewMoonDay(k + off, timeZone);
    var s = jdToDate(monthStart + lunarDay - 1);
    return { day: s[0], month: s[1], year: s[2] };
  }

  function leapMonthOf(lunarYear, timeZone) {
    if (timeZone == null) timeZone = VN;
    var a11 = getLunarMonth11(lunarYear - 1, timeZone);
    var b11 = getLunarMonth11(lunarYear, timeZone);
    if (b11 - a11 <= 365) return 0;
    var leapOff = getLeapMonthOffset(a11, timeZone);
    var leapMonth = leapOff - 2;
    if (leapMonth < 0) leapMonth += 12;
    return leapMonth;
  }

  function monthLength(lunarMonth, lunarYear, leap, timeZone) {
    var s1 = lunarToSolar(1, lunarMonth, lunarYear, leap ? 1 : 0, timeZone);
    if (!s1) return 0;
    var next = lunarDayAfter(s1, 29, timeZone);
    return next && next.day === 30 ? 30 : 29;
  }

  function lunarDayAfter(solar, plus, timeZone) {
    var jd = jdFromDate(solar.day, solar.month, solar.year) + plus;
    var s = jdToDate(jd);
    return solarToLunar(s[0], s[1], s[2], timeZone);
  }

  var CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
  var CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
  var MONTH_NAME = ["", "Giêng", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Một", "Chạp"];
  var TIET = [
    "Xuân phân", "Thanh minh", "Cốc vũ", "Lập hạ", "Tiểu mãn", "Mang chủng",
    "Hạ chí", "Tiểu thử", "Đại thử", "Lập thu", "Xử thử", "Bạch lộ",
    "Thu phân", "Hàn lộ", "Sương giáng", "Lập đông", "Tiểu tuyết", "Đại tuyết",
    "Đông chí", "Tiểu hàn", "Đại hàn", "Lập xuân", "Vũ thủy", "Kinh trập"
  ];
  /* Gio hoang dao by the day's chi. Index = day chi. */
  var HOANG = {
    0: [0, 1, 3, 6, 8, 9],
    1: [2, 3, 5, 8, 10, 11],
    2: [0, 1, 4, 5, 7, 10],
    3: [0, 2, 3, 6, 7, 9],
    4: [2, 4, 5, 8, 9, 11],
    5: [1, 4, 6, 7, 10, 11],
    6: [0, 1, 3, 6, 8, 9],
    7: [2, 3, 5, 8, 10, 11],
    8: [0, 1, 4, 5, 7, 10],
    9: [0, 2, 3, 6, 7, 9],
    10: [2, 4, 5, 8, 9, 11],
    11: [1, 4, 6, 7, 10, 11]
  };
  var HOUR_RANGE = [
    [23, 1], [1, 3], [3, 5], [5, 7], [7, 9], [9, 11],
    [11, 13], [13, 15], [15, 17], [17, 19], [19, 21], [21, 23]
  ];

  function yearCanChi(lunarYear) {
    var i = lunarYear - 4;
    return { can: (i % 10 + 10) % 10, chi: (i % 12 + 12) % 12, text: CAN[(i % 10 + 10) % 10] + " " + CHI[(i % 12 + 12) % 12] };
  }

  function dayCanChi(jd) {
    var can = (jd + 9) % 10;
    var chi = (jd + 1) % 12;
    return { can: can, chi: chi, text: CAN[can] + " " + CHI[chi] };
  }

  function monthCanChi(lunarMonth, lunarYear) {
    var yc = yearCanChi(lunarYear).can;
    var start = [2, 4, 6, 8, 0][yc % 5];
    var can = (start + lunarMonth - 1) % 10;
    var chi = (lunarMonth + 1) % 12;
    return { can: can, chi: chi, text: CAN[can] + " " + CHI[chi] };
  }

  function hourIndex(hh, mm) {
    var mins = hh * 60 + (mm || 0);
    if (mins >= 23 * 60 || mins < 60) return 0;
    return Math.floor((mins - 60) / 120) + 1;
  }

  function hourCanChi(dayCan, hh, mm) {
    var chi = hourIndex(hh, mm);
    var tyCan = [0, 2, 4, 6, 8][dayCan % 5];
    var can = (tyCan + chi) % 10;
    var r = HOUR_RANGE[chi];
    return {
      can: can, chi: chi,
      text: CAN[can] + " " + CHI[chi],
      range: (r[0] < 10 ? "0" : "") + r[0] + ":00–" + (r[1] < 10 ? "0" : "") + r[1] + ":00"
    };
  }

  function hoangDao(dayChi) {
    return (HOANG[dayChi] || []).map(function (i) {
      return { chi: i, text: CHI[i], range: HOUR_RANGE[i] };
    });
  }

  function isHoang(dayChi, hh, mm) {
    var h = hourIndex(hh, mm);
    return (HOANG[dayChi] || []).indexOf(h) >= 0;
  }

  function tietKhi(dd, mm, yy, timeZone) {
    if (timeZone == null) timeZone = VN;
    var jd = jdFromDate(dd, mm, yy);
    var deg = sunDeg(jd - 0.5 - timeZone / 24, 0);
    /* 24 terms, index 0 = Xuân phân at 0 deg in this sun-longitude zero.
       The algorithm's longitude zero is the spring equinox vicinity.
       Map 15-degree bins. Xuân phân is term 0 at longitude 0 in the
       simplified series used above (L0 origin is the equinox). */
    var idx = INT(deg / 15) % 24;
    var today = TIET[idx];
    var prev = sunDeg(jd - 1.5 - timeZone / 24, 0);
    var prevIdx = INT(prev / 15) % 24;
    return { name: today, starts: idx !== prevIdx, deg: Math.round(deg * 10) / 10 };
  }

  function monthLabel(month, leap) {
    var n = MONTH_NAME[month] || String(month);
    return "tháng " + n + (leap ? " nhuận" : "");
  }

  function dayLabel(day) {
    if (day === 1) return "mùng 1";
    if (day < 10) return "mùng " + day;
    return "ngày " + day;
  }

  function phrase(lun) {
    var y = yearCanChi(lun.year);
    return dayLabel(lun.day) + " " + monthLabel(lun.month, lun.leap) + " năm " + y.text;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function zonedParts(utcMs, offsetHours) {
    var d = new Date(utcMs + offsetHours * 3600000);
    return {
      year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(),
      hh: d.getUTCHours(), mm: d.getUTCMinutes()
    };
  }

  function toUTC(y, m, d, hh, mm, offsetHours) {
    return Date.UTC(y, m - 1, d, hh || 0, mm || 0) - offsetHours * 3600000;
  }

  /* Absolute instant -> lunar date by the Vietnam civil day (midnight ICT). */
  function instantToLunar(y, m, d, hh, mm, offsetHours) {
    var utc = toUTC(y, m, d, hh, mm, offsetHours);
    var ict = zonedParts(utc, VN);
    var lun = solarToLunar(ict.day, ict.month, ict.year, VN);
    var dayCC = dayCanChi(lun.jd);
    var hour = hourCanChi(dayCC.can, ict.hh, ict.mm);
    return {
      lunar: lun,
      ict: ict,
      local: { year: y, month: m, day: d, hh: hh, mm: mm, offset: offsetHours },
      yearCanChi: yearCanChi(lun.year),
      monthCanChi: monthCanChi(lun.month, lun.year),
      dayCanChi: dayCC,
      hourCanChi: hour,
      hoang: isHoang(dayCC.chi, ict.hh, ict.mm),
      tiet: tietKhi(ict.day, ict.month, ict.year, VN),
      phrase: phrase(lun)
    };
  }

  function lunarInstantToSolar(ld, lm, ly, leap, hh, mm) {
    var s = lunarToSolar(ld, lm, ly, leap ? 1 : 0, VN);
    if (!s) return null;
    var utc = toUTC(s.year, s.month, s.day, hh || 0, mm || 0, VN);
    var lun = solarToLunar(s.day, s.month, s.year, VN);
    var dayCC = dayCanChi(jdFromDate(s.day, s.month, s.year));
    return {
      solar: s,
      utc: utc,
      lunar: lun,
      yearCanChi: yearCanChi(ly),
      monthCanChi: monthCanChi(lm, ly),
      dayCanChi: dayCC,
      hourCanChi: hourCanChi(dayCC.can, hh || 0, mm || 0),
      phrase: phrase(lun)
    };
  }

  var cache = Object.create(null);
  function solarToLunarCached(dd, mm, yy) {
    var k = yy + "-" + mm + "-" + dd;
    var hit = cache[k];
    if (hit) return hit;
    hit = solarToLunar(dd, mm, yy, VN);
    cache[k] = hit;
    return hit;
  }

  /* Twelve day officers (Trực) and the day's auspicious departure direction
     (Hỷ thần). The officer starts at Kiến on the day whose chi equals the
     lunar month's chi; the direction follows the day's can. */
  var TRUC = ["Kiến", "Trừ", "Mãn", "Bình", "Định", "Chấp", "Phá", "Nguy", "Thành", "Thâu", "Khai", "Bế"];
  function trucOf(lun) {
    var monthChi = (lun.month + 1) % 12;
    var dayChi = dayCanChi(lun.jd).chi;
    return TRUC[((dayChi - monthChi) % 12 + 12) % 12];
  }
  var HUONG = ["Đông Bắc", "Đông Bắc", "Tây Nam", "Tây Nam", "Đông Nam", "Đông Nam", "Tây Bắc", "Tây Bắc", "Nam", "Nam"];
  function huongOf(dayCan) {
    return HUONG[((dayCan % 10) + 10) % 10];
  }

  return {
    VN: VN,
    CAN: CAN,
    CHI: CHI,
    MONTH_NAME: MONTH_NAME,
    jdFromDate: jdFromDate,
    jdToDate: jdToDate,
    solarToLunar: solarToLunar,
    solarToLunarCached: solarToLunarCached,
    lunarToSolar: lunarToSolar,
    leapMonthOf: leapMonthOf,
    monthLength: monthLength,
    yearCanChi: yearCanChi,
    dayCanChi: dayCanChi,
    monthCanChi: monthCanChi,
    hourCanChi: hourCanChi,
    hourIndex: hourIndex,
    hoangDao: hoangDao,
    isHoang: isHoang,
    tietKhi: tietKhi,
    trucOf: trucOf,
    huongOf: huongOf,
    monthLabel: monthLabel,
    dayLabel: dayLabel,
    phrase: phrase,
    instantToLunar: instantToLunar,
    lunarInstantToSolar: lunarInstantToSolar,
    zonedParts: zonedParts,
    toUTC: toUTC,
    pad: pad
  };
});
