# Shop & Danh mục sản phẩm

> [← Docs index](./README.md) · Liên kết từ [AGENTS.md](../AGENTS.md) · URL: `/shop/`, `/product-category/<slug>/`

## Mục lục
- [1. Tổng quan](#1-tổng-quan)
- [2. Danh mục](#2-danh-mục)
- [3. Thẻ sản phẩm](#3-thẻ-sản-phẩm)
- [4. Sắp xếp & đếm](#4-sắp-xếp--đếm)
- [5. Selector gợi ý](#5-selector-gợi-ý)
- [6. Ghi chú test](#6-ghi-chú-test)

## 1. Tổng quan
`/shop/` (và trang chủ `/`) liệt kê 10 sản phẩm dạng lưới 4 cột (sản phẩm số - virtual).
Tiêu đề trang: `h1.woocommerce-products-header__title` = "Shop".

## 2. Danh mục
| Danh mục | URL | Số SP |
| --- | --- | --- |
| Chứng chỉ | `/product-category/chung-chi/` | 6 |
| Playwright | `/product-category/playwright/` | 3 |
| Công cụ | `/product-category/cong-cu/` | 1 |

Breadcrumb trên trang danh mục: "Home / <Tên danh mục>".

## 3. Thẻ sản phẩm
- Container: `li.product` (class `type-product ... sale`).
- Tên: link `a.botiga-wc-loop-product__title` / `.woocommerce-loop-product__title`.
- Giá: `.price` (có giá gốc gạch ngang + giá hiện tại khi sale).
- Nút mua: `a.add_to_cart_button.ajax_add_to_cart` (text "Add to cart") — AJAX, không rời trang.

## 4. Sắp xếp & đếm
- Dropdown: `.woocommerce-ordering` (Default, popularity, average rating, latest, price ↑/↓).
- Số kết quả: `.woocommerce-result-count` ("Showing all N results").

## 5. Selector gợi ý
- `page.locator('li.product')` để đếm sản phẩm, `page.locator('.products.columns-4')`.
- `page.getByRole('link', { name: 'Chứng chỉ' })` để mở danh mục.
- `page.locator('li.product a.add_to_cart_button')` để thêm nhanh vào giỏ.

## 6. Ghi chú test
- Đếm SP theo danh mục: dữ liệu có thể đổi → ưu tiên assert theo dữ liệu thực tế.
- Kiểm tra sort giá tăng/giảm và "Add to cart" → `.cart-count` tăng ở header.
