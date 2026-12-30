/* Household văn khấn in the Central Vietnamese style.
   Wording follows the way Central families phrase the address and closing:
   "Dạ, con...", "các Ngài", "Bổn cảnh Thành hoàng", "ông bà nội ngoại",
   "cúi xin các Ngài thương xót" and "lạy ba lạy".
   Reference wording: Central Vietnamese prayer articles (izumi.edu.vn,
   tamlinhso.com) and the existing traditional household forms.
   Placeholders are filled from the family profile and the date the reader picks.
   Empty fields stay as a ruled blank. */
(function (root) {
  "use strict";

  function fold(s) {
    return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  }

  var P = {
    open: "Nam mô A Di Đà Phật!\nNam mô A Di Đà Phật!\nNam mô A Di Đà Phật!\n\nDạ, con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.",
    ancestors: "Các cụ ông bà tổ tiên nội ngoại {{ho}}.",
    date: "Hôm nay nhằm ngày {{lunar}}, tức ngày {{solar}}.",
    who: "Dạ, con tên là {{family}}, ngụ tại {{address}}.",
    close: "Dạ, chúng con lễ bạc tâm thành, cúi xin các Ngài thương xót, chứng giám lòng thành và phù hộ độ trì cho gia đình con được bình an, mạnh khỏe, làm ăn thuận lợi, con cháu hiếu thảo.\nCon xin lạy ba lạy.\nNam mô A Di Đà Phật!"
  };

  function body(parts) { return parts.filter(Boolean).join("\n\n"); }

  var ITEMS = [
    {
      id: "ong-tao",
      title: "Cúng ông Công ông Táo",
      when: "23 tháng Chạp",
      tags: "tao quan ong cong ong tao 23 chap tet",
      lunar: { month: 12, day: 23 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Đức Hoàng Thiên Hậu Thổ chư vị Tôn thần.\n- Ngài Táo quân.\n- Các Ngài Thần linh cai quản trong nhà.",
        P.date,
        P.who,
        "Dạ, nay đến ngày 23 tháng Chạp, chúng con thành tâm sắm sửa hương hoa, lễ vật, kính tiễn ngài Táo quân về chầu trời. Cúi xin ngài tâu bày những điều lành của gia đình, che bớt những điều chưa phải, phù hộ năm mới được bình an, mạnh khỏe, làm ăn thuận lợi, con cái thảo hiền.",
        "Chúng con xin hứa giữ gìn bếp núc sạch sẽ, ăn ở hiền lành, kính trên nhường dưới.",
        P.close
      ])
    },
    {
      id: "tat-nien",
      title: "Cúng tất niên",
      when: "29 hoặc 30 Tết",
      tags: "tat nien 30 tet 29 tet cuoi nam",
      lunar: { month: 12, day: 0 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Đức Hoàng Thiên Hậu Thổ chư vị Tôn thần.\n- Ngài Táo quân.\n- " + P.ancestors + "\n- Các hương linh ông bà nội ngoại trong gia đình.",
        P.date,
        P.who,
        "Dạ, năm cũ sắp hết, chúng con thành tâm sắm sửa hương hoa, trà quả, kim ngân, dâng lên các cụ tổ tiên. Chúng con kính mời các cụ về sum họp, chứng giám lòng thành, phù hộ độ trì cho cả nhà qua năm mới được mạnh khỏe, bình an, làm ăn mở mang, con cháu ngoan hiền.",
        "Những điều trong năm chưa tròn, cúi xin các cụ lượng thứ. Chúng con xin nhớ ơn và giữ nếp nhà.",
        P.close
      ])
    },
    {
      id: "giao-thua-ngoai",
      title: "Cúng giao thừa ngoài trời",
      when: "Đêm giao thừa",
      tags: "giao thua ngoai troi tat nien dem 30",
      lunar: { month: 1, day: 1 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Đức Hoàng Thiên Hậu Thổ vạn vật chi linh.\n- Ngài Kim Niên Đương Cai Thái Tuế chí đức Tôn thần.\n- Ngài Bổn cảnh Thành hoàng, ngài Bổn xứ Thổ địa.\n- Các Ngài Thần linh cai quản trong xứ này.",
        P.date,
        P.who,
        "Dạ, giờ giao thừa vừa điểm, năm cũ qua, năm mới đến. Dạ, chúng con thành tâm sắm lễ, hương hoa, trầu rượu, kim ngân, kính tiễn vị cựu Thái Tuế và nghinh tiếp vị tân Thái Tuế. Cúi xin các Ngài phù hộ cho xóm làng yên ổn, mưa thuận gió hòa, gia đình chúng con được bình an, mạnh khỏe, làm ăn thuận lợi.",
        P.close
      ])
    },
    {
      id: "giao-thua-trong",
      title: "Cúng giao thừa trong nhà",
      when: "Đêm giao thừa",
      tags: "giao thua trong nha gia tien dem 30 tet",
      lunar: { month: 1, day: 1 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Ngài Táo quân.\n- " + P.ancestors + "\n- Các hương linh ông bà nội ngoại.",
        P.date,
        P.who,
        "Dạ, nhân giờ giao thừa, năm mới {{yearcc}} vừa sang, chúng con thành tâm sắm sửa hương hoa, trà quả, kim ngân, kính mời các cụ tổ tiên về dự lễ. Cúi xin các cụ chứng giám lòng thành, phù hộ độ trì cho toàn gia bình an, mạnh khỏe, làm ăn hanh thông, con cháu thảo hiền, nhà cửa ấm êm.",
        P.close
      ])
    },
    {
      id: "mung-1",
      title: "Cúng mùng 1 Tết",
      when: "Mùng 1 tháng Giêng",
      tags: "mung 1 tet nguyen dan gia tien chuc tet",
      lunar: { month: 1, day: 1 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- " + P.ancestors + "\n- Các hương linh ông bà nội ngoại.",
        P.date,
        P.who,
        "Dạ, nay là mùng 1 Tết Nguyên Đán năm {{yearcc}}, chúng con thành tâm dâng hương hoa, trà quả, mâm cỗ đầu năm. Chúng con kính mời các cụ về sum họp, nhận lễ mừng tuổi, chứng giám lòng thành. Cúi xin các cụ phù hộ cho cả nhà một năm mạnh khỏe, bình an, làm ăn thuận lợi, con cái học hành tiến tới, trên dưới thuận hòa.",
        P.close
      ])
    },
    {
      id: "mung-2",
      title: "Cúng mùng 2 Tết",
      when: "Mùng 2 tháng Giêng",
      tags: "mung 2 tet ben ngoai",
      lunar: { month: 1, day: 2 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- " + P.ancestors + "\n- Các hương linh họ ngoại.",
        P.date,
        P.who,
        "Dạ, nay là mùng 2 Tết, ngày nhớ về họ ngoại. Dạ, chúng con thành tâm dâng hương hoa, lễ vật, kính mời các cụ chứng giám. Cúi xin các cụ phù hộ cho hai họ nội ngoại được mạnh khỏe, bình an, con cháu sum vầy, làm ăn mở mang.",
        P.close
      ])
    },
    {
      id: "mung-3",
      title: "Cúng mùng 3 Tết",
      when: "Mùng 3 tháng Giêng",
      tags: "mung 3 tet hoa vang tien to thay co",
      lunar: { month: 1, day: 3 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- " + P.ancestors + "\n- Các hương linh ông bà nội ngoại.",
        P.date,
        P.who,
        "Dạ, nay là mùng 3 Tết, chúng con thành tâm làm lễ tiễn các cụ. Chúng con xin cảm tạ các cụ đã về sum họp những ngày đầu năm. Cúi xin các cụ phù hộ độ trì cho gia đình được bình an suốt năm, rồi chúng con kính tiễn các cụ hồi cung.",
        "Lễ hóa vàng xin làm ngay ngắn, thành kính, không phô trương.",
        P.close
      ])
    },
    {
      id: "hoa-vang",
      title: "Văn khấn hóa vàng",
      when: "Mùng 3 hoặc mùng 4 Tết",
      tags: "hoa vang dot vang ma tien ong ba",
      lunar: { month: 1, day: 3 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- " + P.ancestors + "\n- Các hương linh ông bà nội ngoại.",
        P.date,
        P.who,
        "Dạ, lễ Tết đã xong, chúng con xin hóa vàng, gửi đến các cụ chút lễ mọn thay lời nhớ ơn. Cúi xin các cụ nhận lấy lòng thành, phù hộ cho cả nhà mạnh khỏe, làm ăn thuận, con cháu hiếu thảo. Chúng con kính tiễn các cụ.",
        P.close
      ])
    },
    {
      id: "ram-gieng",
      title: "Cúng rằm tháng Giêng",
      when: "15 tháng Giêng",
      tags: "ram thang gieng nguyen tieu le chua",
      lunar: { month: 1, day: 15 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Đức Phật, chư vị Bồ tát.\n- Ngài Táo quân, ngài Thổ địa.\n- " + P.ancestors,
        P.date,
        P.who,
        "Dạ, nay là rằm tháng Giêng, rằm đầu năm. Dạ, chúng con thành tâm dâng hương hoa, trà quả, cầu an cho cả nhà. Cúi xin chư vị phù hộ độ trì, tai qua nạn khỏi, làm ăn hanh thông, con cái học hành tấn tới, nhà cửa ấm êm.",
        P.close
      ])
    },
    {
      id: "khai-truong",
      title: "Cúng khai trương đầu năm",
      when: "Đầu năm mới",
      tags: "khai truong dau nam mo hang lam an",
      lunar: { month: 1, day: 0 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Đức Hoàng Thiên Hậu Thổ.\n- Ngài Thần Tài, ngài Thổ địa, ngài Táo quân.\n- " + P.ancestors,
        P.date,
        P.who,
        "Dạ, nhân dịp đầu năm {{yearcc}}, chúng con thành tâm làm lễ khai trương. Cúi xin các Ngài phù hộ cho công việc hanh thông, buôn bán thuận lợi, trên thuận dưới hòa, tai nạn tránh xa, làm ăn chính đáng, giữ chữ tín.",
        P.close
      ])
    },
    {
      id: "tho-cong",
      title: "Cúng Thổ Công",
      when: "Mùng 1 hoặc rằm",
      tags: "tho cong tho dia dat dai than tai",
      lunar: { month: 0, day: 1 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Ngài Bản gia Thổ Công.\n- Ngài Thổ địa, ngài Táo quân.\n- Các Ngài Thần linh cai quản trong nhà.",
        P.date,
        P.who,
        "Dạ, chúng con thành tâm dâng hương hoa, trà quả, kính lễ ngài Thổ Công. Cúi xin ngài giữ nhà cửa yên ổn, người trong nhà mạnh khỏe, làm ăn thuận lợi, chuột bọ tai ương tránh xa.",
        P.close
      ])
    },
    {
      id: "mung-1-thang",
      title: "Cúng mùng 1 hàng tháng",
      when: "Mùng 1 âm lịch",
      tags: "mung 1 hang thang so nguyen ram",
      lunar: { month: 0, day: 1 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Ngài Táo quân, ngài Thổ Công.\n- " + P.ancestors,
        P.date,
        P.who,
        "Dạ, nay là ngày mùng 1, chúng con thành tâm dâng hương hoa, trà quả. Cúi xin các Ngài, các cụ phù hộ cho cả nhà một tháng bình an, mạnh khỏe, làm ăn thuận, con cái ngoan.",
        P.close
      ])
    },
    {
      id: "ram-thang",
      title: "Cúng rằm hàng tháng",
      when: "Ngày rằm",
      tags: "ram hang thang ngay ram 15",
      lunar: { month: 0, day: 15 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Đức Phật.\n- Ngài Táo quân, ngài Thổ địa.\n- " + P.ancestors,
        P.date,
        P.who,
        "Dạ, nay là ngày rằm, chúng con thành tâm dâng hương hoa, trà quả, cầu an. Cúi xin chư vị phù hộ cho gia đình mạnh khỏe, bình an, làm ăn chính đáng, trên dưới thuận hòa.",
        P.close
      ])
    },
    {
      id: "vu-lan",
      title: "Cúng Vu Lan",
      when: "Rằm tháng Bảy",
      tags: "vu lan ram thang 7 xa toi bao hieu",
      lunar: { month: 7, day: 15 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Đức Phật, chư vị Bồ tát.\n- " + P.ancestors + "\n- Cửu huyền thất tổ nội ngoại.\n- Các hương linh không nơi nương tựa.",
        P.date,
        P.who,
        "Dạ, nay là rằm tháng Bảy, mùa Vu Lan báo hiếu. Dạ, chúng con thành tâm sắm lễ, dâng lên các cụ và những hương linh chưa được siêu thoát. Cúi xin các cụ chứng giám lòng thành của con cháu, phù hộ cho người còn sống được mạnh khỏe, người đã khuất được an lành.",
        P.close
      ])
    },
    {
      id: "trung-thu",
      title: "Cúng Tết Trung thu",
      when: "Rằm tháng Tám",
      tags: "trung thu ram thang 8 tre em",
      lunar: { month: 8, day: 15 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Ngài Táo quân, ngài Thổ địa.\n- " + P.ancestors,
        P.date,
        P.who,
        "Dạ, nay là rằm tháng Tám, Tết Trung thu. Dạ, chúng con thành tâm dâng hương hoa, trà quả, bánh trái. Cúi xin các Ngài, các cụ phù hộ cho trẻ em trong nhà mạnh khỏe, học hành tiến tới, cả nhà vui vẻ, bình an.",
        P.close
      ])
    },
    {
      id: "doan-ngo",
      title: "Cúng Tết Đoan Ngọ",
      when: "Mùng 5 tháng Năm",
      tags: "doan ngo diet sau bo muoi 5 thang 5",
      lunar: { month: 5, day: 5 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Ngài Táo quân, ngài Thổ địa.\n- " + P.ancestors,
        P.date,
        P.who,
        "Dạ, nay là mùng 5 tháng Năm, Tết Đoan Ngọ. Dạ, chúng con thành tâm dâng hương hoa, trái cây, rượu nếp. Cúi xin các Ngài phù hộ cho cả nhà trừ được sâu bệnh, mạnh khỏe qua mùa nắng, làm ăn yên ổn.",
        P.close
      ])
    },
    {
      id: "gio-to",
      title: "Cúng Giỗ tổ Hùng Vương",
      when: "10 tháng Ba",
      tags: "gio to hung vuong 10 thang 3",
      lunar: { month: 3, day: 10 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Các Vua Hùng đã có công dựng nước.\n- " + P.ancestors,
        P.date,
        P.who,
        "Dạ, nay là ngày Giỗ tổ Hùng Vương, mùng 10 tháng Ba. Dạ, chúng con thành tâm tưởng nhớ các Vua Hùng và các cụ tổ tiên. Cúi xin các Ngài phù hộ cho con cháu được mạnh khỏe, ăn ở hiền lành, giữ gìn nếp nhà, đất nước yên ổn.",
        P.close
      ])
    },
    {
      id: "phat-dan",
      title: "Cúng Phật Đản",
      when: "15 tháng Tư",
      tags: "phat dan le phat 15 thang 4",
      lunar: { month: 4, day: 15 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Đức Phật Thích Ca Mâu Ni.\n- Chư vị Bồ tát, hiền thánh tăng.",
        P.date,
        P.who,
        "Dạ, nay là ngày Phật Đản, chúng con thành tâm dâng hương hoa, trà quả, kính mừng ngày Đức Phật ra đời. Cúi xin Đức Phật từ bi gia hộ cho gia đình chúng con mạnh khỏe, bớt nóng giận, sống hiền, làm ăn chính đáng.",
        P.close
      ])
    },
    {
      id: "sao-giai-han",
      title: "Cúng sao giải hạn đầu năm",
      when: "Đầu năm",
      tags: "sao giai han dau nam cung sao",
      lunar: { month: 1, day: 0 },
      text: body([
        P.open,
        "Dạ, con kính lạy:\n- Đức Hoàng Thiên Hậu Thổ.\n- Chư vị tinh quân cai quản bản mệnh.\n- " + P.ancestors,
        P.date,
        P.who,
        "Dạ, nhân dịp đầu năm {{yearcc}}, chúng con thành tâm làm lễ giải hạn, dâng hương hoa, trà quả. Cúi xin các Ngài giải bớt điều không lành, phù hộ cho cả nhà tai qua nạn khỏi, mạnh khỏe, làm ăn thuận, ăn ở hiền lành.",
        P.close
      ])
    }
  ];

  function joinNames(list) {
    var a = list.filter(Boolean);
    if (!a.length) return "";
    if (a.length === 1) return a[0];
    return a.slice(0, -1).join(", ") + " và " + a[a.length - 1];
  }

  function familySentence(p) {
    p = p || {};
    var core = "";
    if (p.husband && p.wife) core = p.husband + " cùng vợ là " + p.wife;
    else if (p.husband) core = p.husband;
    else if (p.wife) core = p.wife;
    else core = "………………";
    var kids = (p.children || []).map(function (s) { return String(s || "").trim(); }).filter(Boolean);
    if (kids.length) core += ", cùng các con là " + joinNames(kids);
    return core;
  }

  function fill(item, ctx) {
    var p = ctx.profile || {};
    var ho = "";
    if (p.hoNoi && p.hoNgoai) ho = "họ " + p.hoNoi + " và họ " + p.hoNgoai;
    else if (p.hoNoi) ho = "họ " + p.hoNoi;
    else if (p.hoNgoai) ho = "họ " + p.hoNgoai;
    var map = {
      family: familySentence(p),
      address: (p.address || "").trim() || "………………",
      hometown: (p.hometown || "").trim() || "………………",
      ho: ho || "………………",
      solar: ctx.solar || "………………",
      lunar: ctx.lunar || "………………",
      yearcc: ctx.yearcc || "………………",
      daycc: ctx.daycc || "………………",
      hour: ctx.hour || "………………"
    };
    var text = item.text.replace(/\{\{(\w+)\}\}/g, function (_, k) { return map[k] != null ? map[k] : "………………"; });
    return {
      id: item.id,
      title: item.title,
      when: item.when,
      text: text,
      missing: !p.husband && !p.wife
    };
  }

  function search(q) {
    var f = fold(q).trim();
    if (!f) return ITEMS.slice();
    var words = f.split(/\s+/);
    return ITEMS.filter(function (it) {
      var hay = fold(it.title + " " + it.when + " " + it.tags + " " + it.text);
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    });
  }

  function suggest(lun) {
    if (!lun) return [];
    return ITEMS.filter(function (it) {
      if (!it.lunar) return false;
      if (it.lunar.month && it.lunar.month !== lun.month) return false;
      if (it.lunar.day && it.lunar.day !== lun.day) return false;
      if (it.id === "tat-nien") return false;
      return true;
    });
  }

  root.VanKhan = { items: ITEMS, search: search, fill: fill, suggest: suggest, familySentence: familySentence, fold: fold };
})(typeof globalThis !== "undefined" ? globalThis : this);
