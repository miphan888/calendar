var L = require("./static/lunar.js");

var tet = {
  2019: [5, 2], 2020: [25, 1], 2021: [12, 2], 2022: [1, 2],
  2023: [22, 1], 2024: [10, 2], 2025: [29, 1], 2026: [17, 2],
  2027: [6, 2], 2028: [26, 1], 2029: [13, 2], 2030: [2, 2],
  2031: [23, 1], 2032: [11, 2], 2033: [31, 1], 2034: [19, 2],
  2035: [8, 2]
};
var leaps = { 2020: 4, 2023: 2, 2025: 6, 2028: 5, 2031: 3 };

var fail = 0;
function check(name, ok, extra) {
  if (!ok) { fail++; console.log("FAIL", name, extra || ""); }
}

Object.keys(tet).forEach(function (y) {
  y = +y;
  var s = L.lunarToSolar(1, 1, y, 0);
  var want = tet[y];
  check("Tet " + y, s && s.day === want[0] && s.month === want[1], JSON.stringify(s));
  var back = L.solarToLunar(want[0], want[1], y);
  check("Tet back " + y, back.day === 1 && back.month === 1 && back.year === y && !back.leap, JSON.stringify(back));
  var cc = L.yearCanChi(y);
  check("year cycle " + y, cc.text.length > 3);
});

Object.keys(leaps).forEach(function (y) {
  y = +y;
  check("leap " + y, L.leapMonthOf(y) === leaps[y], "got " + L.leapMonthOf(y));
});

check("no leap 2024", L.leapMonthOf(2024) === 0, L.leapMonthOf(2024));
check("no leap 2026", L.leapMonthOf(2026) === 0, L.leapMonthOf(2026));
check("2024 Giap Thin", L.yearCanChi(2024).text === "Giáp Thìn");
check("2025 At Ty", L.yearCanChi(2025).text === "Ất Tỵ");
check("2026 Binh Ngo", L.yearCanChi(2026).text === "Bính Ngọ");
check("2027 Dinh Mui", L.yearCanChi(2027).text === "Đinh Mùi");
check("1984 Giap Ty", L.yearCanChi(1984).text === "Giáp Tý");

var bad = 0, n = 0;
for (var y = 1901; y <= 2099; y++) {
  for (var m = 1; m <= 12; m++) {
    var dim = new Date(y, m, 0).getDate();
    for (var d = 1; d <= dim; d++) {
      n++;
      var lun = L.solarToLunar(d, m, y);
      var back = L.lunarToSolar(lun.day, lun.month, lun.year, lun.leap);
      if (!back || back.day !== d || back.month !== m || back.year !== y) {
        bad++;
        if (bad < 8) console.log("roundtrip", y, m, d, lun, back);
      }
    }
  }
}
check("roundtrip 1901-2099 (" + n + ")", bad === 0, bad + " mismatches");

/* 28 Jan 2025 20:00 Pacific (UTC-8) is already 29 Jan 11:00 ICT = Tet */
var inst = L.instantToLunar(2025, 1, 28, 20, 0, -8);
check("pacific eve is Tet", inst.lunar.day === 1 && inst.lunar.month === 1 && inst.ict.day === 29, JSON.stringify(inst.lunar) + " ict " + inst.ict.day);
var before = L.instantToLunar(2025, 1, 28, 7, 0, -8);
check("07:00 PT still 30 Tet", before.lunar.month === 12 && before.ict.day === 28, JSON.stringify(before.lunar));

var ong = L.lunarToSolar(23, 12, 2025, 0);
check("ong tao 2026 exists", !!ong, ong);

/* Thien Tue: 2 Feb 2030 is Mau Thin, month Mau Dan, hoang dao Dan Thin Ty Than Dau Hoi */
var tet30 = L.solarToLunar(2, 2, 2030);
var dcc = L.dayCanChi(tet30.jd);
check("2030 day Mau Thin", dcc.text === "Mậu Thìn", dcc.text);
check("2030 month Mau Dan", L.monthCanChi(1, 2030).text === "Mậu Dần", L.monthCanChi(1, 2030).text);
var hd = L.hoangDao(dcc.chi).map(function (h) { return h.text; }).join(" ");
check("2030 hoang dao", hd === "Dần Thìn Tỵ Thân Dậu Hợi", hd);

console.log(fail ? ("FAILED " + fail) : "ALL OK " + n + " days");
process.exit(fail ? 1 : 0);
