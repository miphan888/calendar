/* Herb-garden calendar engine, ported from lich.html (Lic h bloc Vuon Thuoc Nam):
   lunar date + day almanac fields + herb plates drawn as SVG. */
(function (root) {
  "use strict";
  var HERBS = root.HERBS || [];
  var HERBS_EN = root.HERBS_EN || [];
  var PI = Math.PI, TZ = 7, INT = Math.floor;
  function mod(a, n) { return ((a % n) + n) % n; }

  /* ---------- Am lich Viet Nam (Ho Ngoc Duc algorithm, UTC+7) ---------- */
  function jdn(d, m, y) {
    var a = INT((14 - m) / 12), Y = y + 4800 - a, M = m + 12 * a - 3;
    return d + INT((153 * M + 2) / 5) + 365 * Y + INT(Y / 4) - INT(Y / 100) + INT(Y / 400) - 32045;
  }
  function newMoon(k) {
    var T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
    var J = 2415020.75933 + 29.53058868 * k + .0001178 * T2 - .000000155 * T3 + .00033 * Math.sin((166.56 + 132.87 * T - .009173 * T2) * dr);
    var M = 359.2242 + 29.10535608 * k - .0000333 * T2 - .00000347 * T3;
    var P = 306.0253 + 385.81691806 * k + .0107306 * T2 + .00001236 * T3;
    var F = 21.2964 + 390.67050646 * k - .0016528 * T2 - .00000239 * T3;
    function s(x) { return Math.sin(x * dr); }
    var C = (.1734 - .000393 * T) * s(M) + .0021 * s(2 * M) - .4068 * s(P) + .0161 * s(2 * P) - .0004 * s(3 * P) + .0104 * s(2 * F) - .0051 * s(M + P) - .0074 * s(M - P) + .0004 * s(2 * F + M) - .0004 * s(2 * F - M) - .0006 * s(2 * F + P) + .001 * s(2 * F - P) + .0005 * s(2 * P + M);
    var dt = T < -11 ? .001 + .000839 * T + .0002261 * T2 - .00000845 * T3 - .000000081 * T * T3 : -.000278 + .000265 * T + .000262 * T2;
    return INT(J + C - dt + .5 + TZ / 24);
  }
  function sunLong(j) {
    var T = (j - .5 - TZ / 24 - 2451545) / 36525, T2 = T * T, dr = PI / 180;
    var M = 357.5291 + 35999.0503 * T - .0001559 * T2 - .00000048 * T * T2;
    var L0 = 280.46645 + 36000.76983 * T + .0003032 * T2;
    var DL = (1.9146 - .004817 * T - .000014 * T2) * Math.sin(dr * M) + (.019993 - .000101 * T) * Math.sin(2 * dr * M) + .00029 * Math.sin(3 * dr * M);
    return mod(L0 + DL, 360);
  }
  function month11(y) {
    var k = INT((jdn(31, 12, y) - 2415021) / 29.530588853);
    var n = newMoon(k);
    if (INT(sunLong(n) / 30) >= 9) n = newMoon(k - 1);
    return n;
  }
  function leapOffset(a11) {
    var k = INT((a11 - 2415021.076998695) / 29.530588853 + .5), i = 1, last, arc = INT(sunLong(newMoon(k + i)) / 30);
    do { last = arc; i++; arc = INT(sunLong(newMoon(k + i)) / 30); } while (arc !== last && i < 14);
    return i - 1;
  }
  function lunar(d, m, y) {
    var day = jdn(d, m, y), k = INT((day - 2415021.076998695) / 29.530588853);
    var start = newMoon(k + 1);
    if (start > day) start = newMoon(k);
    var a11 = month11(y), b11 = a11, ly;
    if (a11 >= start) { ly = y; a11 = month11(y - 1); } else { ly = y + 1; b11 = month11(y + 1); }
    var ld = day - start + 1, diff = INT((start - a11) / 29), leap = false, lm = diff + 11;
    if (b11 - a11 > 365) {
      var off = leapOffset(a11);
      if (diff >= off) { lm = diff + 10; if (diff === off) leap = true; }
    }
    if (lm > 12) lm -= 12;
    if (lm >= 11 && diff < 4) ly--;
    return { d: ld, m: lm, y: ly, leap: leap, j: day };
  }

  var CAN = "Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý".split(" ");
  var CHI = "Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi".split(" ");
  var TIET = "Xuân phân,Thanh minh,Cốc vũ,Lập hạ,Tiểu mãn,Mang chủng,Hạ chí,Tiểu thử,Đại thử,Lập thu,Xử thử,Bạch lộ,Thu phân,Hàn lộ,Sương giáng,Lập đông,Tiểu tuyết,Đại tuyết,Đông chí,Tiểu hàn,Đại hàn,Lập xuân,Vũ thuỷ,Kinh trập".split(",");
  var NAPAM = "Hải Trung Kim,Lư Trung Hoả,Đại Lâm Mộc,Lộ Bàng Thổ,Kiếm Phong Kim,Sơn Đầu Hoả,Giản Hạ Thuỷ,Thành Đầu Thổ,Bạch Lạp Kim,Dương Liễu Mộc,Tuyền Trung Thuỷ,Ốc Thượng Thổ,Tích Lịch Hoả,Tùng Bách Mộc,Trường Lưu Thuỷ,Sa Trung Kim,Sơn Hạ Hoả,Bình Địa Mộc,Bích Thượng Thổ,Kim Bạch Kim,Phú Đăng Hoả,Thiên Hà Thuỷ,Đại Trạch Thổ,Thoa Xuyến Kim,Tang Đố Mộc,Đại Khê Thuỷ,Sa Trung Thổ,Thiên Thượng Hoả,Thạch Lựu Mộc,Đại Hải Thuỷ".split(",");
  var TRUC = "Kiến Trừ Mãn Bình Định Chấp Phá Nguy Thành Thu Khai Bế".split(" ");
  var TU = "Giác Cang Đê Phòng Tâm Vĩ Cơ Đẩu Ngưu Nữ Hư Nguy Thất Bích Khuê Lâu Vị Mão Tất Chuỷ Sâm Tỉnh Quỷ Liễu Tinh Trương Dực Chẩn".split(" ");
  var STAR = "Thanh Long,Minh Đường,Thiên Hình,Chu Tước,Kim Quỹ,Bảo Quang,Bạch Hổ,Ngọc Đường,Thiên Lao,Nguyên Vũ,Tư Mệnh,Câu Trận".split(",");
  var GOOD = [0, 1, 4, 5, 7, 10];
  var HY = ["Đông Bắc", "Tây Bắc", "Tây Nam", "Nam", "Đông Nam"];
  var TAI = ["Đông Nam", "Đông Nam", "Đông", "Đông", "Bắc", "Nam", "Tây Nam", "Tây Nam", "Tây", "Tây Bắc"];
  var SOL = {
    "1/1": "Tết Dương lịch", "9/1": "Ngày Học sinh - Sinh viên", "3/2": "Thành lập Đảng Cộng sản Việt Nam",
    "14/2": "Lễ Tình nhân", "27/2": "Ngày Thầy thuốc Việt Nam", "8/3": "Quốc tế Phụ nữ",
    "26/3": "Thành lập Đoàn TNCS Hồ Chí Minh", "21/4": "Ngày Sách và Văn hoá đọc", "30/4": "Ngày Giải phóng miền Nam",
    "1/5": "Quốc tế Lao động", "7/5": "Chiến thắng Điện Biên Phủ", "19/5": "Ngày sinh Chủ tịch Hồ Chí Minh",
    "1/6": "Quốc tế Thiếu nhi", "21/6": "Ngày Báo chí Cách mạng", "28/6": "Ngày Gia đình Việt Nam",
    "27/7": "Ngày Thương binh - Liệt sĩ", "19/8": "Cách mạng tháng Tám", "2/9": "Quốc khánh",
    "10/10": "Giải phóng Thủ đô", "13/10": "Ngày Doanh nhân Việt Nam", "20/10": "Ngày Phụ nữ Việt Nam",
    "20/11": "Ngày Nhà giáo Việt Nam", "24/11": "Ngày Văn hoá Việt Nam", "22/12": "Thành lập Quân đội Nhân dân",
    "25/12": "Lễ Giáng sinh"
  };
  var LUN = {
    "1/1": "Tết Nguyên Đán", "2/1": "Mùng Hai Tết", "3/1": "Mùng Ba Tết", "15/1": "Tết Nguyên Tiêu",
    "3/3": "Tết Hàn Thực", "10/3": "Giỗ Tổ Hùng Vương", "15/4": "Lễ Phật Đản", "5/5": "Tết Đoan Ngọ",
    "15/7": "Lễ Vu Lan", "15/8": "Tết Trung Thu", "9/9": "Tết Trùng Cửu", "10/10": "Tết Thường Tân",
    "23/12": "Tiễn Ông Táo về trời"
  };
  var OFF = ["1/1", "30/4", "1/5", "2/9"];
  var LOFF = ["1/1", "2/1", "3/1", "10/3"];
  var SAY = ["Ăn quả nhớ kẻ trồng cây", "Uống nước nhớ nguồn", "Phòng bệnh hơn chữa bệnh", "Cơm không rau như đau không thuốc", "Thuốc đắng dã tật, sự thật mất lòng", "Một cây làm chẳng nên non", "Có công mài sắt, có ngày nên kim", "Lá lành đùm lá rách", "Đói cho sạch, rách cho thơm", "Ăn được ngủ được là tiên", "Đi một ngày đàng, học một sàng khôn", "Tấc đất tấc vàng", "Trăm hay không bằng tay quen", "Kiến tha lâu cũng đầy tổ", "Lời nói chẳng mất tiền mua", "Tốt gỗ hơn tốt nước sơn", "Gần mực thì đen, gần đèn thì rạng", "Chị ngã em nâng", "Thương người như thể thương thân", "Nước chảy đá mòn", "Ăn coi nồi, ngồi coi hướng", "Một giọt máu đào hơn ao nước lã", "Bán anh em xa, mua láng giềng gần", "Nhất canh trì, nhị canh viên, tam canh điền", "Chuồn chuồn bay thấp thì mưa", "Mau sao thì nắng, vắng sao thì mưa", "Tháng Giêng là tháng trồng khoai", "Giấy rách phải giữ lấy lề", "Học thầy không tày học bạn", "Đoàn kết là sức mạnh, sống hoà thuận là phúc nhà", "Nam dược trị Nam nhân"];
  var WD = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

  /* ---------- Hinh ve cay thuoc ---------- */
  var COL = { w: "#fbf8ee", y: "#e8bd2c", r: "#b8362b", p: "#d97f98", v: "#8d68a8", o: "#e07b25", g: "#7d9b45", b: "#8a5a34", k: "#33232c", u: "#3f5a92" };
  function rng(s) { return function () { return (s = (s * 16807) % 2147483647) / 2147483647; }; }
  var R = rng(1);
  function P(d, f, s, w, x) {
    s = s || "#2f3d1f"; w = w == null ? .9 : w; x = x || "";
    return '<path d="' + d + '" fill="' + f + '" stroke="' + s + '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round" ' + x + "/>";
  }
  function C(x, y, r, f, s) {
    s = s || "#3a2c1c";
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '" stroke="' + s + '" stroke-width=".7"/>';
  }
  function G(x, y, a, s, body) {
    return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + a.toFixed(0) + ") scale(" + s.toFixed(2) + ')">' + body + "</g>";
  }
  function vein(len, n, w) {
    var d = "M0 0Q2 " + (-len / 2) + " 0 " + (-len * .93);
    for (var i = 1; i <= n; i++) {
      var y = -len * i / (n + 1.3);
      d += "M.8 " + y + "q" + (w * .4) + " -3 " + (w * .75) + " -10M.8 " + y + "q" + (-w * .4) + " -3 " + (-w * .75) + " -10";
    }
    return P(d, "none", "#e3e8b8", .6, 'opacity=".8"');
  }
  function leaf(t, c) {
    var o = function (d, n, l, w) { return P(d, c) + vein(l, n, w); };
    switch (t) {
      case "he": return o("M0 0C-30 8-36-30 0-56C36-30 30 8 0 0Z", 4, 52, 24);
      case "ro": return P("M0 0C-34-2-32-44 0-44C32-44 34-2 0 0Z", c) + P("M0-3L0-36M0-6L-18-26M0-6L18-26M0-5L-23-13M0-5L23-13", "none", "#e3e8b8", .6);
      case "va": return o("M0 0C-22 4-24-26 0-48C24-26 22 4 0 0Z", 3, 44, 16);
      case "pa": return P("M0 0L-8-8L-30-4L-20-22L-32-38L-11-33L0-56L11-33L32-38L20-22L30-4L8-8Z", c) + P("M0 0L0-50M0-8L-27-36M0-8L27-36M0-6L-26-6M0-6L26-6", "none", "#e3e8b8", .7);
      case "lo": return P("M-52-22C-50-52 50-52 52-22C40 8-40 8-52-22Z", c) + P("M0-20L-44-30M0-20L-24-44M0-20L0-46M0-20L24-44M0-20L44-30M0-20L30-2M0-20L-30-2", "none", "#e3e8b8", .8);
      case "gr": return P("M-4 0C-8-50 6-96 40-118C14-82 8-46 4 0Z", c) + P("M0-2Q-1-64 34-112", "none", "#e3e8b8", .7);
      case "bi": return o("M0 0C-32-22-30-86 0-112C30-86 32-22 0 0Z", 7, 106, 24);
      case "ne": {
        var s = P("M0 0Q3-35 0-70", "none", c, 2);
        for (var i = 1; i < 9; i++) { var y = -i * 8; s += P("M1 " + y + "q-10-5-19-17M1 " + y + "q10-5 19-17", "none", c, 1.5); }
        return s;
      }
      case "fe": {
        var s2 = P("M0 0Q4-40 0-78", "none", "#4c5e2c", 1.6);
        for (var j = 0; j < 5; j++) {
          var yy = -12 - j * 13, k = 1 - j * .1;
          for (var a = 0; a < 2; a++) s2 += G(0, yy, a ? 62 : -62, k, P("M0 0C-8-6-7-20 0-27C7-20 8-6 0 0Z", c));
        }
        return s2 + G(0, -76, 0, .7, P("M0 0C-9-6-8-20 0-27C8-20 9-6 0 0Z", c));
      }
      case "tr": {
        var l = "M0 0C-15-8-16-32 0-44C16-32 15-8 0 0Z";
        return P("M0 0L0-20", "none", "#4c5e2c", 1.6) + [-68, 68, 0].map(function (a) { return G(0, -20, a, 1, o(l, 3, 40, 12)); }).join("");
      }
      case "la": return o("M0 0C-16-14-18-52 0-82C18-52 16-14 0 0Z", 5, 76, 13);
      default: return o("M0 0C-24-6-27-40 0-60C27-40 24-6 0 0Z", 5, 56, 19);
    }
  }
  function flower(t, c, Rf) {
    function pet(n, l, w, f) {
      f = f || c;
      var out = [];
      for (var i = 0; i < n; i++) out.push(G(0, 0, i * 360 / n, 1, P("M0 0C" + (-w) + " " + (-l * .35) + " " + (-w) + " " + (-l) + " 0 " + (-l) + "C" + w + " " + (-l) + " " + w + " " + (-l * .35) + " 0 0Z", f, "#5a3d33", .6)));
      return out.join("");
    }
    switch (t) {
      case "dz": return pet(14, 17, 4) + C(0, 0, 5.5, "#c98a17");
      case "st": return pet(5, 13, 7) + C(0, 0, 3, "#e6b92e");
      case "cl": {
        var out = [];
        for (var i = 0; i < 12; i++) out.push(G((Rf() - .5) * 30, (Rf() - .5) * 22, Rf() * 360, .42, pet(5, 13, 7) + C(0, 0, 3, "#d9a42a")));
        return out.join("");
      }
      case "sp": {
        var s = P("M0 14Q2-14 0-46", "none", "#4c5e2c", 1.5);
        for (var j = 0; j < 16; j++) s += C((j % 2 ? 1 : -1) * (5 - j * .22), 10 - j * 3.5, 4.2 - j * .13, c, "#5a3d33");
        return s;
      }
      case "um": {
        var u = "";
        for (var k = 0; k < 11; k++) {
          var x = (k - 5) * 6, y = -18 - Math.cos((k - 5) / 4) * 9 + (k % 2) * 5;
          u += P("M0 8Q" + (x * .3) + " -5 " + x + " " + y, "none", "#5d7034", .9) + G(x, y, 0, .34, pet(5, 13, 7));
        }
        return u;
      }
      case "be": return [-13, 3, 17].map(function (x, i) {
        return P("M0-4Q" + (x / 2) + "-14 " + x + " " + (i * 4 - 8), "none", "#5d7034", 1) + G(x, i * 4 - 8, 0, 1, P("M-3 0C-10 8-9 17-11 20Q-5 16 0 21Q5 16 11 20C9 17 10 8 3 0Z", c, "#4a3050", .7));
      }).join("");
      case "tr": return [-32, 8, 40].map(function (a) {
        return G(0, 0, a, 1, P("M-1.5 0C-2-18-7-26-11-31Q0-27 3-35Q6-27 11-29C5-23 3-16 1.5 0Z", c, "#7a5a20", .6)) + G(0, 0, a, 1, P("M0-22q-4-14-9-18M1-24q1-13 4-18", "none", "#8a6a28", .6));
      }).join("");
      case "lt": return pet(10, 28, 11) + pet(6, 19, 8) + C(0, 0, 7, "#d8b23c");
      default: return "";
    }
  }
  function fruit(t, c, Rf) {
    function ball(x, y, r) { return C(x, y, r, c) + C(x - r * .33, y - r * .33, r * .25, "rgba(255,255,255,.55)", "none"); }
    switch (t) {
      case "be": return [[-9, 6], [3, 13], [11, 2], [-2, -2]].map(function (p) {
        return P("M0-14Q" + (p[0] / 2) + " -6 " + p[0] + " " + (p[1] - 6), "none", "#5d7034", 1) + ball(p[0], p[1], 6.5);
      }).join("");
      case "bu": {
        var s = P("M0-18L0 6", "none", "#5d7034", 1.4);
        for (var i = 0; i < 22; i++) { var y = -10 + i * 1.6; s += ball((Rf() - .5) * (19 - i * .55), y, 4.6); }
        return s;
      }
      case "po": return [-12, 3, 16].map(function (a, i) {
        return G(i * 7 - 7, -6, a, 1, P("M0 0C9 12 9 36-1 54C2 34-4 16 0 0Z", c) + [12, 24, 36].map(function (y) { return C(2, y, 2.2, "rgba(0,0,0,.18)", "none"); }).join(""));
      }).join("");
      case "go": return P("M0-8C16-2 20 24 10 46C4 58-12 56-13 44C-15 22-12-2 0-8Z", c) + P("M-3-4Q-10 24-4 52M3-3Q10 22 5 50", "none", "rgba(40,50,20,.45)", 1.1) + P("M0-8q1-8 7-11", "none", "#4c5e2c", 2);
      case "bg": return P("M0-14L0-3", "none", "#4c5e2c", 2) + ball(0, 18, 22) + ball(22, 6, 11);
      default: return "";
    }
  }
  function root2(t, c) {
    function hair(x, y) { return P("M" + x + " " + y + "q-4 10-12 14M" + x + " " + y + "q3 11 1 18M" + x + " " + y + "q7 7 14 9", "none", "#8a6a48", .9); }
    switch (t) {
      case "rh": return hair(-30, 22) + hair(2, 27) + hair(30, 20) + P("M-48 12C-46-4-30 2-22 6C-18-8 0-6 2 6C12-2 24-6 30 6C40-2 52 6 46 18C40 30 28 20 18 24C10 38-8 34-12 24C-24 34-52 30-48 12Z", c) + P("M-34 6q3 10 0 18M-8 4q4 12 0 24M20 7q3 9 0 16M38 6q3 7 1 13", "none", "rgba(70,40,15,.5)", .9);
      case "tu": return [[-34, 30], [0, 6], [30, -24]].map(function (p) {
        return P("M0 0Q" + (p[0] / 2) + " 6 " + p[0] + " 14", "none", "#8a6a48", 2) + G(p[0], 14, p[1], 1, P("M-3 0C-16 10-12 36 0 48C12 36 16 10 3 0Z", c) + P("M-8 16q8 3 15 0M-6 28q6 2 11 0", "none", "rgba(70,40,15,.45)", .8));
      }).join("");
      case "tp": return P("M-9 0C-8 24-18 36-30 50C-12 40-6 32-2 26C-2 40 4 52 8 62C8 46 6 34 7 26C14 34 22 40 34 42C20 30 9 18 9 0Z", c) + hair(-20, 42) + hair(8, 56);
      case "bl": return hair(-4, 34) + hair(5, 34) + P("M-4-4C-4 6-26 12-22 26C-18 40 18 40 22 26C26 12 4 6 4-4Z", c) + P("M0 0C-10 12-10 28-4 35M0 0C10 12 10 28 4 35", "none", "rgba(60,30,20,.45)", .9);
      default: return "";
    }
  }
  function plant(lt, ft, fc, rt, tint, seed) {
    R = rng(seed * 7919 + 13);
    var lc = ["#58783a", "#6b8a3c", "#4d7048", "#738f45"][seed % 4];
    var s = '<ellipse cx="160" cy="236" rx="96" ry="8" fill="#b89d68" opacity=".35"/>';
    if (lt === "fu") {
      var cap = function (x, y, k) {
        return G(x, y, 0, k, P("M-7 0C-4 30-12 52-14 70L10 70C6 50 4 30 7 0Z", "#6e3b22") + P("M-70 2C-62-44 52-52 72-4C48 6 30-2 0 8C-30 16-52 0-70 2Z", tint || "#8c3a22") + P("M-58-2C-46-32 40-38 60-8M-44 0C-32-20 30-26 46-7M-22 2C-14-10 14-12 26-4", "none", "#e2a45a", 1.6, 'opacity=".7"'));
      };
      return s + cap(125, 108, 1) + cap(218, 160, .6) + cap(75, 188, .4);
    }
    var base = rt === "-" ? 232 : 184;
    if (rt !== "-") s += P("M55 " + base + "Q110 " + (base - 6) + " 160 " + base + "T265 " + (base - 1), "none", "#9a7b4e", 1.4, 'stroke-dasharray="5 4"') + G(160, base - 2, 0, 1, root2(rt, tint || "#c9a06a"));
    if (lt === "gr") {
      for (var i = 0; i < 11; i++) {
        var a = (i - 5) * 9 + (R() - .5) * 8;
        s += '<g transform="translate(' + (160 + (i - 5) * 2.5) + " " + base + ") rotate(" + a + ") scale(" + (i % 2 ? 1 : -1) + ",1) scale(" + (.95 + R() * .4) + ')">' + leaf("gr", i % 3 ? lc : "#86a14e") + "</g>";
      }
    } else if (lt === "lo") {
      [[92, 120, .85], [228, 142, .95], [118, 180, .55]].forEach(function (p) {
        s += P("M160 " + base + "Q" + p[0] + " " + (base - 20) + " " + p[0] + " " + (p[1] - 18), "none", "#5d7034", 3) + G(p[0], p[1], (p[0] - 160) / 9, p[2], leaf("lo", lc));
      });
    } else {
      var climb = lt === "va", top = 36;
      var stems = climb ? ["M160 " + base + "C90 160 230 130 150 90S130 40 215 30"] : ["M160 " + base + "Q152 110 166 " + top, "M160 " + (base - 18) + "Q122 130 88 88", "M160 " + (base - 34) + "Q200 118 236 82"];
      stems.forEach(function (d) { s += P(d, "none", "#5b6b30", 3.2); });
      var pts = climb ? [[145, 174, -70], [152, 153, 72], [182, 132, 82], [160, 100, -84], [140, 74, -58], [150, 55, 30], [180, 37, -20], [214, 31, 66]]
        : [[157, 150, -78], [157, 132, 76], [156, 108, -58], [158, 88, 60], [162, 62, -42], [166, 38, 6], [126, 135, -96], [108, 116, -20], [89, 89, -48], [198, 120, 94], [218, 103, 22], [235, 83, 48]];
      var size = { ov: .86, he: .82, ro: .78, va: .8, pa: .82, tr: .82, la: .82, fe: .82, ne: .8, bi: .85 }[lt] || .85;
      pts.forEach(function (p) { s += G(p[0], p[1], p[2] + (R() - .5) * 16, size * (.82 + R() * .3), P("M0 6L0-3", "none", "#5b6b30", 1.6) + leaf(lt, lc)); });
    }
    var fx = lt === "gr" || lt === "lo" ? [[160, 62], [196, 86]] : [[168, 40], [86, 84], [236, 80]];
    if (ft !== "-") {
      if (lt === "gr" || lt === "lo") fx.forEach(function (p) { s += P("M160 " + base + "Q" + (p[0] - 8) + " " + (p[1] + 60) + " " + p[0] + " " + p[1], "none", "#5b6b30", 2.4); });
      fx.forEach(function (p, i) { s += G(p[0], p[1], (p[0] - 160) / 5, lt === "lo" ? (i ? .7 : 1.15) : (i ? .8 : 1), flower(ft, COL[fc], R)); });
    }
    return s;
  }
  function draw(h, seed) {
    var a = h.art, lt = a[0], fl = a[1], flc = a[2], fr = a[3], frc = a[4], rt = a[5], dried = a[6], dc = a[7];
    var s = plant(lt, fl, flc, rt, dc, seed);
    if (fr !== "-") {
      var Rf = rng(seed + 5), k = fr === "bg" ? 1 : 1.05;
      s += G(fr === "bg" ? 112 : 122, fr === "po" ? 104 : fr === "go" ? 100 : 112, 0, k, fruit(fr, COL[frc], Rf));
      if (fr !== "go") s += G(204, fr === "po" ? 92 : 100, 0, k * .75, fruit(fr, COL[frc], Rf));
    }
    return s;
  }
  function remedy(h, seed) {
    var Rf = rng(seed * 31 + 7), kind = h.art[6];
    var def = { la: "#7f8050", ho: "#c99a35", th: "#d9bc86", ha: "#7a5130", vo: "#8d5a32" }[kind], c = h.art[7] || def;
    var s = '<ellipse cx="160" cy="44" rx="112" ry="37" fill="#c79d5d" stroke="#6d4b22" stroke-width="2"/><ellipse cx="160" cy="42" rx="100" ry="29" fill="#e0bf84" stroke="#8a6530"/>';
    for (var x = 72; x < 256; x += 16) s += P("M" + x + " 24q-8 18 0 36", "none", "#b68d4e", 1);
    var n = { la: 26, ho: 20, th: 11, ha: 34, vo: 13 }[kind];
    for (var i = 0; i < n; i++) {
      var t = Rf() * 6.283, r = Math.sqrt(Rf()), px = 160 + Math.cos(t) * r * 76, py = 41 + Math.sin(t) * r * 20, a = Rf() * 360;
      s += G(px, py, a, .8 + Rf() * .4, kind === "la" ? P("M0 9C-8 4-5-6 1-11C3-4 9 2 0 9Z", c, "#3f3a1c", .6) + P("M0 8L1-8", "none", "#efe6b0", .5)
        : kind === "ho" ? [0, 60, 120, 180, 240, 300].map(function (q) { return G(0, 0, q, 1, P("M0 0C-4-3-3-10 0-10C3-10 4-3 0 0Z", c, "#6b4a18", .5)); }).join("") + C(0, 0, 2.5, "#7a5a1a")
        : kind === "th" ? '<ellipse rx="14" ry="9" fill="' + c + '" stroke="#6d4b22" stroke-width="1.6"/><ellipse rx="8" ry="5" fill="none" stroke="#8a6530" stroke-width=".7"/><circle r="1.5" fill="#8a6530"/>'
        : kind === "ha" ? '<ellipse rx="6" ry="4.5" fill="' + c + '" stroke="#2c1c10" stroke-width=".6"/><ellipse cx="-2" cy="-1.5" rx="1.6" ry="1" fill="#fff" opacity=".45"/>'
        : P("M-15-4Q0-11 15-5L13 3Q0-3-13 5Z", c, "#4a2c14", .8));
    }
    return s;
  }

  /* ---------- Trang lich ---------- */
  function herbIndex(d, m) {
    var doy = Math.round((Date.UTC(2028, m - 1, d) - Date.UTC(2028, 0, 1)) / 864e5);
    return (doy * 37) % HERBS.length;
  }
  function info(date) {
    var d = date.getDate(), m = date.getMonth() + 1, y = date.getFullYear(), L = lunar(d, m, y), j = L.j;
    var can = mod(j + 9, 10), chi = mod(j + 1, 12), mcan = mod(L.y * 12 + L.m + 3, 10), mchi = (L.m + 1) % 12;
    var term = INT(sunLong(j + 1) / 15), newTerm = term !== INT(sunLong(j) / 15);
    var smonth = mod(INT(mod(sunLong(j + 1) - 315, 360) / 30) + 2, 12);
    var star = mod(chi - ((L.m - 1) % 6) * 2, 12);
    var hstart = ((chi % 6) * 2 + 8) % 12;
    var hours = CHI.map(function (_, i) { return GOOD.indexOf(mod(i - hstart, 12)) >= 0; });
    var gz = mod(6 * can - 5 * chi, 60);
    var feasts = [], lk = L.d + "/" + L.m, sk = d + "/" + m;
    if (!L.leap && LUN[lk]) feasts.push(LUN[lk]);
    var nx = new Date(y, m - 1, d + 1), tm = lunar(nx.getDate(), nx.getMonth() + 1, nx.getFullYear());
    if (tm.d === 1 && tm.m === 1 && !tm.leap) feasts.push("Giao thừa");
    if (SOL[sk]) feasts.push(SOL[sk]);
    var red = date.getDay() === 0 || OFF.indexOf(sk) >= 0 || (!L.leap && LOFF.indexOf(lk) >= 0);
    return {
      d: d, m: m, y: y, L: L, j: j, can: can, chi: chi, mcan: mcan, mchi: mchi, term: term, newTerm: newTerm,
      feasts: feasts, red: red, star: star, hours: hours, truc: TRUC[mod(chi - smonth, 12)],
      tu: TU[mod(j + 11, 28)], napam: NAPAM[INT(gz / 2)], good: GOOD.indexOf(star) >= 0
    };
  }

  root.HerbDay = {
    herbs: HERBS, herbsEn: HERBS_EN, info: info, herbIndex: herbIndex, draw: draw, remedy: remedy,
    lunar: lunar, SAY: SAY, SAY_EN: root.SAY_EN || [], CAN: CAN, CHI: CHI, TIET: TIET, NAPAM: NAPAM,
    TRUC: TRUC, TU: TU, STAR: STAR, HY: HY, TAI: TAI, WD: WD, COL: COL,
    I18: root.HERB_I18N || {}
  };
})(typeof window !== "undefined" ? window : this);
