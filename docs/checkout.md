# Thanh toán (Checkout)

> [← Docs index](./README.md) · Liên kết từ [AGENTS.md](../AGENTS.md) · URL: `/checkout/`

## Mục lục
- [1. Tổng quan](#1-tổng-quan)
- [2. Hành vi khi giỏ trống](#2-hành-vi-khi-giỏ-trống)
- [3. Luồng thanh toán](#3-luồng-thanh-toán)
- [4. Thành phần form](#4-thành-phần-form)
- [5. Selector gợi ý](#5-selector-gợi-ý)
- [6. Ghi chú test](#6-ghi-chú-test)

## 1. Tổng quan
Checkout theo chuẩn WooCommerce: nhập thông tin thanh toán → đặt hàng → trang cảm ơn.
Sản phẩm trong shop là **sản phẩm số (virtual)** nên không phát sinh vận chuyển.

## 2. Hành vi khi giỏ trống
Quan sát thực tế: truy cập `/checkout/` khi giỏ trống bị đưa về `/cart/`
(nội dung hiển thị "Your cart is currently empty!").

## 3. Luồng thanh toán
1. Mở `/shop/` → "Add to cart" 1 sản phẩm.
2. Vào `/cart/` → kiểm tra giỏ → "Proceed to checkout".
3. Điền form billing → chọn phương thức thanh toán → đặt hàng.
4. Xác nhận trang đơn hàng thành công (order received).

## 4. Thành phần form
*(Suy ra theo chuẩn WooCommerce — cần xác nhận khi giỏ có SP)*
| Khu vực | Nội dung | Selector |
| --- | --- | --- |
| Billing | Họ, tên, quốc gia, địa chỉ, email, SĐT | `#billing_*` |
| Đặt hàng | Nút "Place order" | `#place_order` |
| Thông báo | Lỗi/validate | `.woocommerce-error`, `.woocommerce-notices-wrapper` |

## 5. Selector gợi ý
- `page.getByRole('button', { name: /Proceed to checkout/i })`.
- `page.getByRole('button', { name: /Place order/i })`.
- (Chỉ có sau khi giỏ có SP — kiểm tra thực tế khi test.)

## 6. Ghi chú test
- Cần đăng nhập hoặc guest tuỳ cấu hình; kiểm tra ở lần chạy thật.
- Assert sau khi đặt hàng: URL chứa `order-received`, thông báo thành công.
- Không để lại dữ liệu rác: mỗi test dùng context mới / giỏ sạch.
