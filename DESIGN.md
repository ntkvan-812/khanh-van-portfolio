# DESIGN.md — Portfolio Nguyễn Thị Khánh Vân

Tài liệu hướng dẫn thiết kế và biên tập cho mọi lần làm việc với portfolio này.
Đọc toàn bộ trước khi đề xuất, dựng thử hoặc sửa bất kỳ trang nào.

Thứ tự ưu tiên khi có mâu thuẫn:
1. Lời chủ portfolio trong lần làm việc hiện tại.
2. Tài liệu này và `CLAUDE.md`.
3. Gợi ý của các skill thiết kế (Taste Skill, Frontend Design).

Không tự tạo một nhận diện mới chỉ vì skill đề xuất. Skill được dùng để kiểm tra bố cục,
thứ bậc, khả năng đọc và bắt các dấu hiệu “template”, không dùng để thay bản sắc.

---

## 0. Nguồn đã đối chiếu và mức độ chắc chắn

| Nguồn | Trạng thái |
|---|---|
| Portfolio Canva gốc: kvannnn.my.canva.site/portfolio-2026 (25 màn hình desktop, chữ trên trang, 106 ảnh, 4 video) | Đã xem và đo trực tiếp |
| Mẫu tham khảo 1: Solar Pop Studio (ảnh chụp tĩnh 1 trang) | Đã xem |
| Mẫu tham khảo 2: MILU (ảnh chụp tĩnh 1 trang) | Đã xem |
| Mẫu tham khảo 3: Influencer Media Kit trên Canva (ảnh chụp tĩnh 6 trang) | Đã xem |
| Taste Skill (`design-taste-frontend`, v2.1.5) | Đã đọc SKILL.md |
| Frontend Design skill | Đã đọc SKILL.md |
| Các bản thử trước: trang chủ `index.html`, `preview/`, mockup v3, wireframe v1–v2 | Đã xem; bị chủ portfolio đánh giá là chưa đạt (mục 2) |

**Chưa xác minh được:**
- **Tên font gốc trên Canva.** Tên font bị mã hóa, chỉ thấy được hình dáng chữ. Font đang dùng là font thay thế gần nhất có tiếng Việt.
- **Màu nền trời gốc.** Nền gốc là ảnh mây, không phải màu phẳng. `#BFE2F7` là màu xấp xỉ.
- **Ba mẫu tham khảo** chỉ là ảnh tĩnh. Không biết cách chúng cuộn hay chuyển động.

---

## 1. Bản sắc thị giác cần giữ (từ portfolio gốc)

Những đặc điểm dưới đây làm nên cá tính của portfolio gốc. Mọi phiên bản mới phải nhận ra được chúng.

1. **Tên chương khổng lồ.** “PORTFOLIO”, “Rino Edu”, “Brand Communication”, “Brand Experience”,
   “Lucky Constellation”, “Foxskill”, “Multimedia Projects” chiếm gần nửa màn hình, có chỗ tràn mép.
   Đây là nhịp mạnh nhất của bản gốc.
2. **Chữ hoa script ghép vào serif cao hẹp.** Chữ P, F, R, L viết script màu hồng, viền cobalt,
   bóng lệch nhẹ, nối liền với phần chữ còn lại của từ.
3. **Serif cao hẹp xen chữ đứng và chữ nghiêng** cho tiêu đề và số liệu đi kèm đơn vị,
   ví dụ “12,7 / triệu *lượt xem*”, “Rino Edu 2025 *Recap*”.
4. **Số liệu dùng sans hình học đậm**, tương phản với serif mảnh.
5. **Tấm giấy kem bo góc nằm trên nền trời xanh.** Phần chữ để đọc luôn nằm trên giấy.
6. **Nhãn mảng việc là khối cobalt đặc chữ trắng** (Brand Refresh, Social, Event, Rino Certificate).
7. **Ảnh người tách nền phá khung**, đè lên chữ. Polaroid nghiêng cho ảnh đời thường.
8. **Sao bốn cánh đỏ** làm mốc trên dòng thời gian kinh nghiệm. Sao vàng hoặc đỏ đơn lẻ ở vài vị trí.
9. **Sản phẩm thật xếp thành hàng có ý nghĩa:**
   - 4 điện thoại TikTok.
   - Hàng ảnh học sinh có mũi tên quy trình (Rino Certificate).
   - Dải khung hình video Recap.
   - Linh vật Rino chồm ra khỏi laptop.

---

## 2. Những gì đã bị đánh giá là an toàn, đại trà — tránh lặp lại

### Từ các bản thử trước
- **Một vỏ cho mọi phần.** Khối bo góc cùng bán kính, cùng lề trong, cùng kiểu đầu khối:
  tiêu đề serif bên trái, nhãn viên thuốc bên dưới, đoạn xám bên phải. Cuộn trang có cảm giác như lật slide.
- **Ba lớp khung lồng nhau.** Ảnh trong thẻ trắng, thẻ trong khối, khối trên trang. Ảnh sản phẩm bị co còn khoảng 300px.
- **Chênh lệch cỡ chữ quá ít.** Ví dụ 112 / 88 / 52px. Không có điểm nhấn.
  Tên chương bị thu nhỏ và căn giữa, đánh mất đặc điểm số 1 ở mục 1.
- **Số liệu thành dashboard.** Hơn 20 ô số cùng kiểu, một số lặp hai lần,
  số xuất hiện trước khi người xem biết nó thuộc dự án nào.
- **Ảnh lặp lại.** Thẻ tóm tắt dùng đúng ảnh sẽ xuất hiện ngay bên dưới.
- **“Ảnh một bên, chữ một bên” cho mọi dự án**, chỉ đảo trái/phải.
- **Nhãn chứa khẩu hiệu.** Ví dụ “Khi mọi thứ đúng màu nhưng chưa nói cùng một ý”.
- **Thẻ kỹ năng có icon tròn, thẻ màu xoay nghiêng chỉ để trang trí**, dải chữ chạy, huy hiệu tròn vàng ở Cover.
- **Các bản tối giản, editorial chung chung:** nền kem, serif thanh mảnh, đường kẻ mảnh, nhiều khoảng trắng. Bị đánh giá là nhạt.

### Dấu hiệu “template” cần tránh (theo Frontend Design và Taste Skill, đã đối chiếu với các bản thử)
- Nhãn in hoa giãn chữ đặt trên mọi tiêu đề (ví dụ `01 · HỆ THỐNG`).
- Chuỗi meta nối bằng dấu chấm giữa ở khắp nơi (`A · B · C`). Chỉ dùng khi thật sự là danh sách ngắn.
- Mũi tên `→` gắn sau mọi link và nút.
- Đánh số 01 / 02 / 03 khi nội dung không phải một trình tự thật.
  Quy trình Rino Certificate là trình tự thật nên được đánh số.
- Một hàng thẻ giống hệt nhau, cùng bóng đổ xám nhạt.
- Một từ trong tiêu đề được tô màu hoặc in nghiêng riêng chỉ để tạo điểm nhấn.

---

## 3. Hệ màu, typography, hình khối, trang trí

### 3.1 Màu

Màu phải mang nghĩa, không xen kẽ đều theo từng section.

| Vai trò | Mã | Nguồn |
|---|---|---|
| Nền trời: nền trang, trang chương | `#BFE2F7` | Xấp xỉ từ ảnh mây gốc (cần xác minh) |
| Giấy: phần đọc | `#FFF8EA` | Xấp xỉ màu khối kem gốc |
| Cobalt: chữ tiêu đề, nhãn đặc | `#2448D8` (gốc đo được `#224CD1`, có chỗ `#0533D3`) | Đo trên Canva |
| Hồng: lõi chữ script, thế giới Lucky | `#FFD3E6` (chữ hồng gốc đo được `#F063A0`) | Đo trên Canva |
| Vàng: chỉ để đánh dấu | `#FFD54A` | Xấp xỉ màu thẻ kỹ năng gốc |
| Đỏ: sao mốc thời gian, tên đơn vị | `#EF3B2D` (gốc `#F13832`) | Đo trên Canva |
| Chữ đọc | `#1D2133` (chữ gốc đo được `#304254`) | Đo trên Canva |

**Cách dùng:**
- Xanh trời là đất nền chung.
- Kem chỉ dùng cho tấm giấy chứa chữ dài.
- Cobalt dùng cho tiêu đề, nhãn đặc, và một dải nền tối cho phim.
- Hồng là “thế giới” riêng của Lucky Constellation, cộng lõi chữ script.
- Vàng chỉ đánh dấu: giải thưởng, đường quy trình, một con số quan trọng. Không làm nền cho cả section.
- Màu thương hiệu của dự án (đỏ của Rino, tím của Fairy Youth) chỉ xuất hiện qua chính ảnh sản phẩm.
  Không phủ màu lên ảnh.
- Không dùng gradient, không dùng màu ngoài bảng này.

### 3.2 Typography

**Bộ font hiện tại** (thay thế cho font gốc chưa rõ tên):

| Vai trò | Font | Ghi chú |
|---|---|---|
| Tiêu đề, tên chương | Noto Serif Display, trục `wdth` 62.5 | Serif cao hẹp, có chữ nghiêng, đủ dấu tiếng Việt |
| Chữ hoa script | Pinyon Script | **Chỉ dùng cho một chữ cái hoa không dấu ở đầu tên chương, cộng 1–2 cụm ngắn** (“mình là Khánh Vân”, “Thank you”) |
| Nội dung, số liệu, meta | Alexandria | 300 cho nội dung, 600 cho số |

Không thêm font thứ tư. Instrument Serif và Bodoni Moda **không có tiếng Việt**, không dùng.

**Ba tầng chữ, tương phản thật:**

| Tầng | Desktop | Mobile | Dùng cho |
|---|---|---|---|
| Chương | 200–260px | 72–96px | Một lần cho mỗi dự án lớn, Cover, Thank you. Được tràn mép, được đè lên ảnh. |
| Đọc | Tiêu đề phụ serif 32–40px · nội dung 17px, dòng 1.6, ≤ 70 ký tự | 28px · 16px | Phần nội dung |
| Meta | 13–14px | 13px | Thời gian, vai trò, chú thích ảnh, nguồn số liệu |

**Số liệu:**
- Mỗi dự án có tối đa **một số lớn** (khoảng 100–150px), đặt trong câu hoặc trên ảnh.
- Các số còn lại vào một bảng nhỏ ghi rõ mẫu số và kỳ đo.

### 3.3 Hình khối

- **Tấm giấy kem:** bo khoảng 32px. Chỉ dùng cho phần chữ đọc, không bọc sản phẩm.
- **Sản phẩm** đặt thẳng trên nền hoặc tràn ngang, bo nhẹ khoảng 8–14px, không đặt trong thẻ trắng.
- **Nhãn mảng việc:** khối cobalt đặc chữ trắng, bo khoảng 12px.
- **Nhãn viên thuốc (hồng, viền cobalt):** chỉ cho thông tin meta như vai trò, thời gian. Không chứa câu.
- **Khung vòm:** chỉ cho chân dung (Cover hoặc About).
- **Khung điện thoại đen:** chỉ cho video dọc hoặc ảnh chụp màn hình điện thoại thật.
- **Khung polaroid:** chỉ cho ảnh chụp người và vật thật. Không dùng cho poster hay ảnh màn hình.

### 3.4 Trang trí

Mỗi chi tiết phải có lý do có thể nói thành lời. Chi tiết nào không có lý do thì bỏ.

| Chi tiết | Được dùng khi |
|---|---|
| Sao bốn cánh đỏ | Mốc trên dòng thời gian |
| Sao vàng | Đánh dấu giải thưởng |
| Đường liền mạch (học từ MILU) | Chỉ nối các bước của một quy trình thật: Rino Certificate |
| Ảnh hoặc linh vật phá khung | Khi vật thể đó có thật trong tư liệu |
| Bóng đổ nhẹ | Dưới polaroid và vật thể phá khung |

**Không dùng:** sticker, hoa, tia sáng, blob, gradient, thẻ xoay nghiêng hàng loạt, dải chữ chạy,
hiệu ứng trên mọi thẻ.

**Chuyển động:** nếu có, chỉ một khoảnh khắc có chủ đích. Video tự chạy không tiếng được coi là nội dung,
không phải hiệu ứng.

> Ghi chú về Taste Skill: các luật mặc định của skill cấm chữ script, chữ nghiêng trong tiêu đề, bóng đổ
> và nền kem. Đây là nhận diện có chủ đích. Khi chạy inspector, miễn trừ
> `--allow shadow,text-shadow,mixed-font-headline,palette-cream` (xem `CLAUDE.md`).
> Các lỗi khác (tràn chữ, lề lệch, tiêu đề quá dòng, tương phản chữ thường, ảnh vỡ) vẫn phải sửa.

---

## 4. Nhịp thị giác giữa các dự án

Một trang dài cuộn liên tục, thứ tự cố định:
**Cover → About → Skills → Rino Edu → Lucky Constellation → FPT Telecom / Foxskill → Dự án khác (Sống Bật Chất, Fairy Youth) → Thank you.**

**Quy tắc nhịp:**
- Mỗi dự án lớn đi theo nhịp **thoáng → dày → thở**:
  1. Mở chương: một tên lớn và một hình lớn, rất ít chữ.
  2. Phần làm việc: nhiều sản phẩm, dày đặc hơn.
  3. Một dải ảnh hoặc video tràn ngang để nghỉ.
- Hai phần đứng cạnh nhau không được dùng cùng một bố cục.
- Không dự án nào dùng lại khuôn của dự án khác chỉ bằng cách đảo trái/phải.
- Rino Edu chiếm khoảng 30% chiều dài trang, không hơn. Các dự án khác phải có trọng lượng riêng.

**Mỗi dự án một hình thức, theo bản chất của nó:**

| Dự án | Bản chất | Hình thức chủ đạo |
|---|---|---|
| Rino Edu | Phạm vi việc mở rộng dần, từ social tới hoạt động cộng đồng, chứng nhận, quà | Một mạch kể xuyên suốt, các mảng nối nhau theo thứ tự phạm vi mở rộng. Mỗi mảng một hình thức: cặp Trước/Sau tràn ngang cho brand refresh; ba poster đứng cạnh nhau, mỗi poster kéo theo cột riêng của sự kiện, quà nằm trong sự kiện của nó; đường quy trình cho Certificate; dải video Recap để nghỉ |
| Lucky Constellation | Sản xuất video dọc, sản phẩm Y2K | Bức tường video dọc cỡ lớn trên nền hồng, ít chữ |
| FPT / Foxskill | Từ làm nội dung đào tạo tới điều phối nhóm | Hai giai đoạn theo thời gian: cụm học liệu dày đặc, rồi phần dẫn nhóm thoáng hơn |
| Sống Bật Chất | Phim đạt giải, thành tích của cả đội | Dải điện ảnh tràn màn hình, giải thưởng là cấp thị giác thứ hai, credits ghi đúng phần cá nhân |
| Fairy Youth | Tạp chí, nhiếp ảnh, dàn trang | Trang đôi mở rộng, chữ dàn cột hẹp kiểu tạp chí |

**Học có chọn lọc từ mẫu tham khảo (không sao chép):**
- **Solar Pop:** chữ display lớn có script chạm vào, người tách nền trong mảng màu. Chỉ một chỗ dùng khung màu lớn gom một nhóm.
- **MILU:** một đường nối cho một chuỗi bước. Ảnh được phép thò ra khỏi khung.
- **Media Kit:** bảng profile, khung vòm, tiêu đề kèm nhãn viên thuốc. Chỉ dùng ở About.

---

## 5. Sản phẩm thật trước khối mô tả

- **Thứ tự ưu tiên tư liệu:** video và ảnh sản phẩm thật → ảnh chụp người và vật thật → mockup → ảnh chụp màn hình số liệu → chữ.
- **Kích thước:** hình chủ đạo của mỗi dự án phải đủ lớn để thấy chất lượng, tối thiểu nửa chiều ngang trên desktop. Ảnh số liệu phải đọc được số.
- **Không lặp ảnh:** không dùng một ảnh hai lần trên trang, trừ khi có lý do rõ.
- **Không bịa:** không dùng ảnh stock hay ảnh AI làm bằng chứng. Không dùng ảnh của dự án khác.
  Giữ đúng tỷ lệ ảnh; chỉ crop khi không mất nội dung.
- **Chú thích sát hình:** chú thích, nhãn và số liệu nằm cạnh đúng hình mà chúng mô tả.
- **Gom số liệu:** số liệu đi vào câu chuyện hoặc một bảng nhỏ có kỳ đo, không xếp thành hàng ô.
- **Tư liệu hiện có:**
  - Ảnh: `assets/img/`, `preview/assets/img/`.
  - Video Recap 2025: `preview/assets/video/`.
  - Video FPT và ảnh còn lại: tải được từ trang Canva gốc.
- **Tư liệu còn thiếu (cần chủ portfolio cung cấp):**
  - Ảnh tĩnh và poster của Sống Bật Chất.
  - Ảnh cận sản phẩm của Lucky Constellation.
  - Trang Fairy Youth chất lượng cao.
  - Ảnh hộp quà Rino.
  - 4 bài đăng mẫu cho phễu nội dung Rino.
  - Ảnh “Trước” refresh độ phân giải cao.

---

## 6. Giọng văn

**Nên:**
- Tự nhiên, rõ ràng, cụ thể, có cá tính nhưng không phô trương. Xưng “mình”.
- Giải thích lý do lựa chọn khi tài liệu có căn cứ.
- Phân biệt rõ ba lớp:
  - Phần **mình trực tiếp làm**.
  - Phần **làm cùng team hoặc đối tác**.
  - **Kết quả của cả kênh hoặc cả đội**.
- Dùng đoạn văn để kể mạch suy nghĩ. Chỉ dùng gạch đầu dòng khi giúp quét thông tin nhanh hơn.
- Dùng thuật ngữ tiếng Anh khi đó là cách gọi phổ biến và chính xác. Có cách nói tiếng Việt tự nhiên thì ưu tiên tiếng Việt.

**Không:**
- Mỗi dự án một câu tagline thật kêu. Đặt khẩu hiệu vào nhãn.
- Chuỗi câu ngắn rời rạc.
- Biến đầu việc thành khái niệm chiến lược lớn. Tự suy diễn insight, mục tiêu hay tác động.
- Lạm dụng thuật ngữ như brand moment, UGC, social proof, messaging pillar khi không cần.
- Dùng cấu trúc sáo mòn: “không chỉ… mà còn…”, “từ… đến…”, “một hành trình…”, câu đối lập chỉ để nghe sâu sắc.
- Định vị bản thân là strategist cấp cao.

**Ví dụ:**
- *Tránh:* “Một năm giữ cho một thương hiệu giáo dục nói cùng một giọng, từ bài đăng đến tấm chứng nhận.”
- *Nên:* “Mình vào Rino để phụ trách nội dung social. Lúc đó fanpage đã có logo và màu riêng, nhưng mỗi bài đăng một kiểu chữ, và phần chữ hay lặp lại những cụm như ‘phát triển toàn diện’…”

**Số liệu:**
- Giữ nguyên số liệu chủ portfolio cung cấp. Không tự sửa, không tự thêm.
- Chỗ nào mâu thuẫn thì đánh dấu **[cần xác minh]**, không tự chọn một con số.
- Các điểm bắt buộc:
  - Cuộc thi AI & Tương lai: KPI 100; phân biệt **125 bài dự thi** và **105 bài hợp lệ**.
  - Social Rino: phân biệt **962.161 lượt xem organic** và **11.730.157 lượt xem quảng cáo** trong tổng 12,69 triệu. Ghi rõ đây là kết quả của kênh.
  - Sống Bật Chất: Giải Nhất và Giải Cộng đồng yêu thích là **thành tích của cả đội**. Vai trò cá nhân ghi đúng: storyboard, quay phim, setup bối cảnh, hỗ trợ hậu kỳ.
  - Không trình bày kết quả kinh doanh như kết quả cá nhân khi chưa có căn cứ (ví dụ ↑60% doanh thu của Lucky).
- **Đang chờ xác minh:**
  - KPI và cách đếm 514 / 432 / 172 của hoạt động 1/6 (bản gốc ghi ~206% KPI).
  - Nguồn của 400K lượt xem Recap, 106K lượt truy cập trang, 30% video lên xu hướng.
  - Ngày làm ở Rino và chức danh ở FPT (đối chiếu CV).
  - Số cơ sở của Rino (06 hay 7).
  - Phạm vi product placement ở Sống Bật Chất.

---

## 7. Quy trình bắt buộc

Không bỏ bước. Không code khi chưa được duyệt ở bước 2.

1. **Phân tích.**
   - Đọc tài liệu này, `CLAUDE.md`, portfolio gốc, các mẫu tham khảo và tư liệu thật.
   - Nêu rõ nguồn nào không truy cập được.
   - Liệt kê những gì giữ, những gì cần sửa, những gì đang giống template.
2. **Đề xuất art direction và layout map.**
   - Trình bày bằng hình (wireframe hoặc bản dựng thử có ảnh thật), kèm lý do cho từng quyết định.
   - Viết thử nội dung mẫu.
   - **Chờ chủ portfolio duyệt.**
3. **Dựng thử.**
   - Làm trong khu vực riêng (thư mục preview hoặc nhánh riêng), không ghi đè bản chính.
   - Dùng tư liệu thật và CSS variables cho màu, chữ, khoảng cách.
4. **Chụp screenshot.**
   - Chụp từng section ở 1440, 768 và 390px.
   - Kiểm tra tràn ngang, ảnh vỡ, lỗi console.
   - Chạy Taste Skill inspector với các luật miễn trừ ở mục 3.4.
5. **Tự phê bình.** Đối chiếu từng ảnh chụp với mục 1–6:
   - Có còn nhận ra bản sắc gốc không?
   - Có phần nào lặp khuôn không?
   - Sản phẩm có đủ lớn không?
   - Số liệu có mẫu số không?
   - Câu chữ có gồng, có sáo không?
   - Ghi lại 3 vấn đề lớn nhất.
6. **Tinh chỉnh.**
   - Sửa 3 vấn đề đó, chụp lại, so sánh trước và sau.
   - Báo cáo rõ đã kiểm tra gì, chưa kiểm tra được gì, và những gì cần chủ portfolio xác nhận.

**Luôn giữ:**
- Không merge, không tạo pull request, không xuất bản công khai khi chưa được đồng ý.
- Không khẳng định một bước kiểm tra chưa thực hiện.
