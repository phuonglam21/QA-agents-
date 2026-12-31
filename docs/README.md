# Docs — Tài liệu module E-commerce (DEV)

Khám phá website **https://ecom-dev.thuchanhtest.com/** (WordPress + WooCommerce, theme Botiga).
Mỗi module là 1 file ngắn (40–60 dòng), có **Mục lục** riêng và được liên kết từ [AGENTS.md](../AGENTS.md).

## Mục lục (danh sách module)
| Module | File | URL chính |
| --- | --- | --- |
| Trang chủ & Điều hướng | [home.md](./home.md) | `/` |
| Đăng nhập / Đăng ký | [auth.md](./auth.md) | `/my-account/` |
| Shop & Danh mục | [shop.md](./shop.md) | `/shop/`, `/product-category/*` |
| Chi tiết sản phẩm | [product.md](./product.md) | `/product/<slug>/` |
| Giỏ hàng & Mini-cart | [cart.md](./cart.md) | `/cart/` |
| Thanh toán | [checkout.md](./checkout.md) | `/checkout/` |
| Tìm kiếm | [search.md](./search.md) | `/?s=<keyword>` |
| Blog | [blog.md](./blog.md) | `/blog/` |

## Thông tin nền tảng
| Hạng mục | Giá trị |
| --- | --- |
| Nền tảng | WordPress + WooCommerce (theme Botiga 2.5.1) |
| Trang chủ | `/` = danh sách Shop (10 sản phẩm) |
| Danh mục SP | Chứng chỉ (6), Playwright (3), Công cụ (1) |
| Loại sản phẩm | Sản phẩm số (virtual, simple), đều đang sale |
| Blog | 7 bài viết (đăng 25/12/2026) |
| Giỏ hàng | Mini-cart ở header + trang `/cart/` |
| Tài khoản | `/my-account/` (Login + Register) |
| Checkout | `/checkout/` (redirect `/cart/` khi giỏ trống) |

## Selector dùng chung (toàn site)
| Thành phần | Selector gợi ý |
| --- | --- |
| Menu điều hướng | `.botiga-dropdown-link` (Shop, Blog, Chứng chỉ, Playwright, Công cụ, My Account) |
| Mini-cart | `.cart-contents`, `.cart-count`, `.widget_shopping_cart_content` |
| Form tìm kiếm | `.woocommerce-product-search` → `input[name="s"]` |
| Thông báo | `.woocommerce-notices-wrapper` |

## Quy tắc & hướng dẫn làm việc (không phải module)
| Tài liệu | Nội dung |
| --- | --- |
| [quy-tac-tc.md](./quy-tac-tc.md) | Quy tắc viết & quản lý test case trong `test-cases/<module>.md` |
| [quy-tac-du-lieu-test.md](./quy-tac-du-lieu-test.md) | Quản lý dữ liệu kiểm thử: tài khoản, SP, giỏ/đơn, parallel, cleanup |
| [quy-tac-thuc-thi-va-bao-cao.md](./quy-tac-thuc-thi-va-bao-cao.md) | Cài đặt & lệnh chạy, trạng thái thực thi, phân loại nguyên nhân, bằng chứng, báo cáo, feedback loop |

## Quy ước viết docs
- File module (`docs/<module>.md`) ≤ 60 dòng, mở đầu bằng **Mục lục** có anchor `#...` (tài liệu quy tắc ở trên có thể dài hơn nếu cần đủ thông tin).
- Ghi URL, thành phần UI, selector ưu tiên (`getByRole`/`getByLabel`) và luồng test.
- Phát hiện module mới → thêm `docs/<module>.md` + link tại đây và trong `AGENTS.md`.
- Không hardcode dữ liệu thay đổi được (giá, số lượng SP) — chỉ ghi tham chiếu.
