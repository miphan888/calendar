/* Household văn khấn for a Vietnamese family, in the warm Central voice
   ("Dạ, con...", "các Ngài", "Bổn cảnh Thành hoàng", "ông bà nội ngoại"),
   built on the wording of the classic collections rather than on short
   modern paraphrases:

     - Văn khấn cổ truyền Việt Nam, NXB Văn hóa - Thông tin
       (giao thừa, tất niên, ông Công ông Táo, mùng 1, hóa vàng, khai trương)
     - Phong tục Việt Nam, Phan Kế Bính (lễ tiễn cựu niên, nghinh tân niên)
     - Tục thờ cúng của người Việt, GS.TS Ngô Đức Thịnh, NXB Khoa học Xã hội
       (giao thừa trong nhà, Táo quân)
     - The full texts as published by VietNamNet, VTC News, VOH, Soha and
       Tiền Phong (2024-2026 Tết features), which reprint the books above.

   Each prayer keeps the classic order: niệm Phật, kính lạy, ngày giờ và tín
   chủ, cớ sự, lễ vật, kính mời, cúi xin, lời nguyện, rồi ba lạy. The wording
   is fuller than a one-paragraph prayer on purpose: a family reads it once a
   year, so it should sound like something worth reading.

   Placeholders are filled from the family profile and the date the reader
   picks: {{family}} {{address}} {{hometown}} {{ho}} {{solar}} {{lunar}}
   {{yearcc}} {{daycc}} {{hour}}. Empty fields stay as a ruled blank. */
(function (root) {
  "use strict";

  function fold(s) {
    return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  }

  var P = {
    open: "Nam mô A Di Đà Phật!\nNam mô A Di Đà Phật!\nNam mô A Di Đà Phật!\n\n" +
      "Dạ, con lạy chín phương Trời, mười phương Chư Phật, Chư Phật mười phương.\n" +
      "Con kính lạy Đức Đương Lai Hạ Sanh Di Lặc Tôn Phật.\n" +
      "Con kính lạy Đức Bồ tát Quán Thế Âm cứu khổ cứu nạn chúng sinh.",
    date: "Hôm nay nhằm {{lunar}}, tức {{solar}}.",
    who: "Dạ, con tên là {{family}}, ngụ tại {{address}}.",
    ancestors: "Các cụ Cao tằng Tổ khảo, Cao tằng Tổ tỷ, bá thúc huynh đệ, cô di tỷ muội, cùng chư vị hương linh nội tộc ngoại tộc {{ho}}.",
    close: "Dạ, chúng con lễ bạc tâm thành, trước án kính lễ, cúi xin các Ngài thương xót chứng giám, phù hộ độ trì cho toàn gia được bình an, mạnh khỏe, trên thuận dưới hòa, trong ấm ngoài êm.\n\n" +
      "Nam mô A Di Đà Phật!\nNam mô A Di Đà Phật!\nNam mô A Di Đà Phật! (3 lần, 3 lạy)"
  };

  function body(parts) { return parts.filter(Boolean).join("\n\n"); }
  function lay(list) {
    return "Dạ, con kính lạy:\n- " + list.filter(Boolean).join("\n- ");
  }

  var ITEMS = [
    {
      id: "ong-tao",
      title: "Cúng ông Công ông Táo",
      when: "23 tháng Chạp",
      tags: "tao quan ong cong ong tao 23 chap tet bep",
      lunar: { month: 12, day: 23 },
      text: body([
        P.open,
        lay([
          "Ngài Đông Trù Tư mệnh Táo phủ Thần quân.",
          "Ngài Bản gia Thổ địa Long mạch Tôn thần.",
          "Các Ngài Ngũ phương, Ngũ thổ, Phúc đức chính thần.",
          "Các vị Thần linh cai quản trong nhà con."
        ]),
        P.date,
        P.who,
        "Dạ, hôm nay ngày 23 tháng Chạp, cũng là ngày Ngài Táo quân từ giã bếp nhà để về chầu Thiên đình. Năm qua, nhờ ơn Ngài giữ cho bếp lửa ấm, cửa nhà yên, con cháu có miếng ăn, có giấc ngủ lành. Cơm canh đạm bạc, hương hoa một nén, chúng con sắm sửa lễ mọn, kính tiễn Ngài lên đường.",
        "Dạ, cúi xin Ngài tâu lên Ngọc Hoàng Thượng đế những điều lành của gia đình con, và che bớt những điều chưa phải. Người ở đời ai cũng có lúc lỡ lời, lỡ tay; xin Ngài thương mà giảm nhẹ, đừng để một lỗi nhỏ làm buồn lòng cả một năm.",
        "Ngài đi rồi, bếp nhà con vẫn giữ tro ấm. Chúng con xin hứa: bếp núc sạch sẽ, ăn ở có trước có sau, kính trên nhường dưới, không để lửa giận cháy trong nhà. Đợi Ngài trở về, xin Ngài lại cho gia đình con một năm mới bình an, mạnh khỏe, làm ăn thuận lợi, con cái thảo hiền.",
        P.close
      ])
    },
    {
      id: "tat-nien",
      title: "Cúng tất niên",
      when: "29 hoặc 30 Tết",
      tags: "tat nien 30 tet 29 tet cuoi nam com tat nien",
      lunar: { month: 12, day: 0 },
      text: body([
        P.open,
        lay([
          "Đức Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
          "Ngài Kim niên đương cai Thái Tuế chí đức Tôn thần.",
          "Ngài Bản cảnh Thành hoàng chư vị Đại Vương.",
          "Ngài Bản xứ Thần linh Thổ địa.",
          "Các Ngài Ngũ phương, Ngũ thổ, Long mạch, Tài thần, Bản gia Táo quân.",
          P.ancestors,
          "Các hương linh tiền chủ, hậu chủ và chư vị hương linh trong xứ này."
        ]),
        P.date,
        P.who,
        "Dạ, đông tàn sắp hết, năm kiệt tháng cùng, xuân tiết gần kề, minh niên sắp tới. Chúng con cùng toàn thể gia quyến sắm sanh phẩm vật, hương hoa, cơm canh thịnh soạn, sửa lễ tất niên, dâng cúng Thiên Địa Tôn thần, phụng hiến Tổ tiên, truy niệm chư linh.",
        "Dạ, bữa cơm cuối năm không chỉ là một lễ. Đó là lời mời ông bà về ăn Tết với con cháu: bàn thờ có hương, mâm cơm có thịt, lòng người có nhớ. Một năm qua, nhờ ơn trên che chở, nhà con được bình an; nhờ ơn các cụ, con cháu được nên người.",
        "Theo như thường lệ tuế trừ cáo tế, cúi xin chư vị Tôn thần, liệt vị gia tiên, bản xứ tiền hậu chư vị hương linh giáng lâm án toạ, phù thuỳ chứng giám, thụ hưởng lễ vật, phù hộ toàn gia lớn bé trẻ già bình an thịnh vượng, bách sự như ý, vạn sự tốt lành, gia đình hòa thuận, trong ấm ngoài êm.",
        "Điều gì trong năm chưa trọn, cúi xin các Ngài lượng thứ. Điều gì đã lành, xin cho con cháu nhớ mà giữ.",
        P.close
      ])
    },
    {
      id: "giao-thua-ngoai",
      title: "Cúng giao thừa ngoài trời",
      when: "Đêm giao thừa",
      tags: "giao thua ngoai troi tat nien dem 30 hanh khien thai tue",
      lunar: { month: 1, day: 1 },
      text: body([
        P.open,
        lay([
          "Đức Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
          "Ngài cựu niên Hành khiển, cựu Hành binh chi thần, cựu Phán quan.",
          "Ngài đương niên Hành khiển, đương niên Hành binh chi thần, đương niên Phán quan.",
          "Ngài Bản cảnh Thành hoàng chư vị Đại Vương.",
          "Ngài Bản xứ Thần linh Thổ địa.",
          "Các Ngài Ngũ phương, Ngũ thổ, Long mạch, Tài thần, Bản gia Táo quân.",
          "Các vị Tôn thần cai quản trong xứ này."
        ]),
        P.date,
        P.who,
        "Nay là phút giao thừa, năm cũ qua đi, năm mới vừa tới, tam dương khang thái, vạn tượng canh tân.",
        "Dạ, ngài Thái Tuế tôn thần trên vâng lệnh Ngọc Hoàng Thượng đế giám sát vạn dân, dưới bảo hộ sinh linh, trừ yêu nghiệt. Quan cũ về triều cửa khuyết, lưu phúc lưu ân; quan mới xuống thay, thể đức hiếu sinh, ban tài tiếp lộc.",
        "Nhân buổi tân xuân, chúng con thành tâm sửa biện hương hoa phẩm vật, nghi lễ cung trần, dâng lên trước án: cúng dâng Phật Thánh, dâng hiến Tôn thần, đốt nén tâm hương, dốc lòng bái thỉnh.",
        "Chúng con kính mời ngài cựu niên đương cai Thái Tuế, ngài tân niên đương cai Thái Tuế chí đức Tôn thần, ngài Bản cảnh Thành hoàng, ngài Bản xứ Thần linh Thổ địa, ngài Hỷ thần, ngài Phúc Đức chính thần, các ngài Ngũ phương, Ngũ thổ, Long mạch, Tài thần, chư vị Bản gia Táo quân, cùng chư vị Thần linh cai quản trong xứ này, cúi xin giáng lâm trước án, thụ hưởng lễ vật.",
        "Nguyện cho gia đình chúng con minh niên khang thái, vạn sự tốt lành; bốn mùa tám tiết được chữ bình an; gia đạo hưng long thịnh vượng, bách sự hanh thông; người người mạnh khỏe, kẻ ở xa được về, người đi xa được an.",
        "Dạ, năm mới cũng là lúc con người làm mới mình. Chúng con xin hứa sống hiền, làm ăn chính đáng, thờ cha kính mẹ, thương người khó hơn mình. Cúi xin chín phương Trời, mười phương Chư Phật cùng chư vị Tôn thần chứng giám cho tấm lòng này.",
        P.close
      ])
    },
    {
      id: "giao-thua-trong",
      title: "Cúng giao thừa trong nhà",
      when: "Đêm giao thừa",
      tags: "giao thua trong nha gia tien dem 30 tet ong ba",
      lunar: { month: 1, day: 1 },
      text: body([
        P.open,
        lay([
          "Ngài Bản gia Thổ Công, ngài Táo quân, ngài Thổ địa Long mạch.",
          P.ancestors,
          "Các hương linh ông bà, cha mẹ đã khuất."
        ]),
        P.date,
        P.who,
        "Dạ, giờ giao thừa vừa tới, năm cũ qua đi, năm mới {{yearcc}} đang đến. Ngôi nhà này, từ mái ngói đến bát cơm, đều có bàn tay ông bà để lại. Hôm nay con cháu quây quần, thắp nén hương, rót chén trà, kính mời các cụ về sum họp ba ngày Tết, như những năm còn nhau.",
        "Chúng con không dám kể công, chỉ xin cảm ơn: cảm ơn các cụ đã sinh ra cha mẹ con, đã dạy con biết điều hay lẽ phải; cảm ơn những năm tháng các cụ gánh cả nhà mà không nói một lời.",
        "Cúi xin các cụ chứng giám lòng thành, phù hộ cho toàn gia bình an, mạnh khỏe, làm ăn hanh thông; cho con cháu học giỏi, biết kính trên nhường dưới, biết giữ nếp nhà.",
        "Ba ngày Tết, xin các cụ cứ ở lại vui cùng con cháu. Hết Tết, chúng con kính tiễn.",
        P.close
      ])
    },
    {
      id: "mung-1",
      title: "Cúng mùng 1 Tết",
      when: "Mùng 1 tháng Giêng",
      tags: "mung 1 tet nguyen dan gia tien chuc tet dau xuan",
      lunar: { month: 1, day: 1 },
      text: body([
        P.open,
        lay([
          "Các cụ Tổ khảo, Tổ tỷ, bá thúc huynh đệ, đường thượng tiên linh và các hương hồn nội tộc, ngoại tộc.",
          "Các hương linh tiền chủ, hậu chủ ở trong đất này."
        ]),
        P.date,
        P.who,
        "Dạ, theo tuế luật, âm dương vận hành, tới tuần Nguyên đán, mồng một đầu xuân, mưa móc thấm nhuần, đón mừng năm mới. Con cháu tưởng niệm ân đức tổ tiên như trời cao biển rộng, khôn đem tấc cỏ báo đáp ba xuân.",
        "Do đó, chúng con cùng toàn thể con cháu trong nhà sửa sang lễ vật, hương hoa nước quả, thắp nén hương thơm, thành kính dâng lên trước án.",
        "Kính mời các cụ Cao tằng Tổ khảo, Cao tằng Tổ tỷ, bá thúc đệ huynh, cô di tỷ muội, nam nữ tử tôn nội ngoại, cúi xin thương xót con cháu, linh thiêng giáng về linh sàng, phù hộ độ trì con cháu năm mới an khang, mọi bề thuận lợi, sự nghiệp hanh thông, bốn mùa không hạn ách nào xâm hại, tám tiết có điềm lành tiếp ứng.",
        "Cúi xin các cụ cho con cháu được thêm tuổi, thêm khôn, bớt nóng giận, bớt tham lam; cho anh em một nhà biết nhìn nhau mà thương, đừng để đồng tiền làm lạnh lòng người.",
        P.close
      ])
    },
    {
      id: "mung-2",
      title: "Cúng mùng 2 Tết",
      when: "Mùng 2 tháng Giêng",
      tags: "mung 2 tet ben ngoai ho ngoai me ong ba ngoai",
      lunar: { month: 1, day: 2 },
      text: body([
        P.open,
        lay([
          "Các cụ Tổ khảo, Tổ tỷ họ ngoại.",
          "Các hương linh ông bà, cha mẹ bên ngoại đã khuất.",
          "Các hương linh họ ngoại, nội tộc và ngoại tộc."
        ]),
        P.date,
        P.who,
        "Dạ, mồng hai Tết, theo nếp cũ, con cháu về bên ngoại. Nhà ngoại là nơi mẹ con lớn lên, là mái tranh có tiếng bà ru, có dáng ông ngồi têm trầu. Hôm nay, dẫu đường xa, chúng con cũng xin thắp nén hương, rót chén trà, nhớ về bên ấy.",
        "Cúi xin ông bà ngoại, các cụ họ ngoại chứng giám: con cháu còn nhớ ơn sinh thành của mẹ, ơn dưỡng dục của ông bà. Máu mủ là sợi dây không ai cắt được, dẫu có khi cả năm mới về thăm một lần.",
        "Xin các cụ phù hộ cho ông bà ngoại còn sống được mạnh khỏe, sống lâu; cho hai họ nội ngoại thuận hòa, đừng vì một lời mà xa nhau; cho con cháu biết đi về cả hai bên, đừng để bên nào phải đợi.",
        P.close
      ])
    },
    {
      id: "mung-3",
      title: "Cúng mùng 3 Tết",
      when: "Mùng 3 tháng Giêng",
      tags: "mung 3 tet hoa vang tien to thay co tiet",
      lunar: { month: 1, day: 3 },
      text: body([
        P.open,
        lay([
          P.ancestors,
          "Các hương linh ông bà nội ngoại."
        ]),
        P.date,
        P.who,
        "Dạ, mồng ba Tết, ba ngày sum họp đã trọn. Hương đã tàn, mâm cỗ đã nguội, con cháu sắp trở lại với việc làm, việc học. Chúng con xin làm lễ tiễn các cụ.",
        "Cảm ơn các cụ đã về ăn Tết với con cháu. Ba ngày qua, nhà có tiếng cười, bàn thờ có khói hương; con cháu được sống lại một chút những năm tháng đủ đầy, khi ông bà còn ngồi ở chiếc ghế ấy.",
        "Cúi xin các cụ trở về, phù hộ cho cả nhà một năm bình an. Điều hay con cháu xin giữ, điều dở xin sửa. Chúng con xin hóa vàng ngay ngắn, thành kính, không phô trương, vì lễ là ở lòng, không ở số lượng.",
        P.close
      ])
    },
    {
      id: "hoa-vang",
      title: "Văn khấn hóa vàng",
      when: "Mùng 3 hoặc mùng 4 Tết",
      tags: "hoa vang dot vang ma tien ong ba le tat",
      lunar: { month: 1, day: 3 },
      text: body([
        P.open,
        lay([
          P.ancestors,
          "Các hương linh ông bà nội ngoại.",
          "Các vị Tiền chủ, Hậu chủ ở trong đất này."
        ]),
        P.date,
        P.who,
        "Dạ, lễ Tết đã xong, chúng con xin hóa vàng, gửi theo khói một chút lễ mọn thay lời nhớ ơn. Của cải ở dương gian không mang theo được, chỉ có tấm lòng là còn mãi.",
        "Cúi xin các cụ nhận tấm lòng, chứ đừng nhận lễ nặng; nhận nén hương, chứ đừng nhận lời khoe. Con cháu hôm nay còn nhớ đến các cụ, ấy là của quý nhất.",
        "Xin các cụ phù hộ cho cả nhà mạnh khỏe, làm ăn thuận, con cháu thảo hiền. Tháng ngày còn dài, xin các cụ cứ về thăm nhà mỗi độ Tết đến, giỗ đến.",
        P.close
      ])
    },
    {
      id: "ram-gieng",
      title: "Cúng rằm tháng Giêng",
      when: "15 tháng Giêng",
      tags: "ram thang gieng nguyen tieu le chua ram dau nam trang",
      lunar: { month: 1, day: 15 },
      text: body([
        P.open,
        lay([
          "Đức Phật Thích Ca Mâu Ni, chư vị Bồ tát, chư Hiền Thánh Tăng.",
          "Ngài Bản cảnh Thành hoàng, ngài Bản xứ Thổ địa, ngài Táo quân.",
          P.ancestors
        ]),
        P.date,
        P.who,
        "Dạ, rằm tháng Giêng là rằm đầu năm, trăng tròn đầu tiên sau Tết. Người mình tin rằng rằm tháng Giêng khấn gì thì cả năm được nấy, nên ai cũng sắm lễ, ai cũng mong một năm tròn như trăng.",
        "Chúng con thành tâm dâng hương hoa, trà quả, cơm canh, cầu cho gia đạo bình an, cầu cho mưa thuận gió hòa, mùa màng no ấm, cầu cho những người đi làm xa được bình yên.",
        "Cúi xin chư Phật từ bi gia hộ, xin các Ngài phù hộ độ trì, tai qua nạn khỏi, làm ăn hanh thông, con cái học hành tấn tới, nhà cửa ấm êm.",
        "Con cũng xin nhắc mình: trăng tròn rồi cũng khuyết, việc đời lúc đầy lúc vơi. Xin cho con biết đủ, biết ơn và biết thương người.",
        P.close
      ])
    },
    {
      id: "khai-truong",
      title: "Cúng khai trương đầu năm",
      when: "Đầu năm mới",
      tags: "khai truong dau nam mo hang lam an cua hang cong ty than tai",
      lunar: { month: 1, day: 0 },
      text: body([
        P.open,
        lay([
          "Đức Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
          "Ngài Kim niên đương cai Thái Tuế chí đức Tôn thần.",
          "Ngài Bản cảnh Thành hoàng, ngài Bản xứ Thần linh Thổ địa.",
          "Các Ngài Ngũ phương, Ngũ thổ, Long mạch, Tài thần, Định phúc Táo quân.",
          "Các vị Tiền chủ, Hậu chủ và chư hương linh ngụ ở khu vực này."
        ]),
        P.date,
        P.who,
        "Dạ, hôm nay là ngày lành tháng tốt, chúng con mở cửa hàng, mở công ty tại {{address}}. Một gian hàng mới, một việc làm mới, cũng là một lời hứa mới với đời.",
        "Chúng con thành tâm sắm sửa hương hoa, trà quả, lễ vật, cáo yết Tôn thần, dâng cúng Bách linh, cúi mong soi xét. Kính mời Quan Đương niên, Quan Đương cảnh, Quan Thần linh Thổ địa, Định phúc Táo quân, cùng chư vị Thần linh cai quản khu vực này giáng lâm chứng giám.",
        "Cúi xin các Ngài phù hộ cho chúng con buôn bán hanh thông, làm ăn thuận lợi, lộc tài vượng tiến, nhân sự bình an; bốn mùa không hạn ách tai ương, tám tiết có điềm lành tiếp ứng; cầu gì cũng được, nguyện gì cũng thành.",
        "Dạ, chúng con xin hứa: buôn bán thật thà, giữ chữ tín, không cân điêu, không nói thách quá lời; làm ăn có lời thì nhớ người làm chung, nhớ kẻ nghèo quanh mình. Có như vậy, lộc mới bền.",
        P.close
      ])
    },
    {
      id: "tho-cong",
      title: "Cúng Thổ Công",
      when: "Mùng 1 hoặc rằm",
      tags: "tho cong tho dia dat dai than tai ban gia",
      lunar: { month: 0, day: 1 },
      text: body([
        P.open,
        lay([
          "Ngài Bản gia Thổ Công.",
          "Ngài Thổ địa Long mạch Tôn thần.",
          "Ngài Táo quân, ngài Ngũ phương Ngũ thổ, Phúc đức chính thần.",
          "Các vị Thần linh cai quản trong nhà con."
        ]),
        P.date,
        P.who,
        "Dạ, nhà con đứng trên đất này, hít thở khí này, ăn nước giếng này. Đất có nền thì nhà mới vững, người có nơi thì lòng mới yên. Hôm nay chúng con thắp nén hương, kính lễ Ngài.",
        "Cúi xin Ngài giữ cho nhà cửa yên ổn, người trong nhà mạnh khỏe, ra vào bình an, làm ăn thuận lợi, tai ương tránh xa.",
        "Xin Ngài nhắc nhở con biết giữ nhà sạch, giữ đất lành: không xả rác bừa, không nói lời nặng, không để hàng xóm phải phiền vì mình.",
        P.close
      ])
    },
    {
      id: "mung-1-thang",
      title: "Cúng mùng 1 hàng tháng",
      when: "Mùng 1 âm lịch",
      tags: "mung 1 hang thang so nguyen ram dau thang",
      lunar: { month: 0, day: 1 },
      text: body([
        P.open,
        lay([
          "Ngài Táo quân, ngài Thổ Công, ngài Thổ địa Long mạch.",
          P.ancestors
        ]),
        P.date,
        P.who,
        "Dạ, ngày đầu tháng, con thắp nén hương, rót chén trà, kính lễ các Ngài và các cụ. Một tháng vừa qua đi, một tháng mới lại đến; con xin điểm lại những điều đã làm, để tạ ơn và để tự nhắc mình.",
        "Cúi xin các Ngài, các cụ phù hộ cho cả nhà một tháng bình an, mạnh khỏe, làm ăn thuận, con cái ngoan, trên dưới thuận hòa.",
        "Xin cho con biết sống chậm một chút, thương nhau nhiều một chút, bớt một câu trách móc, thêm một câu hỏi han.",
        P.close
      ])
    },
    {
      id: "ram-thang",
      title: "Cúng rằm hàng tháng",
      when: "Ngày rằm",
      tags: "ram hang thang ngay ram 15 tron trang",
      lunar: { month: 0, day: 15 },
      text: body([
        P.open,
        lay([
          "Đức Phật Thích Ca Mâu Ni, chư vị Bồ tát.",
          "Ngài Táo quân, ngài Thổ địa, ngài Thổ Công.",
          P.ancestors
        ]),
        P.date,
        P.who,
        "Dạ, ngày rằm, trăng tròn, nhà nhà sắm lễ, chùa chiền đông người. Con cũng xin thắp hương, cầu cho gia đình được bình an, cho cha mẹ được khỏe, cho con cháu được nên người.",
        "Cúi xin chư Phật từ bi gia hộ, xin các Ngài phù hộ độ trì. Nguyện cho con bớt tham, bớt giận, bớt si; nguyện cho nhà con ăn ở hiền lành, gặp điều lành.",
        P.close
      ])
    },
    {
      id: "vu-lan",
      title: "Cúng Vu Lan",
      when: "Rằm tháng Bảy",
      tags: "vu lan ram thang 7 bao hieu cha me on sinh thanh muc kien lien",
      lunar: { month: 7, day: 15 },
      text: body([
        P.open,
        lay([
          "Đức Phật Thích Ca Mâu Ni, chư vị Bồ tát, chư Hiền Thánh Tăng.",
          "Đức Tôn giả Đại Hiếu Mục Kiền Liên.",
          P.ancestors,
          "Cửu huyền thất tổ nội ngoại.",
          "Các hương linh không nơi nương tựa."
        ]),
        P.date,
        P.who,
        "Dạ, rằm tháng Bảy, mùa Vu Lan báo hiếu. Ngày này, người ta nhớ đến công ơn cha mẹ, nhớ đến những người đã khuất. Nhà con cũng vậy: bàn thờ có hương, lòng có nhớ.",
        "Ơn cha như núi Thái Sơn, ơn mẹ như nước trong nguồn; cha mẹ nuôi con một đời không tính công, con báo đáp một ngày cũng chẳng kể gì. Hôm nay, con xin dâng lên các cụ, lên cha mẹ đã khuất và cha mẹ còn sống một tấm lòng.",
        "Con xin nguyện: cha mẹ còn sống, con xin đền đáp bằng bữa cơm, bằng câu hỏi han, bằng lần về thăm; cha mẹ đã khuất, con xin giữ nếp nhà, nhớ ngày giỗ, nhắc con cháu một câu chuyện cũ.",
        "Chúng con lại kính mời các hương linh chưa được siêu thoát, không nơi nương tựa về đây dự lễ, mong các vị được ấm một bữa, được vui một chút.",
        "Cúi xin Đức Phật từ bi, cúi xin các Ngài chứng giám, cho người đã khuất được an lành, người còn sống được bình an, cho con biết thương — mà thương đúng lúc.",
        P.close
      ])
    },
    {
      id: "trung-thu",
      title: "Cúng Tết Trung thu",
      when: "Rằm tháng Tám",
      tags: "trung thu ram thang 8 tre em den long banh nuong",
      lunar: { month: 8, day: 15 },
      text: body([
        P.open,
        lay([
          "Đức Phật, chư vị Bồ tát.",
          "Ngài Táo quân, ngài Thổ địa, ngài Thổ Công.",
          P.ancestors
        ]),
        P.date,
        P.who,
        "Dạ, rằm tháng Tám, trăng sáng nhất năm, Tết Trung thu của trẻ em. Bánh nướng, bánh dẻo, đèn lồng, tiếng trẻ reo — đó là những gì còn lại trong ký ức mỗi người về tuổi thơ.",
        "Chúng con dâng hương hoa, trà quả, bánh trái, cúi xin các Ngài, các cụ phù hộ cho trẻ em trong nhà mạnh khỏe, học giỏi, sống hồn nhiên; cho người lớn đừng để tuổi thơ phải lo cơm áo.",
        "Xin cho nhà con mỗi mùa trung thu có tiếng cười, có người về, có bánh để chia.",
        P.close
      ])
    },
    {
      id: "doan-ngo",
      title: "Cúng Tết Đoan Ngọ",
      when: "Mùng 5 tháng Năm",
      tags: "doan ngo diet sau bo muoi 5 thang 5 ruou nep",
      lunar: { month: 5, day: 5 },
      text: body([
        P.open,
        lay([
          "Ngài Táo quân, ngài Thổ địa, ngài Thổ Công.",
          P.ancestors
        ]),
        P.date,
        P.who,
        "Dạ, mùng năm tháng Năm, Tết Đoan Ngọ. Theo nếp cũ, sáng hôm nay cả nhà ăn rượu nếp, trái cây, để giết sâu bọ trong người, gột rửa những tháng ngày nắng nóng.",
        "Chúng con dâng lên các Ngài, các cụ lễ mọn: trái cây, rượu nếp, hương hoa. Cúi xin phù hộ cho cả nhà mạnh khỏe qua mùa nắng, ăn được ngủ được, làm ăn yên ổn, không bệnh không tật.",
        "Xin nhắc con: của ngon vật lạ không bằng cơm lành canh ngọt, cha mẹ khỏe, con cái vui.",
        P.close
      ])
    },
    {
      id: "gio-to",
      title: "Cúng Giỗ tổ Hùng Vương",
      when: "10 tháng Ba",
      tags: "gio to hung vuong 10 thang 3 lac hong dung nuoc",
      lunar: { month: 3, day: 10 },
      text: body([
        P.open,
        lay([
          "Các Vua Hùng đã có công dựng nước.",
          "Các bậc tiền nhân đã mở đất, giữ nước.",
          P.ancestors
        ]),
        P.date,
        P.who,
        "Dạ, ngày Giỗ tổ Hùng Vương, mùng mười tháng Ba. Con cháu ngàn đời vẫn nhớ lời dặn: các Vua Hùng đã có công dựng nước, con cháu phải cùng nhau giữ lấy nước.",
        "Chúng con thành tâm tưởng nhớ các Vua Hùng, tưởng nhớ những người đã mở đất, đắp đê, dạy dân trồng lúa, dệt vải. Nước này có được như hôm nay là nhờ rất nhiều đời người đã ngã xuống mà không ai lớn tiếng kể công.",
        "Cúi xin các Ngài phù hộ cho con cháu sức khỏe, ăn ở hiền lành, giữ gìn nếp nhà, đất nước yên ổn, trên thuận dưới hòa.",
        "Con xin nhắc mình: giữ nước trước hết là giữ điều phải, giữ chữ tín, không để người ngoài coi thường.",
        P.close
      ])
    },
    {
      id: "phat-dan",
      title: "Cúng Phật Đản",
      when: "15 tháng Tư",
      tags: "phat dan le phat 15 thang 4 thich ca tu bi",
      lunar: { month: 4, day: 15 },
      text: body([
        P.open,
        lay([
          "Đức Phật Thích Ca Mâu Ni.",
          "Chư vị Bồ tát, chư Hiền Thánh Tăng."
        ]),
        P.date,
        P.who,
        "Dạ, ngày rằm tháng Tư, ngày Đức Phật ra đời. Người ta kể nhiều chuyện lạ về buổi sáng ấy, nhưng điều Ngài để lại sau cả một đời thì giản dị: bớt khổ cho mình, bớt khổ cho người.",
        "Chúng con dâng hương hoa, trà quả, kính mừng ngày Phật Đản. Cúi xin Đức Phật từ bi gia hộ cho gia đình con mạnh khỏe, bớt nóng giận, sống hiền, làm ăn chính đáng.",
        "Xin cho con hiểu một điều nhỏ: bát nước tắt được lửa nóng, một câu nói nhẹ nhõm hơn mọi lời hơn thua.",
        P.close
      ])
    },
    {
      id: "sao-giai-han",
      title: "Cúng sao giải hạn đầu năm",
      when: "Đầu năm",
      tags: "sao giai han dau nam cung sao tuoi van han",
      lunar: { month: 1, day: 0 },
      text: body([
        P.open,
        lay([
          "Đức Hoàng Thiên Hậu Thổ chư vị Tôn thần.",
          "Chư vị Tinh quân cai quản bản mệnh của từng người trong nhà.",
          "Ngài Bản cảnh Thành hoàng, ngài Bản xứ Thổ địa.",
          P.ancestors
        ]),
        P.date,
        P.who,
        "Dạ, đầu năm mới, mỗi tuổi có một ngôi sao chiếu mệnh, năm may năm rủi khác nhau. Chuyện sao chuyện hạn, con không dám cầu gì hơn là xin các Ngài soi đường cho con biết sửa mình.",
        "Chúng con thành tâm sắm lễ, dâng hương hoa, trà quả, cầu xin chư vị Tinh quân giải bớt điều không lành, cho năm nay được bình an, mạnh khỏe, làm ăn thuận, gia đạo yên.",
        "Dạ, con hiểu: vận hạn có phần trời, còn phúc đức là phần người. Chúng con xin hứa ăn ở hiền lành, làm ăn chính đáng, thương người khó hơn mình — đó cũng là cách giải hạn bền nhất.",
        P.close
      ])
    },
    {
      id: "cau-an",
      title: "Văn khấn cầu an",
      when: "Khi trong nhà cần bình an",
      tags: "cau an binh an suc khoe benh lo au gia dinh",
      text: body([
        P.open,
        lay([
          "Đức Phật Thích Ca Mâu Ni, chư vị Bồ tát.",
          "Ngài Bản cảnh Thành hoàng, ngài Bản xứ Thổ địa, ngài Táo quân.",
          P.ancestors
        ]),
        P.date,
        P.who,
        "Dạ, hôm nay con đến trước án không vì ngày lễ, chỉ vì lòng cần một chỗ để tựa. Có những chuyện con không xoay được: tuổi già của cha mẹ, cơn bệnh của người thân, khoản nợ, nỗi lo ngày mai. Con xin đặt xuống đây.",
        "Cúi xin chư Phật, các Ngài, các cụ cho gia đình con được bình an; người bệnh chóng khỏe, người già đỡ đau, người trẻ đỡ lo; cho con đủ sức để lo, đủ lòng để thương, đủ bình tĩnh để làm việc phải làm.",
        "Xin cho con biết: có những điều phải chịu, có những điều phải sửa; đừng oán trời, đừng trách người.",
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
    if (kids.length) {
      var both = p.husband && p.wife;
      core += (both ? ", các con là " : ", cùng các con là ") + joinNames(kids);
    }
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

  function words(s) {
    return fold(s).replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean);
  }
  /* 2 = the whole word, 1 = a word starting with the token (from 3 letters,
     so "khai tru" still finds "khai trương" but "an" does not match "anh") */
  function hits(hay, tok) {
    for (var i = 0; i < hay.length; i++) {
      if (hay[i] === tok) return 2;
      if (tok.length >= 3 && hay[i].indexOf(tok) === 0) return 1;
    }
    return 0;
  }
  function search(q) {
    var toks = words(q);
    if (!toks.length) return ITEMS.slice();
    var F = ITEMS.map(function (it) {
      return { t: words(it.title), w: words(it.when), g: words(it.tags), b: words(it.text) };
    });
    function weight(f, tok, withBody) {
      var s = 4 * hits(f.t, tok) + 2 * hits(f.w, tok) + 1.5 * hits(f.g, tok);
      if (withBody) s += 0.8 * hits(f.b, tok);
      return s;
    }
    /* first the name, the occasion and the keywords; only when nothing
       matches there, look inside the prayer text itself */
    function pick(withBody) {
      var out = [];
      ITEMS.forEach(function (it, i) {
        var total = 0;
        for (var k = 0; k < toks.length; k++) {
          var s = weight(F[i], toks[k], withBody);
          if (!s) return;
          total += s;
        }
        out.push({ it: it, s: total, i: i });
      });
      return out.sort(function (a, b) { return b.s - a.s || a.i - b.i; }).map(function (x) { return x.it; });
    }
    var found = pick(false);
    return found.length ? found : pick(true);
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
