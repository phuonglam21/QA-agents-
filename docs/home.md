# Trang chủ & Điều hướng

> [← Docs index](./README.md) · Liên kết từ [AGENTS.md](../AGENTS.md) · URL: `/` (https://ecom-dev.thuchanhtest.com/)

## Mục lục
- [1. Tổng quan](#1-tổng-quan)
- [2. Header & Menu](#2-header--menu)
- [3. Nội dung trang chủ](#3-nội-dung-trang-chủ)
- [4. Mini-cart & Tìm kiếm](#4-mini-cart--tìm-kiếm)
- [5. Selector gợi ý](#5-selector-gợi-ý)
- [6. Ghi chú test](#6-ghi-chú-test)

## 1. Tổng quan
Trang chủ `/` chính là **trang Shop**: hiển thị toàn bộ 10 sản phẩm dạng lưới, có sắp xếp.
Tiêu đề site: "E-Commerce (DEV) – Khoá học QA & Testing".

## 2. Header & Menu
| Menu | URL |
| --- | --- |
| Shop | `/` |
| Blog | `/blog/` |
| Chứng chỉ | `/product-category/chung-chi/` |
| Playwright | `/product-category/playwright/` |
| Công cụ | `/product-category/cong-cu/` |
| My Account | `/my-account/` |
| Your Cart (mini-cart) | `/cart/` |

## 3. Nội dung trang chủ
- Lưới sản phẩm: `.products.columns-4`, mỗi thẻ `li.product.type-product`.
- Sắp xếp: dropdown `.woocommerce-ordering` (popularity, rating, latest, price asc/desc).
- Kết quả: `.woocommerce-result-count` ("Showing all 10 results").

## 4. Mini-cart & Tìm kiếm
- Mini-cart header: `.cart-contents`, badge số lượng `.cart-count` (mặc định "0 Your Cart").
- Form tìm kiếm: `.woocommerce-product-search` → `input[name="s"]` (placeholder "Search products…").

## 5. Selector gợi ý
- Menu: `getByRole('link', { name: 'Shop' | 'Blog' | 'Chứng chỉ' | 'Playwright' | 'Công cụ' | 'My Account' })`.
- Add to cart nhanh: `a.add_to_cart_button.ajax_add_to_cart` (AJAX, cập nhật mini-cart).
- Footer: text "© 2026 E-Commerce (DEV). Proudly powered by Botiga".

## 6. Ghi chú test
- Trang chủ = Shop nên test điều hướng/trang chủ dùng cùng dữ liệu `/shop/`.
- Sau khi Add to cart (AJAX), kiểm tra `.cart-count` tăng.
