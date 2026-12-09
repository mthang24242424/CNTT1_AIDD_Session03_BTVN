## P2. Hai yêu cầu, một việc

- Mức AI: AI-0 (tự chấm, tự chạy; không nhờ AI)
- Mức: Phân tích (nâng cao, tùy chọn)
- Kiến thức: khung yêu cầu bốn phần, bối cảnh ngoài code, tiêu chí chạy được (Lesson 02); chạy cả lệnh cũ (Lesson 04)

**Bối cảnh.** Nam và Hà viết hai yêu cầu cho cùng một việc: lệnh chạy báo cáo nhận thêm ngày dạng `11/12/2026`. Yêu cầu của Hà theo khung bốn phần nên Nam nghĩ bản của Hà chắc chắn đúng và đủ. Chị Linh muốn biết mỗi yêu cầu chặn được lỗi nào, còn hở chỗ nào.

**Yêu cầu.**

1. Chấm từng phần của hai yêu cầu theo bảng kiểm lại của Lesson 02: Có, Thiếu hoặc Yếu, kèm câu trong yêu cầu làm bạn quyết định.
2. Trên cả hai bản, chạy ba tiêu chí của Hà, thêm `node src/app.js 1/12/2026` và `node src/app.js 11/12/2026 Nam`. Chép kết quả thật.
3. Với mỗi lỗi tìm được: phần nào của khung chặn được lỗi đó, yêu cầu nào đã chặn.
4. Viết thêm vào yêu cầu của Hà đúng những dòng còn thiếu (tối đa 3 dòng), giải thích vì sao.

**Đầu vào.** `hai_yeu_cau.md`, thư mục `ban_nam`, `ban_ha`.

**Đầu ra.** `tra_loi.md`. Mẫu bảng bước 2:

| Lệnh | `ban_nam` | `ban_ha` |
|---|---|---|
| `node src/app.js 11/12/2026` | ... | ... |
