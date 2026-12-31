# AGENTS.md — QA E-commerce (WordPress + WooCommerce, theme Botiga)

## Project Context (Tổng quan dự án)
- Dự án **QA website E-commerce**: tài liệu hóa module → viết test case → tự động hóa UI/E2E bằng **Playwright + TypeScript** (`@playwright/test`); môi trường chính là **DEV**.
- Phạm vi 8 module: Trang chủ & Điều hướng, Đăng nhập/Đăng ký, Shop & Danh mục, Chi tiết sản phẩm, Giỏ hàng & Mini-cart, Thanh toán, Tìm kiếm, Blog — mục lục: [docs/README.md](./docs/README.md).
- Tài liệu module: [home](./docs/home.md) · [auth](./docs/auth.md) · [shop](./docs/shop.md) · [product](./docs/product.md) · [cart](./docs/cart.md) · [checkout](./docs/checkout.md) · [search](./docs/search.md) · [blog](./docs/blog.md)

## Environment Configuration (Môi trường)
| Môi trường | ENV | URL | Ghi chú |
| --- | --- | --- | --- |
| Dev *(mặc định)* | `dev` | <https://ecom-dev.thuchanhtest.com/> | Môi trường kiểm thử chính |
| Prod | `prod` | <https://ecom.thuchanhtest.com/> | Production (live) — **chỉ read-only** (xem *Production Safety*) |

- `playwright.config.ts` nạp `.env` (dotenv), chọn `baseURL` theo `ENV` (`dev` mặc định | `prod`), ghi đè được bằng `BASE_URL`.
- Lệnh: `npm test` (DEV) · `npm run test:prod` · `npm run test:ui` · `npm run test:headed` · `npm run report` · `npm run typecheck` — cài đặt & lệnh chi tiết: [quy-tac-thuc-thi-va-bao-cao.md](./docs/quy-tac-thuc-thi-va-bao-cao.md).

## Project Structure (Cấu trúc thư mục)
```text
qa-agent/
├── AGENTS.md              # hướng dẫn cho agent (file này)
├── docs/                  # tài liệu module (README.md) + quy-tac-tc.md, quy-tac-du-lieu-test.md, quy-tac-thuc-thi-va-bao-cao.md
├── test-cases/            # test case markdown theo module: <module>.md
├── tests/                 # Playwright specs: <feature>.spec.ts
│   ├── pages/             # Page Object
│   └── utils/             # helper dùng chung
├── playwright.config.ts   # ENV=dev|prod → baseURL, reporter, chặn PROD theo tag
├── tsconfig.json          # cấu hình TypeScript cho tests
├── .env.example           # mẫu biến môi trường (copy → .env, KHÔNG commit)
└── package.json           # scripts: test, test:prod, test:ui, report, typecheck
```

## General Rules (Quy tắc)
- Test trong `tests/<feature>.spec.ts`; Page Object `tests/pages/`; helper `tests/utils/`.
- Chọn `baseURL` theo môi trường (`ENV=dev|prod`); không hardcode URL, credential thật (dùng `.env`) hay dữ liệu động (giá, số SP, slug — đọc từ trang lúc chạy).
- Selector ưu tiên: `getByRole` > `getByLabel`/`getByPlaceholder` > `data-testid`; tránh XPath/CSS dễ vỡ.
- Mỗi test độc lập, không phụ thuộc thứ tự chạy; gắn tag `@readonly` (chỉ đọc/điều hướng) hoặc `@mutating` (tạo/sửa dữ liệu) vào tiêu đề test.
- TC là bảng markdown tại `test-cases/<module>.md` ([product.md](./test-cases/product.md): TC-PROD-01 → 24 · [auth.md](./test-cases/auth.md): TC-AUTH-01 → 24) — quy tắc: [quy-tac-tc.md](./docs/quy-tac-tc.md) · dữ liệu test: [quy-tac-du-lieu-test.md](./docs/quy-tac-du-lieu-test.md).
- Thiếu thông tin nghiệp vụ → hỏi lại hoặc ghi "chưa xác minh", **không tự tạo business rule**; mâu thuẫn docs ↔ website ↔ TC → báo cáo, không tự sửa.

## Agent Workflow (Quy trình làm việc của Agent)
1. Đọc yêu cầu người dùng → xác định đầu ra cần giao.
2. Xác định module liên quan ([docs/README.md](./docs/README.md)).
3. Đọc tài liệu nghiệp vụ `docs/<module>.md` + quy tắc liên quan — **bắt buộc**.
4. Đọc test case hiện có `test-cases/<module>.md` — **bắt buộc**, để không trùng ID/nội dung.
5. Phân tích requirement → liệt kê tình huống kiểm thử (happy path, validation/bắt buộc, biên, lỗi).
6. Thiết kế/cập nhật test case → kiểm tra automation hiện có → viết/cập nhật Playwright test.
7. Chạy trên **DEV** → phân tích kết quả (trạng thái + phân loại nguyên nhân) → thu thập bằng chứng nếu FAIL.
8. Báo cáo: việc đã làm, kết quả thực tế, bằng chứng, rủi ro & câu hỏi còn mở.

## Production Safety (An toàn môi trường DEV và PROD)
- **DEV (mặc định)**: được phép tạo dữ liệu test trong phạm vi dự án; **PROD chỉ read-only**: không đăng ký tài khoản, không tạo đơn/thanh toán, không thay đổi dữ liệu sản phẩm hay cấu hình, không chạy test có side effect khi chưa được xác nhận.
- Cơ chế thực thi: khi `ENV=prod`, `playwright.config.ts` chỉ chạy test có tag `@readonly` trong tiêu đề (`grep`) → test `@mutating` bị chặn.
- Vượt chặn chỉ khi được người phụ trách xác nhận và đặt `ALLOW_PROD_MUTATION=true`; không tự đổi cấu hình PROD (URL, flag, credential).
- Không xoá/thay đổi dữ liệu có thể ảnh hưởng người dùng thật.

## Completion Criteria (Trước khi báo hoàn thành)
- Chạy `npm run typecheck` và test liên quan (hoặc `npm test` — **DEV**) — đảm bảo pass.
- Chỉ báo PASS cho test đã thực sự chạy và đạt Expected Result; còn lại ghi BLOCKED/NOT RUN/SKIPPED kèm lý do.
- FAIL phải có bằng chứng (`test-results/`, `playwright-report/`) + phân loại nguyên nhân; không commit `test-results/`, `playwright-report/`, `.env`.
