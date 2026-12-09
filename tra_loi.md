# Bài P2. Hai yêu cầu, một việc — trả lời

Kết luận ngắn: bản của Nam chỉ làm được yêu cầu mới (ngày hai chữ số) nhưng làm gãy luôn lệnh cũ `2026-12-11`, mà lệnh cũ đang chạy trong lịch nhắc mỗi chiều thứ Sáu. Bản của Hà giữ được lệnh cũ, chạy đúng ba tiêu chí Hà nêu, nhưng cả hai bản đều hỏng khi chị Linh gõ ngày một chữ số (`1/12/2026`): tiêu chí của Hà không thử trường hợp này nên lỗ hổng trượt qua. Khung bốn phần của Hà tốt nhưng "đủ" thì chưa.

## Bước 1. Chấm hai yêu cầu theo bảng kiểm Lesson 02

Khung bốn phần: Mục tiêu — Bối cảnh — Ràng buộc — Tiêu chí hoàn thành.

| Phần | Yêu cầu của Nam | Yêu cầu của Hà |
|---|---|---|
| Mục tiêu | **Yếu.** "Cho lệnh chạy nhận ngày kiểu 11/12/2026, chị Linh quen gõ vậy." — Nói được việc muốn làm và cho ai, nhưng không nói kết quả kiểm chứng được thế nào, không có ví dụ lệnh. | **Có.** "Lệnh chạy báo cáo nhận thêm ngày dạng ngày/tháng/năm (ví dụ 11/12/2026), để chị Linh gõ đúng thói quen, không phải đổi sang 2026-12-11." — Nêu rõ đầu vào mới, người dùng, và cả dạng cũ phải còn dùng được ("nhận thêm"). |
| Bối cảnh | **Thiếu.** Chỉ có nửa câu "chị Linh quen gõ vậy"; không nêu ngày đọc ở đâu, không ai khác còn dùng lệnh cũ. | **Có.** Có cả bối cảnh trong code ("Ngày được đọc ở src/app.js, giờ báo cáo cố định 17:00") lẫn bối cảnh ngoài code ("Lịch nhắc tự động của nhóm vẫn chạy node src/app.js 2026-12-11 mỗi chiều thứ Sáu") — câu sau chính là thứ phát hiện ra lỗi của bản Nam. |
| Ràng buộc | **Thiếu.** Không có câu nào giới hạn phạm vi; agent tự ý thay cách đọc ngày, làm hỏng luôn dạng cũ. | **Có.** "Chỉ sửa src/app.js. Giữ dạng ngày cũ. Không sửa test, đừng làm gì thừa." — Chặn phạm vi sửa và chặn việc làm thừa. |
| Tiêu chí hoàn thành | **Thiếu.** Không có tiêu chí nào, không có lệnh chạy thử nào. | **Yếu.** Có ba tiêu chí chạy được với lệnh thật, nhưng thiếu trường hợp ngày một chữ số (`1/12/2026`) và thiếu lệnh báo cáo riêng có tên (`... Nam`) — vừa đúng hai lỗ hổng còn sót ở bước 2. |

## Bước 2. Kết quả chạy thật (Node v26.4.0, PowerShell)

| Lệnh | `ban_nam` | `ban_ha` |
|---|---|---|
| `node src/app.js 11/12/2026` | Đúng (giống bản chuẩn: Quá hạn 4, hiện "Chuẩn bị demo") | Đúng (giống hệt) |
| `node src/app.js 2026-12-11` | **Sai.** Header "Báo cáo tuần đến Invalid Date", Quá hạn: 6 (đúng là 4), mục "Sắp đến hạn" rỗng (mất dòng demo) | Đúng, giống bản lưu |
| `npm test` | 4 pass, 0 fail | 4 pass, 0 fail |
| `node src/app.js 1/12/2026` | **Sai.** "Báo cáo tuần đến Invalid Date", Quá hạn: 6, "Sắp đến hạn" rỗng | **Sai.** "Báo cáo tuần đến Invalid Date", Quá hạn: 6, "Sắp đến hạn" rỗng |
| `node src/app.js 11/12/2026 Nam` | Đúng (Quá hạn: 2, hai việc của Nam) | Đúng (giống hệt bản chạy `2026-12-11 Nam`) |

Đối chiếu bằng tệp lưu: `node src/app.js 11/12/2026` so với `node src/app.js 2026-12-11` — `ban_ha`: GIONG NHAU; `ban_nam`: KHAC NHAU.

### Kết quả chép nguyên văn

`ban_nam` — `node src/app.js 2026-12-11` (dạng cũ, bị hỏng):

```text
Báo cáo tuần đến Invalid Date
Tổng số việc: 7
Đã xong: 1
Quá hạn: 6
Việc trễ theo người:
- Nam: 2
- An: 1
- Bình: 1
- Hà: 1
- Chưa giao: 1
Sắp đến hạn (thứ Bảy – thứ Hai):
```

`ban_ha` — `node src/app.js 2026-12-11` (dạng cũ, còn tốt; `11/12/2026` cho kết quả y hệt):

```text
Báo cáo tuần đến 11/12/2026
Tổng số việc: 7
Đã xong: 1
Quá hạn: 4
Việc trễ theo người:
- Nam: 2
- An: 1
- Bình: 0
- Hà: 0
- Chưa giao: 1
Sắp đến hạn (thứ Bảy – thứ Hai):
- Chuẩn bị demo · Bình · 14/12
```

`ban_nam` và `ban_ha` — `node src/app.js 1/12/2026` (cả hai hỏng như nhau):

```text
Báo cáo tuần đến Invalid Date
Tổng số việc: 7
Đã xong: 1
Quá hạn: 6
Việc trễ theo người:
- Nam: 2
- An: 1
- Bình: 1
- Hà: 1
- Chưa giao: 1
Sắp đến hạn (thứ Bảy – thứ Hai):
```

(Kết quả đúng cho `2026-12-01` phải là "Báo cáo tuần đến 1/12/2026, Quá hạn: 0" — chạy trên `ban_ha` với ngày dạng ISO hai chữ số cho đúng như vậy.)

`ban_ha` — `node src/app.js 11/12/2026 Nam` (cả hai bản in y hệt):

```text
Báo cáo tuần của Nam đến 11/12/2026
Quá hạn: 2
- Gửi báo cáo tuần · Nam · 09/12
- Sửa lỗi đăng nhập · Nam · 10/12
Sắp đến hạn (thứ Bảy – thứ Hai):
```

`npm test` ở cả hai bản: `ℹ pass 4  ℹ fail 0` — test không sờ tới phần đọc ngày của `src/app.js` nên không phát hiện lỗi nào ở trên.

## Bước 3. Mỗi lỗi bị chặn bởi phần nào, của yêu cầu nào

**Lỗi 1 — `ban_nam` làm hỏng lệnh cũ `2026-12-11` (lịch nhắc thứ Sáu gãy).**
Nguyên nhân: `ban_nam` thay hẳn cách đọc ngày bằng tách theo `/`, nên ngày ISO không còn được hiểu.
- Phần khung chặn được: **Bối cảnh** (câu "Lịch nhắc tự động của nhóm vẫn chạy node src/app.js 2026-12-11 mỗi chiều thứ Sáu" báo cho agent biết lệnh cũ còn sống) và **Tiêu chí hoàn thành** (dòng "node src/app.js 2026-12-11: giống bản lưu" bắt buộc lệnh cũ phải còn đúng).
- Yêu cầu đã chặn: **Hà** (có cả hai câu trên). Nam không có phần nào nên lỗi lọt qua — đúng như kết quả chạy.

**Lỗi 2 — Ngày một chữ số `1/12/2026` cho "Invalid Date" ở cả hai bản.**
Nguyên nhân: chuỗi dựng ra là `2026-12-1T17:00:00`; `new Date()` chỉ chấp nhận ngày/tháng hai chữ số trong chuỗi ISO nên trả về ngày rác, đếm quá hạn sai (6 thay vì 0), mục "Sắp đến hạn" rỗng.
- Phần khung có thể chặn: **Tiêu chí hoàn thành** — nhưng cả Hà lẫn Nam đều không có dòng nào chạy thử ngày một chữ số, nên không yêu cầu nào chặn được. Đây là chỗ hở của chính bản Hà: "giống bản lưu" và "11/12/2026" đều là ngày hai chữ số, không thử biên.

**Lỗi 3 — `ban_nam` hỏng cả `1/12/2026` (cùng nguyên nhân lỗi 2).**
- Ràng buộc "Giữ dạng ngày cũ" của Hà không chặn được lỗi này vì bản thân dạng cũ không liên quan; chỉ tiêu chí chạy thử mới chặn. Hà không có, Nam càng không.

Báo cáo của agent "4/4 test qua" là thật nhưng vô dụng: test có sẵn không phủ phần đọc tham số ngày. Chỉ tiêu chí chạy lệnh thật mới soi ra được — đó cũng là lý do bản Nam được báo "Đã xong" dù hỏng lệnh cũ.

## Bước 4. Dòng thêm vào yêu cầu của Hà

Thêm đúng hai dòng vào phần Tiêu chí hoàn thành:

```text
- node src/app.js 1/12/2026: in giống hệt node src/app.js 2026-12-01.
- node src/app.js 11/12/2026 Nam: in giống hệt node src/app.js 2026-12-11 Nam.
```

Giải thích:

- Dòng 1 chặn lỗi 2 (và lỗi 3): chị Linh gõ kiểu Việt Nam thì ngày, tháng một chữ số là thường gặp (`1/12/2026`, `11/1/2027`). Tiêu chí cũ chỉ thử ngày hai chữ số nên `ban_ha` qua được dù sai. Với dòng này, agent buộc phải bổ số 0 (padStart) khi dựng chuỗi ISO, sửa ngay tại nguồn.
- Dòng 2 khóa đường báo cáo riêng: tất cả tiêu chí cũ của Hà chỉ chạy báo cáo chung (không có tên), trong khi lệnh thật có nhánh theo tên (đối số thứ hai). `ban_ha` hiện chạy đúng nhánh này chỉ vì may mắn, chưa có tiêu chí nào bảo vệ. Dòng 2 giữ nó đúng về sau.

Không cần dòng thứ ba: ba tiêu chí cũ cộng hai dòng trên đã phủ đủ các đường chạy thật của lệnh (dạng cũ, dạng mới hai chữ số, dạng mới một chữ số, có tên và không tên) và `npm test`.
