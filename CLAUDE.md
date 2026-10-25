# Portfolio Khánh Vân — hướng dẫn cho Claude

Website portfolio cá nhân (Branding, Brand Communication, Content Strategy, Brand Experience).
Trang tĩnh: `index.html`, `assets/css/style.css`, `assets/img/`.

## Nhận diện thị giác đã chốt — không tự thay đổi

Lấy từ portfolio Canva gốc (kvannnn.my.canva.site/portfolio-2026). Mọi thay đổi về màu, font hoặc
phong cách đồ họa phải được chủ portfolio đồng ý trước.

- **Màu:** xanh trời `#BFE2F7`, cobalt `#2448D8`, hồng `#FFD3E6`, vàng `#FFD54A`, kem `#FFF8EA`,
  đỏ điểm xuyết `#EF3B2D`. Có thể đổi tỷ lệ và vị trí từng màu theo trang, không thay màu.
- **Chữ:** tiêu đề Noto Serif Display bản hẹp (`wdth` 62.5), xen chữ đứng và nghiêng;
  điểm nhấn script Pinyon Script màu hồng viền cobalt (dùng ít, không đè lên chữ khác);
  nội dung và số liệu Alexandria (300 cho nội dung, 600 cho số).
- **Đồ họa:** nhãn hồng xoay nghiêng, khung polaroid, sao bốn cánh, khung vòm, ảnh/linh vật phá khung.
- **Nội dung:** chỉ dùng chữ, số liệu và hình ảnh có trong tài liệu gốc. Không tự tạo dự án, thành tích,
  trích dẫn hay ảnh. Không thêm slogan hay câu kêu gọi kiểu quảng cáo.

## Dùng Taste Skill (plugin `taste-skill@taste-skill`, skill `design-taste-frontend`)

Skill này có phong cách mặc định riêng. Ở repo này nó chỉ được dùng để **kiểm tra và cải thiện bố cục,
thứ bậc, nhịp điệu, khả năng đọc**, không để thay nhận diện.

- Luôn chạy draw với `--keep palette,type`; không áp bảng màu hay bộ font do skill đề xuất.
- Không chấp nhận một "direction" mới làm thiết kế lại toàn trang khi chưa được chủ portfolio duyệt.
- Các chi tiết sau là nhận diện có chủ đích, dù trái với house rules của skill: chữ script và
  chữ nghiêng trong tiêu đề, bóng nhẹ dưới polaroid và thẻ, nền kem. Khi chạy inspector, miễn trừ:
  `--allow shadow,text-shadow,mixed-font-headline,palette-cream`
  và ghi rõ trong báo cáo. Các lỗi còn lại (dòng tiêu đề quá dài, lề lệch, tràn chữ, tương phản
  của chữ thường) vẫn phải sửa.
- Đề xuất của skill cần trình bày dưới dạng: giữ gì, sửa gì, lý do — trước khi sửa code.

### Chạy script của skill trong môi trường cloud

Container chạy với quyền root nên Chromium cần `--no-sandbox`. Tạo một wrapper ngoài repo, ví dụ:

```bash
printf '#!/bin/sh\nexec /opt/pw-browsers/chromium "$@" --no-sandbox\n' > /tmp/chrome-nosandbox
chmod +x /tmp/chrome-nosandbox
SKILL=$(find ~/.claude/plugins/cache/taste-skill -type d -path '*skills/taste-skill' | head -1)
node "$SKILL/scripts/lint.mjs" index.html assets/css/style.css
CHROME_PATH=/tmp/chrome-nosandbox node "$SKILL/scripts/inspect.mjs" index.html \
  --allow shadow,text-shadow,mixed-font-headline,palette-cream
```

File làm việc của skill nằm trong `.taste-skill/` (đã được bỏ qua trong `.gitignore`).
