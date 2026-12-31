# Quản lý dữ liệu kiểm thử

> Liên kết từ [AGENTS.md](../AGENTS.md) · Môi trường chính: **DEV** · PROD chỉ read-only

## Mục lục
- [1. Nguyên tắc chung](#1-nguyên-tắc-chung)
- [2. Nguồn dữ liệu](#2-nguồn-dữ-liệu)
- [3. Tài khoản test](#3-tài-khoản-test)
- [4. Dữ liệu sản phẩm](#4-dữ-liệu-sản-phẩm)
- [5. Giỏ hàng & đơn hàng](#5-giỏ-hàng--đơn-hàng)
- [6. Dữ liệu dùng chung](#6-dữ-liệu-dùng-chung)
- [7. Chạy parallel & tránh xung đột](#7-chạy-parallel--tránh-xung-đột)
- [8. Cleanup & khi test FAIL giữa chừng](#8-cleanup--khi-test-fail-giữa-chừng)
- [9. Chưa xác minh (cần xác nhận)](#9-chưa-xác-minh-cần-xác-nhận)

## 1. Nguyên tắc chung
- Dữ liệu test chỉ tạo trên **DEV**; PROD chỉ đọc (xem AGENTS.md → *An toàn môi trường DEV và PROD*).
- Không dùng thông tin cá nhân thật; không xoá/sửa dữ liệu có thể ảnh hưởng người dùng thật.
- Không hardcode credential/URL trong code — dùng `.env` (`ENV`, `BASE_URL`, `ECOM_USERNAME`, `ECOM_PASSWORD`).
- Dữ liệu thay đổi được (giá, số SP, số bài, slug) → đọc từ trang lúc chạy, không assert cứng.

## 2. Nguồn dữ liệu
| Nguồn | Dùng cho |
| --- | --- |
| `docs/<module>.md` | URL, thành phần UI, selector, ghi chú test |
| Website DEV (quan sát thực tế) | xác minh lại tài liệu trước khi assert |
| `test-cases/<module>.md` | dữ liệu mẫu đã ghi trong từng TC |
| `.env` | `ENV`, `BASE_URL`, tài khoản test |

## 3. Tài khoản test
- Khai báo trong `.env` (`ECOM_USERNAME`, `ECOM_PASSWORD`); `.env.example` chỉ là mẫu, **không commit `.env`**.
- Test cần tài khoản phải tự đăng nhập/đăng xuất, không phụ thuộc trạng thái của test khác (xem [auth.md](./auth.md)).
- Đăng ký mới trên DEV cần link đặt mật khẩu gửi qua email ([auth.md](./auth.md)); dự án chưa có hộp thư test → TC đăng ký đánh dấu **BLOCKED** cho tới khi có email test được cung cấp.

## 4. Dữ liệu sản phẩm
- Shop: 10 sản phẩm số (virtual, simple), 3 danh mục — Chứng chỉ (6), Playwright (3), Công cụ (1) ([docs/README.md](./README.md)); số lượng có thể đổi → chỉ dùng làm tham chiếu.
- SP mẫu đang dùng: `ISTQB Foundation Tiếng Việt` — `/product/istqb-foundation-tieng-viet/`, SKU `COURSE-01` ([test-cases/product.md](../test-cases/product.md)).
- Không thêm/sửa/xoá sản phẩm trên PROD; trên DEV chỉ khi TC yêu cầu và có ghi chú dọn dẹp.
- Không giả định tồn kho/biến thể: SP là `simple`, số lượng do form quyết định.

## 5. Giỏ hàng & đơn hàng
- Giỏ lưu theo session/cookie → mỗi test dùng browser context mới để có giỏ trống (mặc định của Playwright: context mới mỗi test).
- Thêm SP nhanh: `a.add_to_cart_button.ajax_add_to_cart` hoặc `/?add-to-cart=<product_id>` ([cart.md](./cart.md)).
- Đơn hàng/thanh toán chỉ tạo trên DEV; dùng dữ liệu dễ nhận biết là dữ liệu test (email/ghi chú), ghi lại mã đơn trong báo cáo để dọn dẹp.
- `/checkout/` khi giỏ trống bị đưa về `/cart/` ([checkout.md](./checkout.md)) — không dùng làm điều kiện precondition ngầm.

## 6. Dữ liệu dùng chung
- Chỉ dùng chung dữ liệu **read-only** (sản phẩm, bài blog, danh mục); không dùng chung tài khoản/giỏ/đơn giữa các test chạy song song.
- Nếu một test cần dữ liệu do test khác tạo → coi là dependency: ghi rõ trong Preconditions và chuyển sang tạo lại dữ liệu trong chính test đó.

## 7. Chạy parallel & tránh xung đột
- `fullyParallel: true` trong `playwright.config.ts` → mỗi test tự sinh dữ liệu riêng, thêm hậu tố duy nhất (vd timestamp) cho email/tên/ghi chú để tránh trùng.
- Không dựa vào thứ tự chạy. Test buộc thao tác trên cùng một tài khoản: ghi rõ trong TC và dùng `test.describe.configure({ mode: 'serial' })` trong phạm vi hẹp, kèm lý do.
- Test read-only có thể chạy song song tự do; test tạo dữ liệu hạn chế chạy trùng trên cùng đối tượng (cùng SP, cùng tài khoản).

## 8. Cleanup & khi test FAIL giữa chừng
- Dọn dẹp sau khi chạy: xoá review/đơn/tài khoản test đã tạo nếu site cho phép; nếu không xoá được → ghi rõ trong TC/báo cáo.
- Dùng `test.afterEach` hoặc `try…finally` để cleanup phần dữ liệu đã tạo; không chạy cleanup khi test chưa tạo dữ liệu.
- Test FAIL giữa chừng: giữ nguyên bằng chứng trong `test-results/`, liệt kê dữ liệu còn sót trong báo cáo để người phụ trách dọn thủ công.
- Không chạy lệnh xoá hàng loạt trên site; không xoá dữ liệu không do mình tạo.

## 9. Chưa xác minh (cần xác nhận)
- Chưa có tài khoản test nào được cấu hình trong repo (`.env` chưa có giá trị) → test cần đăng nhập sẽ **BLOCKED**.
- Chưa có cơ chế dọn dữ liệu tự động (API reset/xoá đơn) trong dự án.
- Chưa xác minh quyền của tài khoản test trên DEV (tạo đơn, gửi review, sửa hồ sơ).
