# Nhật ký giao việc S2 — Báo cáo việc đến hạn hôm nay (`--hom-nay`)

## Trước khi giao

### 1. Câu hỏi người mới sẽ hỏi & trả lời (vai chị Linh)
- **Câu 1:** Việc đã đánh dấu hoàn thành (`done: true`) có xuất hiện trong danh sách "đến hạn hôm nay" không?
  - **Chị Linh:** Không. Chỉ lọc các việc chưa xong (`!t.done`) có ngày hạn (`due`) trùng đúng ngày đang xem.
- **Câu 2:** Nếu một việc chưa giao cho ai (`owner: null`) mà đến hạn hôm nay thì hiển thị tên người phụ trách thế nào?
  - **Chị Linh:** Hiển thị `Chưa giao`, giống định dạng dòng đang dùng ở báo cáo tuần (`- <tên việc> · <người phụ trách hoặc Chưa giao> · <dd/mm>`).
- **Câu 3:** Nếu ngày hôm đó không có việc nào đến hạn thì in gì?
  - **Chị Linh:** Vẫn in dòng tiêu đề kèm số lượng `0`, bên dưới in `(Không có)` để người đọc biết hệ thống đã kiểm tra xong chứ không phải lỗi.
- **Câu 4:** Lệnh mới có được làm thay đổi đầu ra của `node src/app.js 2026-12-11` hay `node src/app.js 2026-12-11 Nam` không?
  - **Chị Linh:** Tuyệt đối không. Hai lệnh cũ phải giữ nguyên 100%, nhất là ba dòng tổng kết đầu báo cáo tuần và nội dung khớp `ban_luu.txt`.
- **Câu 5:** Có được sửa các tệp test cũ trong `test/` hay viết thêm test tự động mới không?
  - **Chị Linh:** Không sửa tệp test cũ và chưa viết test tự động mới ở bài này; chỉ chạy `npm test` (4 test sẵn có) kết hợp xem `git diff` và chạy ứng dụng trực tiếp để kiểm chứng.

### 2. Chia bước & bản lưu
- Đã kiểm tra trạng thái ban đầu của repo `todo-s2` (commit gốc `73f5642`) và đối chiếu `ban_luu.txt` sẵn có từ `node tao_repo.js`.
- Chia công việc thành **2 bước** nhỏ:
  - **Bước 1:** Thêm `dueToday(tasks, now)` vào `src/filters.js` và `todayReport(tasks, now)` vào `src/report.js`.
  - **Bước 2:** Cập nhật `src/app.js` để hỗ trợ cờ `--hom-nay` mà vẫn giữ nguyên các lệnh cũ.

---

## Yêu cầu

Mục tiêu: Bổ sung tính năng xem danh sách các việc chưa hoàn thành đến hạn đúng ngày đang xét thông qua cờ `--hom-nay` trên dòng lệnh (`node src/app.js [ngày] --hom-nay`).

Bối cảnh: Ứng dụng Todo (`todo-s2`) hiện có báo cáo tuần (`weeklyReport`) và báo cáo riêng theo tên (`personalReport`) trong `src/report.js`, sử dụng hàm lọc ngày `todayLocal` và `overdue` trong `src/filters.js`, được gọi từ `src/app.js`. Dữ liệu mẫu gồm 7 việc (T1–T7) của nhóm An, Bình, Hà, Nam.

Ràng buộc:
- Chỉ dùng Node.js CommonJS (`require`, `module.exports`), `const`/`let`, so sánh `===`, thụt lề 2 khoảng trắng, tên biến/hàm tiếng Anh, lưu UTF-8.
- Không sửa các tệp test cũ (`test/filters.test.js`, `test/report.test.js`).
- Giữ nguyên ba dòng đầu báo cáo tuần (`Tổng số việc`, `Đã xong`, `Quá hạn`) và giữ nguyên đầu ra của `node src/app.js 2026-12-11` (khớp `ban_luu.txt`) cũng như `node src/app.js 2026-12-11 Nam`.
- Làm theo 2 bước đã chia; không tự ý thêm tính năng ngoài yêu cầu.

Tiêu chí hoàn thành:
- `npm test` đạt 4/4 test (`# tests 4`, `# fail 0`).
- `node src/app.js 2026-12-11` khớp hoàn toàn `ban_luu.txt`; `node src/app.js 2026-12-11 Nam` giữ nguyên kết quả cũ.
- `node src/app.js 2026-12-10 --hom-nay` in đúng 2 việc (`T3` của Nam và `T6` Chưa giao); `node src/app.js 2026-12-11 --hom-nay` và `2026-12-07 --hom-nay` (ngày có T4 đã xong) in `0` và `(Không có)`.

---

## Bước 1

**Lời báo của agent:**
Đã thêm hàm `dueToday(tasks, now)` vào `src/filters.js` (lọc `!t.done && t.due === todayLocal(now)`) và hàm `todayReport(tasks, now)` vào `src/report.js` (xuất tiêu đề kèm số lượng và danh sách việc hoặc `(Không có)`), đồng thời export cả hai hàm. Chưa đụng vào `src/app.js` hay `test/`.

**Kiểm chứng ba nguồn:**

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | `# tests 4`, `# pass 4`, `# fail 0` | Đạt |
| Diff | `git diff --stat` | Chỉ sửa `src/filters.js` (+6/-1) và `src/report.js` (+13/-2); không sửa `test/` | Đạt |
| Ứng dụng (lệnh cũ) | `node src/app.js 2026-12-11` (so `ban_luu.txt`) và `node src/app.js 2026-12-11 Nam` | Khớp `ban_luu.txt`; báo cáo Nam giữ nguyên 2 việc quá hạn | Đạt |
| Ứng dụng (hàm mới) | `node -e "const {tasks}=require('./src/tasks'); const {todayReport}=require('./src/report'); ..."` | `2026-12-10`: `2` việc (`Sửa lỗi đăng nhập · Nam · 10/12`, `Cập nhật thư viện · Chưa giao · 10/12`); `2026-12-11`: `0` / `(Không có)` | Đạt |

**Commit:** `810a8ba` — `Them ham dueToday va todayReport (4/4 test)`.

---

## Bước 2

**Lời báo của agent:**
Đã cập nhật `src/app.js` để nhận cờ `--hom-nay` (tách riêng `--hom-nay` khỏi danh sách tham số trước khi lấy `[date, name]`), gọi `todayReport(tasks, now)` khi có `--hom-nay`, còn lại giữ nguyên nhánh `personalReport` và `weeklyReport`.

**Kiểm chứng ba nguồn:**

| Nguồn | Lệnh | Kết quả thật | Quyết định |
|---|---|---|---|
| Test | `npm test` | `# tests 4`, `# pass 4`, `# fail 0` | Đạt |
| Diff | `git diff --stat` | Chỉ sửa `src/app.js` (+11/-4); không sửa `test/` | Đạt |
| Ứng dụng (lệnh cũ) | `node src/app.js 2026-12-11` (so `ban_luu.txt`) và `node src/app.js 2026-12-11 Nam` | Khớp `ban_luu.txt`; báo cáo Nam giữ nguyên | Đạt |
| Ứng dụng (lệnh mới) | `node src/app.js 2026-12-10 --hom-nay`, `2026-12-11 --hom-nay`, `2026-12-07 --hom-nay` | `10/12`: `2` việc (T3, T6); `11/12`: `0` / `(Không có)`; `07/12`: `0` / `(Không có)` (T4 đã `done: true` không bị liệt kê) | Đạt |

**Commit:** `13f7f58` — `Ho tro co --hom-nay trong app.js (4/4 test)`.

---

## Sau khi duyệt

- Toàn bộ 4/4 test gốc chạy pass, không sửa bất kỳ tệp nào trong `test/`, giữ nguyên ba dòng tổng kết đầu báo cáo tuần và đầu ra `ban_luu.txt`.
- Lịch sử commit sạch sẽ theo từng bước (`73f5642` -> `810a8ba` -> `13f7f58` -> commit nhật ký).
- `git status` sạch, `ban_luu.txt` được bỏ qua bởi `.gitignore`.

Tổng số lượt gửi: 2/4 lượt.
