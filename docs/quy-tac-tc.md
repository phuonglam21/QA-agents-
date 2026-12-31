# Quy tắc viết & quản lý Test Case

> Liên kết từ [AGENTS.md](../AGENTS.md) · Áp dụng cho toàn bộ `test-cases/<module>.md`

## Mục lục
- [1. Vị trí & tên file](#1-vị-trí--tên-file)
- [2. Cột của bảng Test Case](#2-cột-của-bảng-test-case)
- [3. Quy tắc đặt ID](#3-quy-tắc-đặt-id)
- [4. Nguyên tắc nội dung](#4-nguyên-tắc-nội-dung)
- [5. Manual và Automated](#5-manual-và-automated)
- [6. Ghi kết quả thực thi](#6-ghi-kết-quả-thực-thi)

## 1. Vị trí & tên file
- Lưu TC vào thư mục `test-cases/` ở cấp ngoài cùng dự án.
- Mỗi module 1 file, cùng tên với tài liệu module trong `docs/`: `test-cases/<module>.md`.
- Đầu file ghi: link `docs/<module>.md`, môi trường (DEV) và URL liên quan.

## 2. Cột của bảng Test Case
Mẫu bảng hiện hành (bắt buộc — giữ nguyên định dạng các file đã có):

| ID | Tiêu đề | Steps | Expected |

Thông tin cần xem xét cho mỗi TC (bổ sung dần, không viết lại hàng loạt):

| Thông tin | Nội dung | Ghi ở đâu |
| --- | --- | --- |
| ID | `TC-<MODULE>-NN`, duy nhất | cột ID |
| Title | hành vi được kiểm tra, nêu rõ điều kiện | cột Tiêu đề |
| Priority | High / Medium / Low | cột `Priority` (thêm khi sửa file) hoặc mục điều kiện chung |
| Preconditions | phiên mới / giỏ trống / đã đăng nhập… | ghi trong ô Steps hoặc mục điều kiện chung |
| Test Data | SP mẫu, keyword, email… cụ thể | ghi trong ô Steps hoặc cột `Test Data` |
| Steps | đánh số, ngăn cách bằng `<br>` | cột Steps |
| Expected Result | điều kiện quan sát được để pass/fail | cột Expected |
| Automation Status | Manual / Planned / Automated | cột `Automation Status` hoặc mục "Trạng thái automation" cuối file |

- Nhiều dòng trong 1 ô: dùng `<br>`; mỗi TC giữ đúng 1 dòng bảng để dễ parse.
- Điều kiện áp dụng cho cả module → ghi ở mục "Phạm vi & điều kiện chung" thay vì lặp lại từng TC.

## 3. Quy tắc đặt ID
- `TC-<MODULE>-NN` (2 chữ số, tăng dần): vd `TC-PROD-01`, `TC-CART-03`.
- Không trùng ID trong cùng file; không dùng lại ID của TC đã bỏ cho TC khác.

## 4. Nguyên tắc nội dung
- TC phải hiểu và thực hiện độc lập được; không phụ thuộc thứ tự chạy.
- Expected Result rõ ràng, xác minh được: nêu text/giá trị/URL/selector quan sát được; tránh "hoạt động đúng", "hiển thị đẹp".
- Không hardcode dữ liệu thay đổi được (giá, số lượng SP, số bài viết) làm tiêu chí cứng → ghi tham chiếu và assert theo dữ liệu thực tế (xem [docs/README.md](./README.md)).
- TC tạo/sửa dữ liệu phải ghi rõ "chỉ chạy trên DEV" và cách dọn dẹp.

## 5. Manual và Automated
- **Manual**: chỉ thực hiện thủ công.
- **Planned**: đã thiết kế, chưa có automation.
- **Automated**: có automation tương ứng trong `tests/` và chạy được; tiêu đề test bắt đầu bằng TC ID (vd `TC-PROD-10 — …`).
- Không đánh dấu **Automated** khi chưa có code automation tương ứng.

## 6. Ghi kết quả thực thi
- Không ghi kết quả lần chạy vào cột Automation Status — kết quả báo cáo theo trạng thái PASS / FAIL / BLOCKED / NOT RUN / SKIPPED (xem [quy-tac-thuc-thi-va-bao-cao.md](./quy-tac-thuc-thi-va-bao-cao.md)).
- Chỉ báo PASS khi test đã thực sự chạy và đạt Expected Result.
