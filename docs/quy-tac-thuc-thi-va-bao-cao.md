# Quy tắc thực thi & báo cáo kiểm thử

> Liên kết từ [AGENTS.md](../AGENTS.md) · Áp dụng cho mọi lần chạy test/automation và báo cáo kết quả

## Mục lục
- [1. Cài đặt & lệnh chạy](#1-cài-đặt--lệnh-chạy)
- [2. Trạng thái thực thi](#2-trạng-thái-thực-thi)
- [3. Phân loại nguyên nhân khi FAIL](#3-phân-loại-nguyên-nhân-khi-fail)
- [4. Bằng chứng kiểm thử](#4-bằng-chứng-kiểm-thử)
- [5. Báo cáo kết quả](#5-báo-cáo-kết-quả)
- [6. Feedback loop](#6-feedback-loop)
- [7. Quy tắc liên quan](#7-quy-tắc-liên-quan)

## 1. Cài đặt & lệnh chạy

| Bước | Lệnh | Ghi chú |
| --- | --- | --- |
| 1. Cài dependencies | `npm install` | `@playwright/test`, TypeScript, dotenv, cross-env |
| 2. Cài trình duyệt | `npx playwright install chromium` | Bỏ qua nếu máy đã có browser |
| 3. Tạo file env | `cp .env.example .env` | Điền credential test (nếu cần) — không commit |

- `playwright.config.ts` tự nạp `.env` (dotenv) và chọn `baseURL` theo `ENV`: `dev` (mặc định) | `prod`; ghi đè được bằng biến `BASE_URL`.
- PowerShell: `$env:ENV='prod'; npm test` · Git Bash: `ENV=prod npm test` (hoặc dùng `npm run test:prod`).
- Chạy test: `npm test` (DEV) · `npm run test:prod` · `npm run test:ui` · `npm run test:headed` · `npm run report` · `npm run typecheck` · 1 file: `npx playwright test tests/<file>.spec.ts`.
- Trước khi chạy với `ENV=prod`: đọc mục *Production Safety* trong [AGENTS.md](../AGENTS.md) — PROD chỉ read-only.

## 2. Trạng thái thực thi

| Trạng thái | Ý nghĩa |
| --- | --- |
| PASS | Test đã chạy và đạt Expected Result |
| FAIL | Test đã chạy nhưng không đạt Expected Result |
| BLOCKED | Không thể thực hiện vì dependency hoặc môi trường |
| NOT RUN | Chưa thực hiện |
| SKIPPED | Được bỏ qua theo điều kiện hoặc cấu hình |

- **Không báo PASS nếu test chưa thực sự chạy và pass** (không suy diễn từ "code đã viết xong").
- Trạng thái phải gắn với lần chạy thực tế (lệnh, ENV, thời điểm), không ghi trạng thái suy đoán.
- Kết quả lần chạy không ghi vào cột `Automation Status` của test case (xem [quy-tac-tc.md](./quy-tac-tc.md)).

## 3. Phân loại nguyên nhân khi FAIL

| Nguyên nhân | Khi nào dùng |
| --- | --- |
| Application defect | Website/luồng nghiệp vụ sai so với Expected Result |
| Automation defect | Lỗi script/selector/locator của test |
| Environment issue | Site, network hoặc xác thực của môi trường có vấn đề |
| Test data issue | Dữ liệu test sai, thiếu hoặc đã bị thay đổi |
| Inconclusive | Chưa đủ bằng chứng để kết luận |

## 4. Bằng chứng kiểm thử

Playwright đã bật sẵn trong `playwright.config.ts` — **dùng lại, không tự dựng logger riêng**:
`trace: 'retain-on-failure'`, `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`, reporter `list` + `html`.

| Bằng chứng | Lấy ở đâu |
| --- | --- |
| Screenshot / Video / Trace | `test-results/<tên test>/…` (tự sinh khi FAIL) |
| Báo cáo HTML | `playwright-report/` → `npm run report` |
| Console / Network log | gắn trong test bằng `page.on('console')` / `page.on('requestfailed')` khi case cần |
| Expected / Actual | trích từ assertion + thông báo lỗi Playwright |

- Chỉ thu thập bằng chứng phù hợp tình huống; không đính kèm artifact thừa.
- Không commit `test-results/`, `playwright-report/`, `.env`.

## 5. Báo cáo kết quả

- Nội dung báo cáo: việc đã kiểm tra/đã làm · kết quả thực tế (trạng thái + lệnh/ENV/thời điểm) · bằng chứng khi FAIL · rủi ro & câu hỏi còn mở.
- Khi FAIL phải cung cấp đủ để người khác tái hiện: ENV + URL/route, test data, bước tái hiện, Expected vs Actual, đường dẫn artifact (`test-results/` / `playwright-report/`), phân loại nguyên nhân.
- Test không chạy được → ghi BLOCKED/NOT RUN kèm lý do, **không báo PASS**.

## 6. Feedback loop

- Khi user điều chỉnh lại yêu cầu/cách làm: chủ động rút kinh nghiệm và đề xuất thêm mới/chỉnh sửa quy ước trong `AGENTS.md`.

Phân loại feedback trước khi sửa:

| Loại feedback | Ví dụ | Việc cần làm |
| --- | --- | --- |
| Formatting | sai format bảng/TC, cách trình bày | Sửa file liên quan; nếu là quy tắc chung → cập nhật `docs/quy-tac-tc.md` |
| Instruction | đổi cách làm việc (thứ tự bước, cách báo cáo) | Đề xuất sửa mục tương ứng trong `AGENTS.md`, chờ xác nhận trước khi đổi quy tắc |
| Requirement change | yêu cầu nghiệp vụ/module thay đổi | Cập nhật `docs/<module>.md` + TC liên quan; nêu rõ phần chưa xác minh |
| Documentation correction | tài liệu ghi sai so với website | Sửa tài liệu, ghi rõ nguồn/ngày xác minh (DEV), rà soát TC bị ảnh hưởng |
| New verified knowledge | phát hiện mới đã xác minh trên DEV | Bổ sung đúng chỗ trong `docs/<module>.md`, tránh trùng lặp |

Quy trình: phân tích nguyên nhân feedback → xác định tài liệu bị ảnh hưởng → đề xuất nội dung cập nhật → **chỉ sửa business rule khi có xác nhận** → tìm trong `docs/` trước khi thêm để tránh trùng lặp.

## 7. Quy tắc liên quan

- Viết & quản lý test case: [quy-tac-tc.md](./quy-tac-tc.md)
- Quản lý dữ liệu kiểm thử: [quy-tac-du-lieu-test.md](./quy-tac-du-lieu-test.md)
- Tài liệu module: [README.md](./README.md)

