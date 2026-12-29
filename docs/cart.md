# Giỏ hàng & Mini-cart

> [← Docs index](./README.md) · Liên kết từ [AGENTS.md](../AGENTS.md) · URL: `/cart/`

## Mục lục
- [1. Tổng quan](#1-tổng-quan)
- [2. Giỏ trống](#2-giỏ-trống)
- [3. Giỏ có sản phẩm](#3-giỏ-có-sản-phẩm)
- [4. Mini-cart header](#4-mini-cart-header)
- [5. Selector gợi ý](#5-selector-gợi-ý)
- [6. Ghi chú test](#6-ghi-chú-test)

## 1. Tổng quan
Trang `/cart/` quản lý giỏ; mini-cart nằm ở header mọi trang (`.widget_shopping_cart_content`).
Thêm SP: nút AJAX `add_to_cart_button` hoặc URL `/?add-to-cart=<product_id>`.

## 2. Giỏ trống
- Hiển thị: "Your cart is currently empty!".
- Nút "Browse store" → dẫn về `/shop/`.
- Mini-cart header: "0 Your Cart", badge `.cart-count` = 0.

## 3. Giỏ có sản phẩm
Bảng sản phẩm (WooCommerce): ảnh, tên, đơn giá, số lượng, thành tiền, nút xoá.
- Cập nhật số lượng: nút "Update cart".
- Coupon: ô nhập mã coupon + nút "Apply coupon".
- Tổng tiền: `.cart_totals` (Subtotal, Total).
- Nút "Proceed to checkout" → `/checkout/`.

## 4. Mini-cart header
- Link: `a.cart-contents` (chứa `.cart-count`), click mở `/cart/`.
- Nội dung động: `.widget_shopping_cart_content` (cập nhật qua AJAX).

## 5. Selector gợi ý
- `page.getByText('Your cart is currently empty!')`.
- `page.getByRole('link', { name: 'Browse store' })`.
- `page.locator('.cart-count')` để đọc số lượng giỏ.

## 6. Ghi chú test
- Test giỏ trống nên chạy với browser context mới (không có cookie/session).
- Sau Add to cart, chờ mini-cart cập nhật rồi assert `.cart-count`.
- Kiểm tra tổng tiền khớp giá SP × số lượng.
