# AGENTS.md — QA Agent (E-commerce)

Hướng dẫn nhanh cho AI agent khi làm việc trong dự án này.

## Dự án
- Loại: Kiểm thử tự động (QA) cho website **E-commerce**.
- Phạm vi: UI/E2E — đăng ký/đăng nhập, tìm kiếm, giỏ hàng, thanh toán, đơn hàng.
- Công cụ: Playwright + TypeScript (`@playwright/test`).

## Môi trường (liên kết dự án)

| Môi trường | URL | Ghi chú |
| --- | --- | --- |
| Dev | <https://ecom-dev.thuchanhtest.com/> | Phát triển / kiểm thử |
| Prod | <https://ecom.thuchanhtest.com/> | Production (live) |
- Quy tắc viết TC: docs\quy-tac-tc.md

## Quy ước
- Test đặt trong `tests/`, tên file `<feature>.spec.ts`.
- Page Object trong `tests/pages/`, helper trong `tests/utils/`.
- Chọn `baseURL` theo môi trường (`ENV=dev|prod`), không hardcode URL trong test.
- Selector ưu tiên: `getByRole` > `getByLabel`/`getByPlaceholder` > `data-testid`; tránh XPath/CSS dễ vỡ.
- Không lưu credential thật trong code — dùng biến môi trường (`.env`).
- Mỗi test độc lập, không phụ thuộc thứ tự chạy.
- Test case (TC) viết dạng bảng markdown `| ID | Tiêu đề | Steps | Expected |`, lưu tại `test-cases/<module>.md` — quy tắc: [docs/quy-tac-tc.md](./docs/quy-tac-tc.md).

### Feedback loop
- Khi user điều chỉnh lại yêu cầu/cách làm, chủ động rút ra kinh nghiệm và đề xuất thêm mới hoặc chỉnh sửa quy ước trong `AGENTS.md`.

## Docs (tài liệu module)
Mục lục tổng: [docs/README.md](./docs/README.md) — mỗi module 1 file (40–60 dòng, có Mục lục riêng).

- [Trang chủ](./docs/home.md) · [Đăng nhập/Đăng ký](./docs/auth.md) · [Shop](./docs/shop.md) · [Chi tiết SP](./docs/product.md) · [Giỏ hàng](./docs/cart.md) · [Thanh toán](./docs/checkout.md) · [Tìm kiếm](./docs/search.md) · [Blog](./docs/blog.md)

## Test cases
Thư mục `test-cases/` — mỗi module 1 file markdown, cùng tên với docs module:

- [Product](./test-cases/product.md) (TC-PROD-01 → TC-PROD-24)

## Lệnh thường dùng

| Lệnh | Mô tả |
| --- | --- |
| `npx playwright test` | Chạy toàn bộ test |
| `npx playwright test --ui` | Chạy ở chế độ UI |
| `npx playwright test tests/<file>.spec.ts` | Chạy 1 file test |
| `npx playwright show-report` | Xem báo cáo HTML |

## Trước khi báo hoàn thành
- Chạy test liên quan (hoặc `npx playwright test`) và đảm bảo pass.
- Không commit `test-results/`, `playwright-report/`, `.env`.
