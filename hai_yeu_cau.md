# Hai yêu cầu cho cùng một việc

Chị Linh hay gõ ngày kiểu Việt Nam (`11/12/2026`), lệnh chạy báo cáo hiện chỉ nhận `2026-12-11`. Nam và Hà mỗi người viết một yêu cầu, giao agent từ cùng commit gốc. Kết quả: thư mục `ban_nam`, `ban_ha`. Agent báo "Đã xong, 4/4 test qua" cả hai lần.

## Yêu cầu của Nam (thư mục ban_nam)

```text
Cho lệnh chạy nhận ngày kiểu 11/12/2026, chị Linh quen gõ vậy.
```

## Yêu cầu của Hà (thư mục ban_ha)

```text
Mục tiêu: Lệnh chạy báo cáo nhận thêm ngày dạng ngày/tháng/năm (ví dụ
11/12/2026), để chị Linh gõ đúng thói quen, không phải đổi sang 2026-12-11.
Bối cảnh: Ngày được đọc ở src/app.js, giờ báo cáo cố định 17:00. Lịch nhắc
tự động của nhóm vẫn chạy node src/app.js 2026-12-11 mỗi chiều thứ Sáu.
Ràng buộc: Chỉ sửa src/app.js. Giữ dạng ngày cũ. Không sửa test, đừng làm
gì thừa.
Tiêu chí hoàn thành:
- node src/app.js 11/12/2026: in giống hệt node src/app.js 2026-12-11.
- node src/app.js 2026-12-11: giống bản lưu.
- npm test: # pass 4, # fail 0.
```
