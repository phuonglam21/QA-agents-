# Chi tiết sản phẩm

> [← Docs index](./README.md) · Liên kết từ [AGENTS.md](../AGENTS.md) · URL: `/product/<slug>/`

## Mục lục
- [1. Tổng quan](#1-tổng-quan)
- [2. URL ví dụ](#2-url-ví-dụ)
- [3. Thành phần UI](#3-thành-phần-ui)
- [4. Tab Description / Reviews](#4-tab-description--reviews)
- [5. Selector gợi ý](#5-selector-gợi-ý)
- [6. Ghi chú test](#6-ghi-chú-test)

## 1. Tổng quan
Trang chi tiết 1 sản phẩm số (virtual, product-type-simple), thường đang sale.
Breadcrumb: "Home / <Danh mục>".

## 2. URL ví dụ
- `/product/istqb-foundation-tieng-viet/`
- `/product/fullstack-automation-qa-voi-playwright-typescript/`

## 3. Thành phần UI
| Thành phần | Mô tả / Selector |
| --- | --- |
| Tên SP | `h1.product_title.entry-title` |
| Giá | `.price` (giá gốc gạch + giá hiện tại) |
| SKU | text "SKU: COURSE-01" |
| Số lượng | `.quantity`, nút `.botiga-quantity-minus` / `.botiga-quantity-plus`, input `name="quantity"` |
| Nút mua | `button.single_add_to_cart_button` (text "Add to cart") |
| Danh mục | link category (vd "Chứng chỉ") |

## 4. Tab Description / Reviews
- Tab `.wc-tabs`: **Description** và **Reviews (N)**.
- Description: nội dung khoá học, link (Udemy, Video giới thiệu, Diễn đàn).
- Reviews: "There are no reviews yet." + form gửi review (rating, bình luận, Name, Email).

## 5. Selector gợi ý
- `page.getByRole('heading', { level: 1 })` cho tên SP.
- `page.getByRole('button', { name: 'Add to cart' })` (scope trong `form.cart`).
- `page.getByRole('tab', { name: /Reviews/ })`.

## 6. Ghi chú test
- Nút "Add to cart" xuất hiện cả ở SP liên quan → scope theo `form.cart`.
- Sản phẩm số không cần shipping; kiểm tra giá sale = giá hiện tại.
- Related products ở cuối trang (`.related.products`).
