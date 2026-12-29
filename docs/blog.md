# Blog

> [← Docs index](./README.md) · Liên kết từ [AGENTS.md](../AGENTS.md) · URL: `/blog/`

## Mục lục
- [1. Tổng quan](#1-tổng-quan)
- [2. Danh sách bài viết](#2-danh-sách-bài-viết)
- [3. Trang bài viết](#3-trang-bài-viết)
- [4. Liên kết liên quan](#4-liên-kết-liên-quan)
- [5. Selector gợi ý](#5-selector-gợi-ý)
- [6. Ghi chú test](#6-ghi-chú-test)

## 1. Tổng quan
Blog nội dung kiến thức QA/Testing (WordPress posts), 7 bài, đăng 25/12/2026.
Menu "Blog" ở header → `/blog/`.

## 2. Danh sách bài viết
| Slug | Chủ đề |
| --- | --- |
| `playwright-cho-qa-viet-test-dau-tien` | Playwright cho QA |
| `bdd-la-gi-viet-test-case-bang-gherkin` | BDD / Gherkin |
| `api-testing-la-gi-checklist-tu-a-den-z` | API Testing |
| `cach-viet-bug-report-chuan` | Viết bug report |
| `smoke-sanity-regression-test-khac-nhau` | Smoke/Sanity/Regression |
| `ky-thuat-thiet-ke-test-case-kinh-dien` | Kỹ thuật thiết kế test case |
| `istqb-la-gi-lo-trinh-chung-chi-cho-tester` | Lộ trình ISTQB |

URL bài viết: `https://ecom-dev.thuchanhtest.com/<slug>/`.

## 3. Trang bài viết
- Hiển thị tiêu đề, ngày đăng, nội dung; phần bình luận (nếu bật).
- Liên kết nội bộ tới các khoá học/sản phẩm liên quan.

## 4. Liên kết liên quan
- Từ blog có thể điều hướng sang Shop/khóa học; kiểm tra link nội bộ không gãy.

## 5. Selector gợi ý
- `page.getByRole('link', { name: /Blog/i })` trên header.
- `page.locator('article')` để đếm danh sách bài trên `/blog/`.
- `page.getByRole('heading', { name: ... })` cho tiêu đề bài.

## 6. Ghi chú test
- Slug bài viết có thể đổi khi biên tập → ưu tiên đi từ `/blog/` thay vì hardcode.
- Kiểm tra 7 bài hiển thị, ngày đăng, link "Read more" (nếu có).
