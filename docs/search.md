# Tìm kiếm

> [← Docs index](./README.md) · Liên kết từ [AGENTS.md](../AGENTS.md) · URL: `/?s=<keyword>`

## Mục lục
- [1. Tổng quan](#1-tổng-quan)
- [2. Form tìm kiếm](#2-form-tìm-kiếm)
- [3. Trang kết quả](#3-trang-kết-quả)
- [4. Ví dụ](#4-ví-dụ)
- [5. Selector gợi ý](#5-selector-gợi-ý)
- [6. Ghi chú test](#6-ghi-chú-test)

## 1. Tổng quan
WooCommerce product search trên toàn site: tìm cả **sản phẩm** và **bài blog**.
URL kết quả: `https://ecom-dev.thuchanhtest.com/?s=<keyword>`.

## 2. Form tìm kiếm
- Xuất hiện ở header (mọi trang) và sidebar.
- Input: `input[name="s"]`, placeholder "Search products…".
- Selector form: `.woocommerce-product-search` (id dạng `woocommerce-product-search-field-*`).

## 3. Trang kết quả
- Tiêu đề: "Search Results for: <keyword>".
- Liệt kê lẫn lộn kết quả sản phẩm + bài viết, kèm ngày đăng (vd December 25, 2026).
- Không có kết quả → thông báo "Nothing Found" (mặc định WordPress/WooCommerce).

## 4. Ví dụ
- `/?s=playwright` → trả về 3 khoá học Playwright + các bài blog liên quan
  (Playwright cho QA, BDD, API Testing).
- `/?s=istqb` → các khoá ISTQB + bài blog ISTQB.

## 5. Selector gợi ý
- `page.locator('input[name="s"]')` → `fill('playwright')` → `press('Enter')`.
- `page.getByRole('heading', { name: /Search Results for/ })`.
- `page.locator('a.botiga-wc-loop-product__title')` cho SP khớp.

## 6. Ghi chú test
- Keyword tiếng Việt có dấu / không dấu cho kết quả khác nhau — lưu ý khi assert.
- Test không kết quả: `/?s=zzzz-no-match`.
- Điền rỗng rồi Enter để kiểm tra hành vi mặc định.
- Kiểm tra ô tìm kiếm hoạt động ở cả header và sidebar.
