const allSubjects = {
  "khtn9-phan-1": {
    name: "KHTN 9 - Phần I: Trắc nghiệm (30 câu)",
    durationMinutes: 30,
    data: [
      {
        id: "p1-1",
        question: "Tia tới song song với trục chính của thấu kính phân kỳ cho tia ló:",
        image: null,
        options: [
          "đi qua tiêu điểm của thấu kính.",
          "song song với trục chính của thấu kính.",
          "cắt trục chính của thấu kính tại một điểm bất kì.",
          "có đường kéo dài đi qua tiêu điểm chính."
        ],
        correctIndex: 3,
        explanation: "Theo tính chất tia sáng đặc biệt qua thấu kính phân kì: Tia tới song song với trục chính cho tia ló có đường kéo dài đi qua tiêu điểm chính (cùng phía với tia tới)."
      },
      {
        id: "p1-2",
        question: "Ảnh thật cho bởi thấu kính hội tụ bao giờ cũng:",
        image: null,
        options: [
          "cùng chiều, nhỏ hơn vật.",
          "cùng chiều với vật.",
          "ngược chiều, lớn hơn vật.",
          "ngược chiều với vật."
        ],
        correctIndex: 3,
        explanation: "Ảnh thật tạo bởi thấu kính hội tụ luôn ngược chiều với vật (còn độ lớn có thể lớn hơn, bằng hoặc nhỏ hơn vật tùy vị trí đặt vật)."
      },
      {
        id: "p1-3",
        question: "Mỗi kính lúp có ghi các thông số 2x, 3x … gọi là số bội giác. Trong các kính lúp sau, kính lúp nào khi dùng để quan sát một vật sẽ cho ảnh lớn nhất?",
        image: null,
        options: [
          "Kính lúp có số bội giác G = 5.",
          "Kính lúp có số bội giác G = 5,5.",
          "Kính lúp có số bội giác G = 4.",
          "Kính lúp có số bội giác G = 6."
        ],
        correctIndex: 3,
        explanation: "Số bội giác G càng lớn thì tiêu cự càng nhỏ và ảnh quan sát được qua kính lúp càng lớn. Trong các kính trên, G = 6 lớn nhất."
      },
      {
        id: "p1-4",
        question: "Khi quan sát một vật nhỏ qua kính lúp, ta sẽ nhìn thấy ảnh như thế nào?",
        image: null,
        options: [
          "Một ảnh thật, ngược chiều vật.",
          "Một ảnh thật, cùng chiều vật.",
          "Một ảnh ảo, ngược chiều vật.",
          "Một ảnh ảo, cùng chiều vật."
        ],
        correctIndex: 3,
        explanation: "Khi dùng kính lúp, vật được đặt trong khoảng tiêu cự (d < f) của thấu kính hội tụ nên cho ảnh ảo, cùng chiều và lớn hơn vật."
      },
      {
        id: "p1-5",
        question: "Đại lượng R đặc trưng cho tính cản trở:",
        image: null,
        options: [
          "ion của vật gọi là điện trở của vật dẫn.",
          "electron của vật gọi là điện trở của vật dẫn.",
          "hiệu điện thế của vật gọi là điện trở của vật dẫn.",
          "dòng điện của vật gọi là điện trở của vật dẫn."
        ],
        correctIndex: 3,
        explanation: "Điện trở R của một vật dẫn là đại lượng đặc trưng cho mức độ cản trở dòng điện của vật dẫn đó."
      },
      {
        id: "p1-6",
        question: "Nội dung định luật Ohm là:",
        image: null,
        options: [
          "cường độ dòng điện chạy qua dây dẫn tỉ lệ với hiệu điện thế giữa hai đầu dây dẫn và tỉ lệ với điện trở của dây.",
          "cường độ dòng điện chạy qua dây dẫn tỉ lệ thuận với hiệu điện thế giữa hai đầu dây dẫn và không tỉ lệ với điện trở của dây.",
          "cường độ dòng điện chạy qua dây dẫn tỉ lệ thuận với hiệu điện thế giữa hai đầu dây dẫn và tỉ lệ nghịch với điện trở của dây.",
          "cường độ dòng điện chạy qua dây dẫn tỉ lệ nghịch với hiệu điện thế giữa hai đầu dây dẫn và tỉ lệ thuận với điện trở của dây."
        ],
        correctIndex: 2,
        explanation: "Định luật Ohm: I = U / R. Cường độ dòng điện chạy qua dây dẫn tỉ lệ thuận với hiệu điện thế đặt vào hai đầu dây và tỉ lệ nghịch với điện trở của dây."
      },
      {
        id: "p1-7",
        question: "Một dây dẫn làm bằng đồng (copper) có điện trở suất ρ = 1,7.10<sup>-8</sup> Ωm, tiết diện của dây 2 mm<sup>2</sup>, chiều dài 120 m. Giá trị điện trở của dây là:",
        image: null,
        options: [
          "1,02 Ω",
          "3,14 Ω",
          "102 Ω",
          "2,08 Ω"
        ],
        correctIndex: 0,
        explanation: "Đổi S = 2 mm<sup>2</sup> = 2.10<sup>-6</sup> m<sup>2</sup>.<br>R = ρ.l / S = (1,7.10<sup>-8</sup> × 120) / (2.10<sup>-6</sup>) = 1,02 Ω."
      },
      {
        id: "p1-8",
        question: "Mắc nối tiếp ba điện trở có các giá trị lần lượt là 10 Ω, 20 Ω, 30 Ω vào nguồn điện để tạo thành mạch điện, giá trị điện trở tương đương của đoạn mạch là:",
        image: null,
        options: [
          "15 Ω",
          "50 Ω",
          "24 Ω",
          "60 Ω"
        ],
        correctIndex: 3,
        explanation: "Trong đoạn mạch mắc nối tiếp: R<sub>tđ</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub> = 10 + 20 + 30 = 60 Ω."
      },
      {
        id: "p1-9",
        question: "Hiệu điện thế giữa hai đầu một mạch điện gồm 2 điện trở 10 Ω và 30 Ω ghép nối tiếp nhau bằng 20 V. Cường độ dòng điện qua điện trở 10 Ω là:",
        image: null,
        options: [
          "0,5 A",
          "0,67 A",
          "1 A",
          "2 A"
        ],
        correctIndex: 0,
        explanation: "Điện trở tương đương: R<sub>tđ</sub> = 10 + 30 = 40 Ω.<br>Vì mắc nối tiếp nên I<sub>1</sub> = I = U / R<sub>tđ</sub> = 20 / 40 = 0,5 A."
      },
      {
        id: "p1-10",
        question: "Trong mạch gồm các điện trở R<sub>1</sub>, R<sub>2</sub>, ..., R<sub>n</sub> được mắc song song nhau thì:",
        image: null,
        options: [
          "cường độ dòng điện I<sub>AB</sub> = I<sub>1</sub> = I<sub>2</sub> = ... = I<sub>n</sub>.",
          "hiệu điện thế U<sub>AB</sub> = U<sub>1</sub> + U<sub>2</sub> + ... + U<sub>n</sub>.",
          "điện trở tương đương 1/R<sub>AB</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + ... + 1/R<sub>n</sub>.",
          "điện trở tương đương R<sub>AB</sub> = R<sub>1</sub> + R<sub>2</sub> + ... + R<sub>n</sub>."
        ],
        correctIndex: 2,
        explanation: "Trong đoạn mạch mắc song song: I<sub>AB</sub> = I<sub>1</sub> + I<sub>2</sub> + ... + I<sub>n</sub>; U<sub>AB</sub> = U<sub>1</sub> = U<sub>2</sub> = ... = U<sub>n</sub>; và 1/R<sub>AB</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + ... + 1/R<sub>n</sub>."
      },
      {
        id: "p1-11",
        question: "Hai điện trở như nhau được nối song song có điện trở tương đương bằng 2 Ω. Nếu hai điện trở đó mắc nối tiếp thì điện trở tương đương của chúng bằng:",
        image: null,
        options: [
          "2 Ω",
          "4 Ω",
          "8 Ω",
          "16 Ω"
        ],
        correctIndex: 2,
        explanation: "Gọi giá trị mỗi điện trở là R. Khi mắc song song: R<sub>ss</sub> = R / 2 = 2 Ω ⇒ R = 4 Ω.<br>Khi mắc nối tiếp: R<sub>nt</sub> = R + R = 4 + 4 = 8 Ω."
      },
      {
        id: "p1-12",
        question: "Cho đoạn mạch điện trở 10 Ω, hiệu điện thế 2 đầu mạch là 20 V. Trong 1 phút điện năng tiêu thụ của mạch là:",
        image: null,
        options: [
          "2,4 kJ",
          "40 J",
          "24 kJ",
          "120 J"
        ],
        correctIndex: 0,
        explanation: "Đổi t = 1 phút = 60 s.<br>Điện năng tiêu thụ: W = (U<sup>2</sup> / R).t = (20<sup>2</sup> / 10) × 60 = 40 × 60 = 2400 J = 2,4 kJ."
      },
      {
        id: "p1-13",
        question: "Máy phát điện xoay chiều bắt buộc phải gồm các bộ phận chính nào để có thể tạo ra dòng điện?",
        image: null,
        options: [
          "Nam châm vĩnh cửu và sợi dây dẫn nối hai cực nam châm.",
          "Nam châm điện và sợi dây dẫn nối nam châm với đèn.",
          "Cuộn dây dẫn và nam châm.",
          "Cuộn dây dẫn và lõi sắt."
        ],
        correctIndex: 2,
        explanation: "Mọi máy phát điện xoay chiều đều có hai bộ phận chính bắt buộc là cuộn dây dẫn và nam châm (phần tạo ra từ trường và phần tạo ra dòng điện cảm ứng)."
      },
      {
        id: "p1-14",
        question: "Với điều kiện nào thì xuất hiện dòng điện cảm ứng trong một cuộn dây dẫn kín?",
        image: null,
        options: [
          "Khi số đường sức từ xuyên qua tiết diện cuộn dây rất lớn.",
          "Khi số đường sức từ xuyên qua tiết diện cuộn dây được giữ không tăng.",
          "Khi không có đường sức từ nào xuyên qua tiết diện cuộn dây.",
          "Khi số đường sức từ xuyên qua tiết diện cuộn dây biến thiên."
        ],
        correctIndex: 3,
        explanation: "Điều kiện xuất hiện dòng điện cảm ứng trong cuộn dây dẫn kín là số đường sức từ xuyên qua tiết diện cuộn dây biến thiên (tăng hoặc giảm)."
      },
      {
        id: "p1-15",
        question: "Có một nam châm và ống dây như hình vẽ, để tạo ra dòng điện cảm ứng người ta dùng cách nào?",
        image: "khtn9_p1_c15.png",
        options: [
          "Đưa cực nam châm lại gần ống dây.",
          "Đưa cực nam châm ra xa ống dây.",
          "Quay nam châm xung quanh 1 trục thẳng đứng.",
          "Cả A, B, C đúng."
        ],
        correctIndex: 3,
        explanation: "Cả 3 thao tác (đưa lại gần, đưa ra xa, quay nam châm) đều làm cho số đường sức từ xuyên qua tiết diện ống dây kín biến thiên nên đều tạo ra dòng điện cảm ứng."
      },
      {
        id: "p1-16",
        question: "Dòng điện xoay chiều là:",
        image: null,
        options: [
          "dòng điện có chiều không thay đổi theo thời gian.",
          "dòng điện cảm ứng luân phiên đổi chiều theo thời gian.",
          "dòng điện lúc thì có chiều này lúc thì có chiều ngược lại.",
          "dòng điện không đổi chiều liên tục."
        ],
        correctIndex: 1,
        explanation: "Dòng điện xoay chiều là dòng điện cảm ứng có cường độ và chiều luân phiên thay đổi theo thời gian."
      },
      {
        id: "p1-17",
        question: "Dòng điện xoay chiều không có tác dụng gì?",
        image: null,
        options: [
          "Tác dụng hóa học.",
          "Tác dụng quang.",
          "Tác dụng từ.",
          "Tác dụng sinh lí."
        ],
        correctIndex: 0,
        explanation: "Dòng điện xoay chiều có tác dụng nhiệt, tác dụng phát sáng (quang), tác dụng từ và tác dụng sinh lí; không dùng để tạo tác dụng hóa học (như mạ điện, điện phân) vì chiều dòng điện đổi liên tục."
      },
      {
        id: "p1-18",
        question: "Thiết bị nào sau đây không sử dụng dòng điện xoay chiều?",
        image: null,
        options: [
          "Máy thu thanh dùng pin.",
          "Bóng đèn dây tóc mắc vào điện nhà 220 V.",
          "Tủ lạnh.",
          "Ấm điện đun nước."
        ],
        correctIndex: 0,
        explanation: "Pin là nguồn điện một chiều, do đó máy thu thanh dùng pin sử dụng dòng điện một chiều."
      },
      {
        id: "p1-19",
        question: "Dòng điện xoay chiều có tác dụng phát sáng khi đi qua thiết bị nào sau đây?",
        image: null,
        options: [
          "Máy sấy tóc.",
          "Nồi cơm điện.",
          "Đèn huỳnh quang.",
          "Ấm điện đun nước."
        ],
        correctIndex: 2,
        explanation: "Đèn huỳnh quang chuyển hóa điện năng chủ yếu thành quang năng (tác dụng phát sáng)."
      },
      {
        id: "p1-20",
        question: "Năng lượng trong vòng tuần hoàn của nước đến từ đâu?",
        image: null,
        options: [
          "Trái Đất",
          "Sông, suối",
          "Mặt Trời",
          "Dòng nước ngầm"
        ],
        correctIndex: 2,
        explanation: "Năng lượng Mặt Trời làm nước bay hơi, tạo gió đưa hơi nước vào đất liền, ngưng tụ thành mây và mưa, duy trì vòng tuần hoàn nước."
      },
      {
        id: "p1-21",
        question: "Nhiên liệu hóa thạch không có ưu điểm nào sau đây?",
        image: null,
        options: [
          "Dễ sử dụng",
          "Chi phí khai thác không quá cao",
          "Giá thành không quá cao",
          "Nhiên liệu hóa thạch cần hàng trăm triệu năm để hình thành"
        ],
        correctIndex: 3,
        explanation: "Việc cần hàng trăm triệu năm để hình thành là hạn chế (tính không tái tạo, dễ cạn kiệt), không phải ưu điểm."
      },
      {
        id: "p1-22",
        question: "Năng lượng nào dưới đây không phải là năng lượng tái tạo?",
        image: null,
        options: [
          "Thủy triều",
          "Điện Mặt Trời",
          "Điện thủy triều",
          "Nhiệt điện"
        ],
        correctIndex: 3,
        explanation: "Nhiệt điện sử dụng than đá, dầu mỏ hoặc khí thiên nhiên (nhiên liệu hóa thạch), là năng lượng không tái tạo."
      },
      {
        id: "p1-23",
        question: "Nội dung nào sau đây không phải là ưu điểm của năng lượng từ gió?",
        image: null,
        options: [
          "Không gây ô nhiễm môi trường.",
          "Không tốn nhiên liệu.",
          "Thiết bị gọn nhẹ.",
          "Có công suất rất lớn."
        ],
        correctIndex: 2,
        explanation: "Các tua-bin điện gió có kích thước rất lớn, cồng kềnh và đòi hỏi diện tích lắp đặt rộng nên 'Thiết bị gọn nhẹ' không phải là ưu điểm của năng lượng gió."
      },
      {
        id: "p1-24",
        question: "Nội dung nào sau đây không phải là biện pháp sử dụng năng lượng hiệu quả?",
        image: null,
        options: [
          "Tận dụng gió và ánh sáng tự nhiên.",
          "Tắt các thiết bị điện khi không sử dụng.",
          "Lựa chọn các thiết bị có hiệu suất hoạt động thấp để giảm tối đa năng lượng hao phí.",
          "Cho nhiên liệu được đốt cháy hoàn toàn."
        ],
        correctIndex: 2,
        explanation: "Để giảm năng lượng hao phí, cần lựa chọn các thiết bị có hiệu suất hoạt động CAO, không phải hiệu suất thấp."
      },
      {
        id: "p1-25",
        question: "Kim loại có thể kéo dài thành sợi, dễ dát mỏng hoặc uốn cong do có:",
        image: null,
        options: [
          "Tính dẫn điện",
          "Ánh kim",
          "Tính dẻo",
          "Tính dẫn nhiệt"
        ],
        correctIndex: 2,
        explanation: "Nhờ có tính dẻo mà kim loại có thể kéo thành sợi, dát mỏng hoặc uốn cong dễ dàng."
      },
      {
        id: "p1-26",
        question: "Hai kim loại nào sau đây thường được sử dụng làm dây dẫn điện?",
        image: null,
        options: [
          "Sắt, vàng",
          "Nhôm, chì",
          "Nhôm, bạc",
          "Nhôm, đồng"
        ],
        correctIndex: 3,
        explanation: "Đồng (Cu) và nhôm (Al) dẫn điện tốt, giá thành hợp lí và phổ biến nên thường được dùng làm dây dẫn điện."
      },
      {
        id: "p1-27",
        question: "Nhôm là kim loại được dùng để chế tạo dụng cụ nhà bếp (nồi, xoong, ấm, chảo…). Có ứng dụng này là do nhôm bền, không độc và có tính chất vật lí ưu việt là:",
        image: null,
        options: [
          "Dẫn điện tốt",
          "Mềm, dẻo",
          "Có ánh kim",
          "Dẫn nhiệt tốt"
        ],
        correctIndex: 3,
        explanation: "Dụng cụ đun nấu cần truyền nhiệt nhanh cho thức ăn nên ứng dụng dựa vào tính chất dẫn nhiệt tốt của nhôm."
      },
      {
        id: "p1-28",
        question: "Dựa vào khả năng và mức độ phản ứng của các kim loại với một số chất sẽ:",
        image: null,
        options: [
          "So sánh được tính chất hóa học giữa các kim loại.",
          "So sánh được mức độ hoạt động hóa học của các kim loại với nhau.",
          "Xác định được tính chất hóa học của một số kim loại.",
          "So sánh được tính kim loại giữa nguyên tử của các nguyên tố kim loại."
        ],
        correctIndex: 1,
        explanation: "Mức độ phản ứng của kim loại với nước, acid, dung dịch muối... là cơ sở để so sánh mức độ hoạt động hóa học của các kim loại và sắp xếp thành dãy hoạt động hóa học."
      },
      {
        id: "p1-29",
        question: "Phát biểu nào sau đây là không đúng về dãy hoạt động hóa học?",
        image: null,
        options: [
          "Dãy hoạt động hóa học cho biết mức độ hoạt động hóa học của kim loại (và H) với nhau.",
          "Dãy hoạt động hóa học được xây dựng từ kết quả của các quá trình thí nghiệm.",
          "Từ dãy hoạt động hóa học sẽ nhận ra bạc có mức độ hoạt động hóa học mạnh hơn đồng.",
          "Từ dãy hoạt động hóa học sẽ nhận ra vàng là kim loại có mức độ hoạt động hóa học rất yếu."
        ],
        correctIndex: 2,
        explanation: "Trong dãy hoạt động hóa học: K, Na, Ca, Mg, Al, Zn, Fe, Pb, (H), Cu, Ag, Au. Đồng (Cu) đứng trước nên hoạt động hóa học mạnh hơn bạc (Ag)."
      },
      {
        id: "p1-30",
        question: "Dựa vào dãy hoạt động hóa học, cho biết phản ứng nào sau đây là đúng:",
        image: null,
        options: [
          "Pb(NO<sub>2</sub>)<sub>2</sub> + Cu → Cu(NO<sub>3</sub>)<sub>2</sub> + Pb",
          "Zn + 2H<sub>2</sub>O (lỏng) → Zn(OH)<sub>2</sub> + H<sub>2</sub>",
          "2Ag + H<sub>2</sub>SO<sub>4</sub> (loãng) → Ag<sub>2</sub>SO<sub>4</sub> + H<sub>2</sub>",
          "Mg + Pb(NO<sub>3</sub>)<sub>2</sub> → Mg(NO<sub>3</sub>)<sub>2</sub> + Pb"
        ],
        correctIndex: 3,
        explanation: "Mg đứng trước Pb trong dãy hoạt động hóa học nên đẩy được Pb ra khỏi dung dịch muối. Các phản ứng A (Cu sau Pb), B (Zn không tác dụng H<sub>2</sub>O lỏng ở nhiệt độ thường), C (Ag sau H) đều không xảy ra."
      }
    ]
  },

  "khtn9-phan-2": {
    name: "KHTN 9 - Phần II: Đúng / Sai (6 câu - 24 ý)",
    durationMinutes: 20,
    data: [
      {
        id: "p2-1",
        type: "true-false",
        question: "<b>Câu 1:</b> Vật sáng AB đặt trước thấu kính hội tụ, vuông góc với trục chính và cách thấu kính 15 cm. Biết tiêu cự của thấu kính là 10 cm.",
        image: "khtn9_p2_c1.png",
        statements: [
          {
            label: "a",
            text: "Ảnh A'B' tạo bởi thấu kính là ảnh thật, cùng chiều với vật",
            correct: false,
            explanation: "Sai. Ảnh thật tạo bởi thấu kính hội tụ luôn ngược chiều với vật (như trên hình vẽ)."
          },
          {
            label: "b",
            text: "Ảnh A'B' cách thấu kính 30 cm, cao gấp đôi vật",
            correct: true,
            explanation: "Đúng. Với d = 15 cm, f = 10 cm: 1/d' = 1/f - 1/d = 1/10 - 1/15 = 1/30 ⇒ d' = 30 cm. Tỉ lệ chiều cao A'B'/AB = d'/d = 30/15 = 2 (trên lưới ô vuông: OA' = 6 ô, OA = 3 ô, A'B' = 2 ô, AB = 1 ô)."
          },
          {
            label: "c",
            text: "Để thu được ảnh ảo, ta di chuyển vật lại gần hoặc ra xa thấu kính sao cho vật nằm ngoài khoảng tiêu cự (d > f)",
            correct: false,
            explanation: "Sai. Để thu được ảnh ảo qua thấu kính hội tụ, vật phải đặt TRONG khoảng tiêu cự (d < f)."
          },
          {
            label: "d",
            text: "Di chuyển vật AB ra gần thấu kính sao cho d = 8 cm, ta thu được ảnh ảo, cùng chiều với vật",
            correct: true,
            explanation: "Đúng. Khi d = 8 cm < f = 10 cm, vật nằm trong khoảng tiêu cự nên cho ảnh ảo, cùng chiều và lớn hơn vật."
          }
        ]
      },
      {
        id: "p2-2",
        type: "true-false",
        question: "<b>Câu 2:</b> Vật sáng AB đặt trước thấu kính hội tụ, vuông góc với trục chính và cách thấu kính 10 cm. Biết tiêu cự của thấu kính là 15 cm.",
        image: "khtn9_p2_c2.png",
        statements: [
          {
            label: "a",
            text: "Thấu kính hội tụ có phần rìa mỏng hơn phần giữa",
            correct: true,
            explanation: "Đúng. Thấu kính hội tụ (lồi) luôn có phần rìa mỏng hơn phần giữa."
          },
          {
            label: "b",
            text: "Ảnh thu được là ảnh ảo, cùng chiều so với vật",
            correct: true,
            explanation: "Đúng. Vì d = 10 cm < f = 15 cm nên cho ảnh ảo, cùng chiều và lớn hơn vật."
          },
          {
            label: "c",
            text: "Ảnh A'B' cách thấu kính 30 cm, cao gấp 3 lần vật",
            correct: true,
            explanation: "Đúng. Vì ảnh ảo: 1/f = 1/d - 1/d' ⇒ 1/d' = 1/d - 1/f = 1/10 - 1/15 = 1/30 ⇒ d' = 30 cm. Độ cao ảnh: A'B'/AB = d'/d = 30/10 = 3 lần."
          },
          {
            label: "d",
            text: "Kính cận là một ứng dụng của thấu kính hội tụ có thể giúp người bị cận phóng to các ảnh ở xa để thấy rõ hơn",
            correct: false,
            explanation: "Sai. Kính cận là thấu kính PHÂN KÌ (không phải thấu kính hội tụ), giúp tạo ảnh ảo gần mắt hơn để người cận nhìn rõ vật ở xa."
          }
        ]
      },
      {
        id: "p2-3",
        type: "true-false",
        question: "<b>Câu 3:</b> Dynamo xe đạp là một máy phát điện xoay chiều thu nhỏ. Khi đạp xe, dynamo là bộ phận tạo ra dòng điện làm sáng bóng đèn.",
        image: "khtn9_p2_c3.png",
        statements: [
          {
            label: "a",
            text: "Bộ phận chính của Dynamo là trục quay và bóng đèn",
            correct: false,
            explanation: "Sai. Bộ phận chính tạo ra dòng điện của dynamo là cuộn dây dẫn và nam châm; bóng đèn chỉ là thiết bị tiêu thụ điện."
          },
          {
            label: "b",
            text: "Nguyên lý hoạt động của Dynamo dựa trên hiện tượng cảm ứng điện từ",
            correct: true,
            explanation: "Đúng. Khi nam châm quay, số đường sức từ xuyên qua tiết diện cuộn dây biến thiên làm xuất hiện dòng điện cảm ứng xoay chiều."
          },
          {
            label: "c",
            text: "Điều kiện để tạo ra dòng điện một chiều là số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín luân phiên tăng giảm",
            correct: false,
            explanation: "Sai. Số đường sức từ xuyên qua tiết diện cuộn dây dẫn kín luân phiên tăng giảm sẽ tạo ra dòng điện XOAY CHIỀU, không phải dòng điện một chiều."
          },
          {
            label: "d",
            text: "Nam châm được dùng trong Dynamo là nam châm điện",
            correct: false,
            explanation: "Sai. Nam châm được dùng trong dynamo xe đạp là nam châm vĩnh cửu."
          }
        ]
      },
      {
        id: "p2-4",
        type: "true-false",
        question: "<b>Câu 4:</b> Dòng điện xoay chiều có nhiều tác dụng trong cuộc sống. Ta có thể điều chỉnh cường độ dòng điện để ứng dụng dòng điện xoay chiều cho nhiều mục đích khác nhau.",
        image: null,
        statements: [
          {
            label: "a",
            text: "Đèn LED không dùng trực tiếp dòng điện xoay chiều mà phải gắn thêm bộ chỉnh lưu để chuyển dòng điện xoay chiều thành dòng điện một chiều",
            correct: true,
            explanation: "Đúng. Đèn LED là điốt phát quang chỉ cho dòng điện đi theo một chiều, nên khi dùng điện lưới xoay chiều phải có bộ chỉnh lưu sang dòng điện một chiều."
          },
          {
            label: "b",
            text: "Bếp từ, bếp hồng ngoại, cần cẩu điện, chuông điện, máy biến thế, … đều là ứng dụng tác dụng từ của dòng điện xoay chiều",
            correct: false,
            explanation: "Sai. Bếp hồng ngoại hoạt động chủ yếu dựa trên tác dụng nhiệt của dòng điện (làm nóng dây điện trở/đèn halogen phát bức xạ nhiệt), không phải tác dụng từ."
          },
          {
            label: "c",
            text: "Trong y học, người ta dùng máy khử rung tim được đặt ở gần vị trí của tim bệnh nhân. Khi nhịp tim rối loạn, máy sẽ kịp thời phát xung điện để khôi phục lại nhịp đập bình thường của tim. Đây là ứng dụng tác dụng từ của dòng điện xoay chiều",
            correct: false,
            explanation: "Sai. Máy khử rung tim kích thích cơ tim hoạt động trở lại bình thường là ứng dụng của TÁC DỤNG SINH LÍ của dòng điện."
          },
          {
            label: "d",
            text: "Dòng điện xoay chiều qua bếp hồng ngoại làm nóng lên chứng tỏ dòng điện xoay chiều có tác dụng nhiệt",
            correct: true,
            explanation: "Đúng. Dòng điện chạy qua vật dẫn làm vật nóng lên là biểu hiện của tác dụng nhiệt."
          }
        ]
      },
      {
        id: "p2-5",
        type: "true-false",
        question: "<b>Câu 5:</b> Năng lượng hóa thạch được tạo ra từ các nhiên liệu hóa thạch, bao gồm than mỏ, dầu mỏ, khí mỏ dầu và khí thiên nhiên… Trong các nhận định sau, đâu là nhận định đúng, đâu là nhận định sai?",
        image: null,
        statements: [
          {
            label: "a",
            text: "Năng lượng hóa thạch được dự trữ trong nhiên liệu hóa thạch",
            correct: true,
            explanation: "Đúng. Nhiên liệu hóa thạch (than mỏ, dầu mỏ, khí thiên nhiên...) dự trữ năng lượng dưới dạng hóa năng."
          },
          {
            label: "b",
            text: "Năng lượng hóa thạch là nguồn năng lượng vô tận, trữ lượng lớn",
            correct: false,
            explanation: "Sai. Năng lượng hóa thạch là nguồn năng lượng KHÔNG TÁI TẠO, trữ lượng có hạn và có nguy cơ cạn kiệt."
          },
          {
            label: "c",
            text: "Việc khai thác và sử dụng năng lượng hóa thạch không gây tác động xấu đến môi trường",
            correct: false,
            explanation: "Sai. Khai thác và đốt nhiên liệu hóa thạch gây ô nhiễm môi trường, phá hủy cảnh quan và phát thải khí nhà kính."
          },
          {
            label: "d",
            text: "Việc đốt cháy nhiên liệu hóa thạch sẽ tạo ra chất thải rắn, phát thải khí CO, CO<sub>2</sub>, SO<sub>2</sub>, NO, NO<sub>2</sub>,… gây ảnh hưởng đến sức khỏe con người, ô nhiễm môi trường, gây hiệu ứng nhà kính trên Trái Đất.",
            correct: true,
            explanation: "Đúng. Đốt nhiên liệu hóa thạch tạo xỉ than/tro và nhiều khí độc, khí nhà kính gây biến đổi khí hậu."
          }
        ]
      },
      {
        id: "p2-6",
        type: "true-false",
        question: "<b>Câu 6:</b> Ngày nay, các dạng năng lượng tái tạo (năng lượng Mặt Trời, năng lượng từ gió, năng lượng từ sóng biển, năng lượng từ dòng sông) đang dần được sử dụng rộng rãi trong các lĩnh vực của đời sống.",
        image: null,
        statements: [
          {
            label: "a",
            text: "Năng lượng từ dòng sông gây ảnh hưởng đến môi trường nhiều hơn so với năng lượng hóa thạch.",
            correct: false,
            explanation: "Sai. Năng lượng hóa thạch phát thải lượng lớn khí nhà kính và chất ô nhiễm, tác động xấu tới khí hậu và môi trường nhiều hơn năng lượng từ dòng sông."
          },
          {
            label: "b",
            text: "Để khai thác năng lượng tái tạo đều cần có công nghệ hiện đại, chi phí đầu tư ban đầu lớn.",
            correct: true,
            explanation: "Đúng. Việc xây dựng hệ thống pin mặt trời, tua-bin gió, nhà máy thủy triều/sóng biển... đòi hỏi công nghệ cao và vốn đầu tư ban đầu lớn."
          },
          {
            label: "c",
            text: "Năng lượng tái tạo là năng lượng được tạo ra từ các nguồn thiên nhiên và có thể bổ sung trong một thời gian ngắn.",
            correct: true,
            explanation: "Đúng. Đây là định nghĩa chuẩn về năng lượng tái tạo (Mặt Trời, gió, nước, sinh khối...)."
          },
          {
            label: "d",
            text: "Than đá và năng lượng từ dầu mỏ là năng lượng tái tạo, được hình thành từ các quá trình địa chất kéo dài hàng trăm triệu năm.",
            correct: false,
            explanation: "Sai. Than đá và dầu mỏ hình thành qua hàng trăm triệu năm nên không thể bổ sung trong thời gian ngắn — chúng là năng lượng KHÔNG TÁI TẠO."
          }
        ]
      }
    ]
  },

  "khtn9-phan-3": {
    name: "KHTN 9 - Phần III: Tự luận & Hướng dẫn giải (11 bài)",
    durationMinutes: 45,
    data: [
      {
        id: "p3-1",
        type: "essay",
        question: `<b>Bài 1:</b> Điện trở R<sub>1</sub> = 20 Ω và điện trở R<sub>2</sub> được mắc nối tiếp nhau vào giữa hai điểm A, B có hiệu điện thế không đổi bằng 48 V. Cường độ dòng điện chạy qua đoạn mạch đo được là 1,5 A.<br>
        a. Tính điện trở tương đương của đoạn mạch.<br>
        b. Tìm cường độ dòng điện qua mỗi điện trở.<br>
        c. Tính điện năng mà đoạn mạch tiêu thụ trong 10 phút.<br>
        d. Tính hiệu điện thế ở hai đầu điện trở R<sub>2</sub>.<br>
        e. Tính giá trị điện trở R<sub>2</sub>.<br>
        f. Mắc thêm R<sub>3</sub> = 18 Ω nối tiếp với mạch trên. Tính cường độ dòng điện trong mạch lúc này.<br>
        g. Khi đó hiệu điện thế ở hai đầu R<sub>3</sub> là bao nhiêu?`,
        image: null,
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p><b>a. Điện trở tương đương của đoạn mạch:</b><br>
            R<sub>tđ</sub> = U / I = 48 / 1,5 = <b>32 Ω</b></p>
            <p><b>b. Cường độ dòng điện qua mỗi điện trở:</b><br>
            Vì R<sub>1</sub> mắc nối tiếp với R<sub>2</sub> nên: I<sub>1</sub> = I<sub>2</sub> = I = <b>1,5 A</b></p>
            <p><b>c. Điện năng tiêu thụ trong 10 phút:</b><br>
            Đổi t = 10 phút = 10 × 60 = 600 s.<br>
            W = U · I · t = 48 × 1,5 × 600 = <b>43 200 J</b> (hay <b>43,2 kJ</b>)</p>
            <p><b>d. Hiệu điện thế ở hai đầu R<sub>2</sub>:</b><br>
            U<sub>1</sub> = I<sub>1</sub> · R<sub>1</sub> = 1,5 × 20 = 30 V<br>
            Vì mạch nối tiếp: U<sub>2</sub> = U − U<sub>1</sub> = 48 − 30 = <b>18 V</b></p>
            <p><b>e. Giá trị điện trở R<sub>2</sub>:</b><br>
            R<sub>2</sub> = R<sub>tđ</sub> − R<sub>1</sub> = 32 − 20 = <b>12 Ω</b> (hoặc R<sub>2</sub> = U<sub>2</sub> / I<sub>2</sub> = 18 / 1,5 = 12 Ω)</p>
            <p><b>f. Mắc thêm R<sub>3</sub> = 18 Ω nối tiếp:</b><br>
            R'<sub>tđ</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub> = 20 + 12 + 18 = 50 Ω<br>
            Cường độ dòng điện lúc này: I' = U / R'<sub>tđ</sub> = 48 / 50 = <b>0,96 A</b></p>
            <p><b>g. Hiệu điện thế hai đầu R<sub>3</sub>:</b><br>
            U<sub>3</sub> = I' · R<sub>3</sub> = 0,96 × 18 = <b>17,28 V</b></p>
          </div>
        `
      },
      {
        id: "p3-2",
        type: "essay",
        question: `<b>Bài 2:</b> Cho mạch điện như hình vẽ. Trong đó R<sub>1</sub> = 5 Ω, R<sub>2</sub> = 10 Ω, ampe kế A<sub>1</sub> chỉ 0,6 A, mắc vào mạch có hiệu điện thế U không đổi.<br>
        a) Tính hiệu điện thế giữa hai đầu điện trở R<sub>1</sub>.<br>
        b) Tìm hiệu điện thế giữa hai đầu A, B của đoạn mạch.<br>
        c) Tính cường độ dòng điện ở mạch chính.<br>
        d) Tìm công suất tiêu thụ của mạch.<br>
        e) Mắc thêm R<sub>3</sub> = 5 Ω song song với đoạn mạch trên thì điện trở tương đương trong mạch bây giờ là bao nhiêu?<br>
        f) Cường độ dòng điện trong mạch chính lúc này là bao nhiêu?<br>
        g) Nếu 1 trong 3 điện trở bị hỏng, các điện trở còn lại còn hoạt động không? Vì sao?`,
        image: "khtn9_p3_b2.png",
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p><b>a) Hiệu điện thế giữa hai đầu R<sub>1</sub>:</b><br>
            Ampe kế A<sub>1</sub> đo dòng điện qua R<sub>1</sub> ⇒ I<sub>1</sub> = 0,6 A.<br>
            U<sub>1</sub> = I<sub>1</sub> · R<sub>1</sub> = 0,6 × 5 = <b>3 V</b></p>
            <p><b>b) Hiệu điện thế giữa hai đầu A, B:</b><br>
            Vì R<sub>1</sub> // R<sub>2</sub> nên: U<sub>AB</sub> = U<sub>1</sub> = U<sub>2</sub> = <b>3 V</b></p>
            <p><b>c) Cường độ dòng điện ở mạch chính:</b><br>
            I<sub>2</sub> = U<sub>2</sub> / R<sub>2</sub> = 3 / 10 = 0,3 A<br>
            Cường độ dòng điện mạch chính: I = I<sub>1</sub> + I<sub>2</sub> = 0,6 + 0,3 = <b>0,9 A</b></p>
            <p><b>d) Công suất tiêu thụ của mạch:</b><br>
            𝒫 = U<sub>AB</sub> · I = 3 × 0,9 = <b>2,7 W</b></p>
            <p><b>e) Mắc thêm R<sub>3</sub> = 5 Ω song song với mạch trên:</b><br>
            1/R<sub>tđ</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub> = 1/5 + 1/10 + 1/5 = 5/10 = 1/2 ⇒ R<sub>tđ</sub> = <b>2 Ω</b></p>
            <p><b>f) Cường độ dòng điện mạch chính lúc này:</b><br>
            I' = U<sub>AB</sub> / R<sub>tđ</sub> = 3 / 2 = <b>1,5 A</b></p>
            <p><b>g) Khi 1 trong 3 điện trở bị hỏng:</b><br>
            Các điện trở còn lại <b>vẫn hoạt động bình thường</b>. Vì 3 điện trở được mắc song song nhau nên mạch qua từng nhánh độc lập và vẫn nhận trực tiếp hiệu điện thế U<sub>AB</sub> = 3 V của nguồn.</p>
          </div>
        `
      },
      {
        id: "p3-3",
        type: "essay",
        question: `<b>Bài 3:</b> Hoàn thành các phương trình phản ứng sau:<br>
        1) Na + O<sub>2</sub> (t°) →<br>
        2) Cu + O<sub>2</sub> (t°) →<br>
        3) Al + O<sub>2</sub> →<br>
        4) Mg + HCl →<br>
        5) Al + HCl →<br>
        6) Al + H<sub>2</sub>SO<sub>4</sub> →<br>
        7) K + Cl<sub>2</sub> (t°) →<br>
        8) Na + S (t°) →<br>
        9) K + H<sub>2</sub>O →<br>
        10) Ca + H<sub>2</sub>O →<br>
        11) Cu + AgNO<sub>3</sub> →<br>
        12) Al + CuCl<sub>2</sub> →`,
        image: null,
        solution: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm md:text-base font-mono">
            <div>1) 4Na + O<sub>2</sub> <span class="text-blue-600">→(t°)</span> 2Na<sub>2</sub>O</div>
            <div>2) 2Cu + O<sub>2</sub> <span class="text-blue-600">→(t°)</span> 2CuO</div>
            <div>3) 4Al + 3O<sub>2</sub> <span class="text-blue-600">→</span> 2Al<sub>2</sub>O<sub>3</sub></div>
            <div>4) Mg + 2HCl → MgCl<sub>2</sub> + H<sub>2</sub>↑</div>
            <div>5) 2Al + 6HCl → 2AlCl<sub>3</sub> + 3H<sub>2</sub>↑</div>
            <div>6) 2Al + 3H<sub>2</sub>SO<sub>4</sub> (loãng) → Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 3H<sub>2</sub>↑</div>
            <div>7) 2K + Cl<sub>2</sub> <span class="text-blue-600">→(t°)</span> 2KCl</div>
            <div>8) 2Na + S <span class="text-blue-600">→(t°)</span> Na<sub>2</sub>S</div>
            <div>9) 2K + 2H<sub>2</sub>O → 2KOH + H<sub>2</sub>↑</div>
            <div>10) Ca + 2H<sub>2</sub>O → Ca(OH)<sub>2</sub> + H<sub>2</sub>↑</div>
            <div>11) Cu + 2AgNO<sub>3</sub> → Cu(NO<sub>3</sub>)<sub>2</sub> + 2Ag↓</div>
            <div>12) 2Al + 3CuCl<sub>2</sub> → 2AlCl<sub>3</sub> + 3Cu↓</div>
          </div>
        `
      },
      {
        id: "p3-4",
        type: "essay",
        question: `<b>Bài 4:</b> Cho 9,6 gam magnesium tác dụng với 200 gam dung dịch hydrochloric acid thu được muối magnesium chloride và khí hydrogen.<br>
        a. Viết phương trình xảy ra phản ứng hoá học.<br>
        b. Tính thể tích khí hydrogen thu được ở đkc.<br>
        c. Tính khối lượng muối tạo thành.<br>
        d. Tính nồng độ phần trăm dung dịch hydrochloric acid đã phản ứng.<br>
        <i>Cho biết: Mg = 24; H = 1; Cl = 35,5</i>`,
        image: null,
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p>Số mol Mg: n<sub>Mg</sub> = 9,6 / 24 = <b>0,4 mol</b></p>
            <p><b>a. Phương trình hóa học:</b><br>
            Mg + 2HCl → MgCl<sub>2</sub> + H<sub>2</sub>↑</p>
            <p><b>b. Thể tích khí H<sub>2</sub> ở đkc (25 °C, 1 bar):</b><br>
            Theo PTHH: n<sub>H<sub>2</sub></sub> = n<sub>Mg</sub> = 0,4 mol<br>
            V<sub>H<sub>2</sub></sub> = 0,4 × 24,79 = <b>9,916 lít</b></p>
            <p><b>c. Khối lượng muối MgCl<sub>2</sub> tạo thành:</b><br>
            Theo PTHH: n<sub>MgCl<sub>2</sub></sub> = n<sub>Mg</sub> = 0,4 mol<br>
            M<sub>MgCl<sub>2</sub></sub> = 24 + 2 × 35,5 = 95 g/mol<br>
            m<sub>MgCl<sub>2</sub></sub> = 0,4 × 95 = <b>38 gam</b></p>
            <p><b>d. Nồng độ phần trăm dung dịch HCl đã phản ứng:</b><br>
            Theo PTHH: n<sub>HCl</sub> = 2 · n<sub>Mg</sub> = 2 × 0,4 = 0,8 mol<br>
            m<sub>HCl</sub> = 0,8 × (1 + 35,5) = 0,8 × 36,5 = 29,2 gam<br>
            C%<sub>HCl</sub> = (29,2 / 200) × 100% = <b>14,6%</b></p>
          </div>
        `
      },
      {
        id: "p3-5",
        type: "essay",
        question: `<b>Bài 5:</b> Cho 13 gam Zinc tác dụng dung dịch hydrochloric acid nồng độ 20% thu được muối Zinc chloride và khí hydrogen.<br>
        a. Viết phương trình xảy ra phản ứng hoá học.<br>
        b. Tính thể tích khí hydrogen thu được ở đkc.<br>
        c. Tính khối lượng dung dịch hydrochloric acid đã phản ứng.<br>
        <i>Cho biết: Zn = 65; H = 1; Cl = 35,5</i>`,
        image: null,
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p>Số mol Zn: n<sub>Zn</sub> = 13 / 65 = <b>0,2 mol</b></p>
            <p><b>a. Phương trình hóa học:</b><br>
            Zn + 2HCl → ZnCl<sub>2</sub> + H<sub>2</sub>↑</p>
            <p><b>b. Thể tích khí H<sub>2</sub> ở đkc (25 °C, 1 bar):</b><br>
            Theo PTHH: n<sub>H<sub>2</sub></sub> = n<sub>Zn</sub> = 0,2 mol<br>
            V<sub>H<sub>2</sub></sub> = 0,2 × 24,79 = <b>4,958 lít</b></p>
            <p><b>c. Khối lượng dung dịch HCl 20% đã phản ứng:</b><br>
            Theo PTHH: n<sub>HCl</sub> = 2 · n<sub>Zn</sub> = 2 × 0,2 = 0,4 mol<br>
            m<sub>HCl</sub> = 0,4 × 36,5 = 14,6 gam<br>
            m<sub>dd HCl</sub> = (14,6 × 100) / 20 = <b>73 gam</b></p>
          </div>
        `
      },
      {
        id: "p3-6",
        type: "essay",
        question: `<b>Bài 6:</b> Đốt cháy hoàn toàn 4,6 gam sodium trong bình chứa khí chlorine dư thu được sodium chloride (đề gốc: sodium chlorine).<br>
        a. Viết phương trình xảy ra phản ứng hoá học.<br>
        b. Tính thể tích khí chlorine đã phản ứng ở đkc.<br>
        c. Nếu lượng sodium chloride thu được là 9,36 gam thì hiệu suất của phản ứng là bao nhiêu?<br>
        <i>Cho biết: Na = 23; Cl = 35,5</i>`,
        image: null,
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p>Số mol Na: n<sub>Na</sub> = 4,6 / 23 = <b>0,2 mol</b></p>
            <p><b>a. Phương trình hóa học:</b><br>
            2Na + Cl<sub>2</sub> →(t°) 2NaCl</p>
            <p><b>b. Thể tích khí Cl<sub>2</sub> đã phản ứng ở đkc (25 °C, 1 bar):</b><br>
            Theo PTHH: n<sub>Cl<sub>2</sub></sub> = (1/2) · n<sub>Na</sub> = 0,1 mol<br>
            V<sub>Cl<sub>2</sub></sub> = 0,1 × 24,79 = <b>2,479 lít</b></p>
            <p><b>c. Hiệu suất phản ứng:</b><br>
            Theo lí thuyết: n<sub>NaCl (LT)</sub> = n<sub>Na</sub> = 0,2 mol<br>
            m<sub>NaCl (LT)</sub> = 0,2 × (23 + 35,5) = 0,2 × 58,5 = 11,7 gam<br>
            Hiệu suất: H = (m<sub>TT</sub> / m<sub>LT</sub>) × 100% = (9,36 / 11,7) × 100% = <b>80%</b></p>
          </div>
        `
      },
      {
        id: "p3-7",
        type: "essay",
        question: `<b>Bài 7:</b> Đốt cháy 10,8 gam bột aluminium trong bình đựng khí oxygen thu được aluminium oxide.<br>
        a. Viết phương trình xảy ra phản ứng hoá học.<br>
        b. Tính thể tích khí oxygen đã phản ứng ở đkc.<br>
        c. Nếu lượng aluminium oxide thu được là 17,34 gam thì hiệu suất của phản ứng là bao nhiêu?<br>
        <i>Cho biết: Al = 27; O = 16</i>`,
        image: null,
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p>Số mol Al: n<sub>Al</sub> = 10,8 / 27 = <b>0,4 mol</b></p>
            <p><b>a. Phương trình hóa học:</b><br>
            4Al + 3O<sub>2</sub> →(t°) 2Al<sub>2</sub>O<sub>3</sub></p>
            <p><b>b. Thể tích khí O<sub>2</sub> đã phản ứng ở đkc (25 °C, 1 bar):</b><br>
            Theo PTHH: n<sub>O<sub>2</sub></sub> = (3/4) · n<sub>Al</sub> = (3/4) × 0,4 = 0,3 mol<br>
            V<sub>O<sub>2</sub></sub> = 0,3 × 24,79 = <b>7,437 lít</b></p>
            <p><b>c. Hiệu suất phản ứng:</b><br>
            Theo lí thuyết: n<sub>Al<sub>2</sub>O<sub>3</sub> (LT)</sub> = (1/2) · n<sub>Al</sub> = 0,2 mol<br>
            M<sub>Al<sub>2</sub>O<sub>3</sub></sub> = 27 × 2 + 16 × 3 = 102 g/mol<br>
            m<sub>Al<sub>2</sub>O<sub>3</sub> (LT)</sub> = 0,2 × 102 = 20,4 gam<br>
            Hiệu suất: H = (17,34 / 20,4) × 100% = <b>85%</b></p>
          </div>
        `
      },
      {
        id: "p3-8",
        type: "essay",
        question: `<b>Bài 8:</b> Vòng tuần hoàn nước diễn ra dưới tác động của năng lượng Mặt Trời: nước bốc hơi, ngưng tụ thành mây và tạo mưa; thực vật cũng thoát hơi nước vào khí quyển. Nước từ mặt đất và nước ngầm chảy ra đại dương, khép kín vòng tuần hoàn. Khi ánh sáng mặt trời chiếu xuống mặt đất và biển, làm nóng nước và khí quyển tạo ra sự chênh lệch nhiệt độ giữa các vùng trên Trái Đất, gây ra sự chuyển động của không khí và các dòng hải lưu (dòng biển), tạo ra gió và các hiện tượng thời tiết. Trong quá trình này, năng lượng Mặt Trời được chuyển hóa thành các dạng năng lượng khác như năng lượng gió, năng lượng dòng chảy, năng lượng sóng biển và năng lượng dòng biển. Các dạng năng lượng này góp phần tạo nên sự vận động của không khí, đại dương và các hiện tượng thời tiết trên Trái Đất.<br>
        a. Năng lượng Mặt Trời có vai trò gì trong vòng tuần hoàn của nước?<br>
        b. Nước ở sông, hồ và biển chuyển thành hơi nước nhờ quá trình nào?<br>
        c. Năng lượng Mặt Trời góp phần tạo ra những dạng năng lượng nào trong vòng tuần hoàn của nước?<br>
        d. Gió và các hiện tượng thời tiết được hình thành như thế nào dưới tác động của năng lượng Mặt Trời?`,
        image: null,
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p><b>a.</b> Năng lượng Mặt Trời cung cấp năng lượng làm vòng tuần hoàn nước diễn ra (làm nước bốc hơi, ngưng tụ thành mây và tạo mưa) và làm nóng nước, khí quyển để tạo sự vận động của không khí, đại dương và các hiện tượng thời tiết.</p>
            <p><b>b.</b> Nước ở sông, hồ và biển chuyển thành hơi nước nhờ quá trình <b>bốc hơi (bay hơi)</b> dưới tác động của năng lượng Mặt Trời.</p>
            <p><b>c.</b> Năng lượng Mặt Trời chuyển hóa tạo ra: <b>năng lượng gió, năng lượng dòng chảy, năng lượng sóng biển và năng lượng dòng biển</b>.</p>
            <p><b>d.</b> Ánh sáng Mặt Trời chiếu xuống mặt đất và biển làm nóng nước và khí quyển, tạo ra sự chênh lệch nhiệt độ giữa các vùng trên Trái Đất, gây ra sự chuyển động của không khí và các dòng hải lưu (dòng biển), từ đó tạo ra gió và các hiện tượng thời tiết.</p>
          </div>
        `
      },
      {
        id: "p3-9",
        type: "essay",
        question: `<b>Bài 9:</b> Năng lượng hóa thạch được tạo thành từ xác sinh vật bị phân hủy qua hàng triệu năm, bao gồm than đá, dầu mỏ và khí thiên nhiên. Nguồn năng lượng này có nguồn gốc gián tiếp từ Mặt Trời. Nguồn năng lượng này dễ khai thác, vận chuyển, tích trữ; công nghệ sử dụng phổ biến và chi phí tương đối thấp. Đây là nguồn năng lượng không tái tạo, có nguy cơ cạn kiệt do khai thác và tiêu thụ nhanh. Quá trình khai thác và sử dụng gây ô nhiễm môi trường, phát thải khí nhà kính, góp phần làm biến đổi khí hậu, tan băng, nước biển dâng và gia tăng thiên tai, ảnh hưởng đến hệ sinh thái và sức khỏe con người.<br>
        a. Năng lượng hóa thạch được hình thành từ đâu?<br>
        b. Kể tên ba loại nhiên liệu hóa thạch phổ biến.<br>
        c. Nêu ba ưu điểm của năng lượng hóa thạch.<br>
        d. Vì sao sử dụng năng lượng hóa thạch gây ảnh hưởng xấu đến môi trường và khí hậu?`,
        image: null,
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p><b>a.</b> Năng lượng hóa thạch được tạo thành từ xác sinh vật bị phân hủy qua hàng triệu năm (có nguồn gốc gián tiếp từ Mặt Trời).</p>
            <p><b>b.</b> Ba loại nhiên liệu hóa thạch phổ biến: <b>than đá, dầu mỏ và khí thiên nhiên</b>.</p>
            <p><b>c.</b> Ba ưu điểm: dễ khai thác, vận chuyển, tích trữ; công nghệ sử dụng phổ biến; chi phí tương đối thấp.</p>
            <p><b>d.</b> Vì quá trình khai thác và sử dụng gây ô nhiễm môi trường, phát thải khí nhà kính, góp phần làm biến đổi khí hậu, tan băng, nước biển dâng và gia tăng thiên tai, ảnh hưởng đến hệ sinh thái và sức khỏe con người.</p>
          </div>
        `
      },
      {
        id: "p3-10",
        type: "essay",
        question: `<b>Bài 10:</b> Năng lượng mặt trời là nguồn năng lượng tái tạo, khó cạn kiệt, không gây tiếng ồn, không phát thải chất ô nhiễm và khí nhà kính khi sử dụng. Năng lượng mặt trời được dùng để chiếu sáng, sấy khô, làm muối, làm nóng nước và sản xuất điện. Chi phí sản xuất pin mặt trời còn cao, hiệu suất chuyển hóa năng lượng thấp. Pin hết hạn sử dụng tạo ra rác thải khó phân hủy. Việc lắp đặt quá nhiều pin và nhà máy điện mặt trời có thể gây ô nhiễm ánh sáng, chiếm diện tích đất, ảnh hưởng đến hệ sinh thái và môi trường sống của sinh vật.<br>
        a. Nêu các ưu điểm của năng lượng Mặt Trời.<br>
        b. Kể tên các ứng dụng của năng lượng mặt trời trong đời sống.<br>
        c. Vì sao pin mặt trời hết hạn sử dụng có thể gây ô nhiễm môi trường?<br>
        d. Việc lắp đặt quá nhiều pin mặt trời và nhà máy điện mặt trời có thể gây ra những tác động tiêu cực nào đến môi trường?`,
        image: null,
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p><b>a.</b> Các ưu điểm: là nguồn năng lượng tái tạo, khó cạn kiệt, không gây tiếng ồn, không phát thải chất ô nhiễm và khí nhà kính khi sử dụng.</p>
            <p><b>b.</b> Các ứng dụng: chiếu sáng, sấy khô, làm muối, làm nóng nước và sản xuất điện.</p>
            <p><b>c.</b> Vì pin mặt trời hết hạn sử dụng tạo ra rác thải khó phân hủy.</p>
            <p><b>d.</b> Có thể gây ô nhiễm ánh sáng, chiếm diện tích đất, ảnh hưởng đến hệ sinh thái và môi trường sống của sinh vật.</p>
          </div>
        `
      },
      {
        id: "p3-11",
        type: "essay",
        question: `<b>Bài 11:</b> Năng lượng từ gió là nguồn năng lượng tái tạo, có sẵn trong thiên nhiên, không phát thải chất gây ô nhiễm không khí hay các khí gây hiệu ứng nhà kính và công nghệ khai thác năng lượng từ gió phát triển mạnh. Vì vậy, việc khai thác năng lượng từ gió được xem là một trong những giải pháp quan trọng nhất nhằm giảm biến đổi khí hậu toàn cầu. Gió ngoài khơi thường mạnh và ổn định hơn gió trên đất liền, có tiềm năng khai thác lớn. Năng lượng từ gió có hiệu suất chuyển đổi năng lượng thấp, chi phí đầu tư ban đầu cao. Nhà máy điện gió gây tiếng ồn, có thể làm nhiễu tín hiệu phát thanh và ảnh hưởng đến vùng hoạt động của các loài chim (đặc biệt là chim di cư) và dơi.<br>
        a. Năng lượng từ gió có những ưu điểm gì?<br>
        b. Vì sao năng lượng gió ngoài khơi có tiềm năng khai thác lớn?<br>
        c. Nêu hai nhược điểm của việc khai thác năng lượng từ gió.<br>
        d. Nhà máy điện gió có thể gây ảnh hưởng như thế nào đến môi trường và sinh vật?`,
        image: null,
        solution: `
          <div class="space-y-2 text-sm md:text-base">
            <p><b>a.</b> Là nguồn năng lượng tái tạo, có sẵn trong thiên nhiên, không phát thải chất gây ô nhiễm không khí hay các khí gây hiệu ứng nhà kính và công nghệ khai thác phát triển mạnh.</p>
            <p><b>b.</b> Vì gió ngoài khơi thường mạnh và ổn định hơn gió trên đất liền.</p>
            <p><b>c.</b> Hai nhược điểm: hiệu suất chuyển đổi năng lượng thấp; chi phí đầu tư ban đầu cao.</p>
            <p><b>d.</b> Nhà máy điện gió gây tiếng ồn, có thể làm nhiễu tín hiệu phát thanh và ảnh hưởng đến vùng hoạt động của các loài chim (đặc biệt là chim di cư) và dơi.</p>
          </div>
        `
      }
    ]
  }
};

// Tự động tạo thêm đề thi thử tổng hợp (Phần I + Phần II: 36 câu) để luyện tập trọn vẹn phần trắc nghiệm
allSubjects["khtn9-tong-hop"] = {
  name: "KHTN 9 - Thi thử Tổng hợp (Phần I + II: 36 câu)",
  durationMinutes: 45,
  data: [
    ...allSubjects["khtn9-phan-1"].data,
    ...allSubjects["khtn9-phan-2"].data
  ]
};
