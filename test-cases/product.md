# Test Cases — Chi tiết sản phẩm (Product Detail)

> Module: [docs/product.md](../docs/product.md) · Quy tắc viết TC: [docs/quy-tac-tc.md](../docs/quy-tac-tc.md)
> Môi trường: **DEV** — <https://ecom-dev.thuchanhtest.com/> · URL: `/product/<slug>/`
> SP mẫu: **ISTQB Foundation Tiếng Việt** — `/product/istqb-foundation-tieng-viet/` (SKU `COURSE-01`, danh mục `Chứng chỉ`, giá gốc `$24.00` → giá sale `$11.00`)

## Mục lục
- [1. Phạm vi & điều kiện chung](#1-phạm-vi--điều-kiện-chung)
- [2. Nhóm A — Hiển thị thông tin sản phẩm](#2-nhóm-a--hiển-thị-thông-tin-sản-phẩm)
- [3. Nhóm B — Số lượng & thêm vào giỏ](#3-nhóm-b--số-lượng--thêm-vào-giỏ)
- [4. Nhóm C — Tab Description / Reviews](#4-nhóm-c--tab-description--reviews)
- [5. Nhóm D — Sản phẩm liên quan & điều hướng](#5-nhóm-d--sản-phẩm-liên-quan--điều-hướng)
- [6. Nhóm E — Trường hợp lỗi](#6-nhóm-e--trường-hợp-lỗi)
- [7. Ghi chú](#7-ghi-chú)

## 1. Phạm vi & điều kiện chung
- Đối tượng test: trang chi tiết sản phẩm `/product/<slug>/` (sản phẩm số, `virtual`, `product-type-simple`, đang sale).
- Điều kiện mặc định: mở trình duyệt với **phiên mới (giỏ trống)** trừ khi TC ghi khác.
- Dữ liệu giá/số lượng có thể thay đổi theo cấu hình shop — assert theo giá trị hiển thị thực tế của SP mẫu tại thời điểm chạy.
- Mỗi TC độc lập, không phụ thuộc thứ tự chạy.

## 2. Nhóm A — Hiển thị thông tin sản phẩm

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-PROD-01 | Mở trang chi tiết SP từ danh sách Shop | 1. Mở `/` (Shop).<br>2. Click tên SP "ISTQB Foundation Tiếng Việt". | Điều hướng tới `/product/istqb-foundation-tieng-viet/`, HTTP 200.<br>Hiển thị: H1 "ISTQB Foundation Tiếng Việt", ảnh SP (alt = tên SP), badge "Sale!", mô tả ngắn, khối số lượng + nút "Add to cart". |
| TC-PROD-02 | Giá sale hiển thị giá gốc gạch ngang và giá hiện tại | 1. Mở `/product/istqb-foundation-tieng-viet/`.<br>2. Quan sát khối giá trong vùng tóm tắt SP. | Giá gốc `$24.00` hiển thị gạch ngang (`del`), giá hiện tại `$11.00` (`ins`); giá hiện tại < giá gốc.<br>Screen-reader text: "Original price was: $24.00." và "Current price is: $11.00.". |
| TC-PROD-03 | Meta sản phẩm hiển thị đúng SKU và danh mục | 1. Mở trang chi tiết SP.<br>2. Quan sát khối meta dưới nút "Add to cart". | Hiển thị "SKU: COURSE-01".<br>Hiển thị "Category: Chứng chỉ" — "Chứng chỉ" là link tới `/product-category/chung-chi/`. |
| TC-PROD-04 | Breadcrumb hiển thị đúng và điều hướng về danh mục | 1. Mở trang chi tiết SP.<br>2. Quan sát breadcrumb phía trên tiêu đề SP.<br>3. Click "Chứng chỉ" trên breadcrumb. | Breadcrumb hiển thị "Home / Chứng chỉ".<br>Sau khi click: tới `/product-category/chung-chi/` (HTTP 200), danh sách SP của danh mục có SP hiện tại. |
| TC-PROD-05 | Tiêu đề trang (title tag) đúng định dạng SEO | 1. Mở trang chi tiết SP.<br>2. Đọc tiêu đề tab trình duyệt (`document.title`). | Tiêu đề là "ISTQB Foundation Tiếng Việt – E-Commerce (DEV)" (tên SP + tên site, phân tách bằng dấu –). |

## 3. Nhóm B — Số lượng & thêm vào giỏ

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-PROD-06 | Số lượng mặc định là 1 và nút +/- thay đổi số lượng | 1. Mở trang chi tiết SP.<br>2. Đọc giá trị ô số lượng.<br>3. Click nút "+" 1 lần.<br>4. Click nút "-" 1 lần. | Mặc định: số lượng = 1.<br>Sau "+": số lượng = 2.<br>Sau "-": số lượng = 1. |
| TC-PROD-07 | Không cho giảm số lượng xuống dưới 1 | 1. Mở trang chi tiết SP (số lượng đang = 1).<br>2. Click nút "-" 3 lần. | Số lượng giữ nguyên = 1, không hiển thị 0 hoặc số âm. |
| TC-PROD-08 | Chặn số lượng = 0 khi bấm Add to cart | 1. Mở trang chi tiết SP.<br>2. Nhập "0" vào ô số lượng.<br>3. Click "Add to cart". | Form không được gửi: trình duyệt hiển thị thông báo validation "Value must be greater than or equal to 1.".<br>Không xuất hiện thông báo thêm vào giỏ, badge giỏ không đổi, vẫn ở trang SP. |
| TC-PROD-09 | Ô số lượng không nhận ký tự chữ | 1. Mở trang chi tiết SP (số lượng = 1).<br>2. Gõ "abc" vào ô số lượng. | Ô số lượng không hiển thị ký tự chữ; giá trị vẫn là 1. |
| TC-PROD-10 | Add to cart với số lượng mặc định (1) | Điều kiện: giỏ trống.<br>1. Mở trang chi tiết SP.<br>2. Click "Add to cart". | Trang reload và vẫn ở URL SP.<br>Thông báo `.woocommerce-message`: “ISTQB Foundation Tiếng Việt” has been added to your cart. kèm link "View cart".<br>Badge giỏ `.cart-count` = 1. |
| TC-PROD-11 | Add to cart với số lượng lớn hơn 1 | Điều kiện: giỏ trống.<br>1. Mở trang chi tiết SP.<br>2. Nhập số lượng = 2.<br>3. Click "Add to cart". | Thông báo: 2 × “ISTQB Foundation Tiếng Việt” have been added to your cart. kèm link "View cart".<br>Badge giỏ `.cart-count` = 2. |
| TC-PROD-12 | Thêm cùng một SP nhiều lần thì cộng dồn số lượng | Điều kiện: giỏ trống.<br>1. Mở trang chi tiết SP.<br>2. Click "Add to cart" (SL = 1).<br>3. Click "Add to cart" lần thứ 2. | Mỗi lần đều hiển thị thông báo thêm vào giỏ.<br>Sau lần 2: badge `.cart-count` = 2 (cộng dồn vào cùng dòng SP, không tạo dòng mới). |
| TC-PROD-13 | Link "View cart" trong thông báo điều hướng tới giỏ hàng | Điều kiện: giỏ trống.<br>1. Mở trang chi tiết SP.<br>2. Click "Add to cart".<br>3. Click link "View cart" trên thông báo. | Điều hướng tới `/cart/`.<br>Giỏ hiển thị SP "ISTQB Foundation Tiếng Việt" với số lượng tương ứng, đơn giá sale `$11.00`, thành tiền = SL × `$11.00`. |

## 4. Nhóm C — Tab Description / Reviews

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-PROD-14 | Tab Description hiển thị nội dung mô tả và link ngoài | 1. Mở trang chi tiết SP.<br>2. Quan sát khu vực tab (mặc định mở tab "Description").<br>3. Kiểm tra các link trong nội dung mô tả. | Tab "Description" ở trạng thái active, nội dung mô tả hiển thị.<br>Có 3 link ngoài: Udemy (`https://www.udemy.com/course/istqb-foundation-tieng-viet/`), "Playlist video giới thiệu" (YouTube), "Diễn đàn thảo luận" (`go.betterbytesvn.com`). |
| TC-PROD-15 | Tab Reviews hiển thị đúng khi sản phẩm chưa có review | 1. Mở trang chi tiết SP.<br>2. Click tab "Reviews (0)". | Nội dung tab Reviews hiển thị (không reload trang).<br>Text "There are no reviews yet.".<br>Tiêu đề form: "Be the first to review “ISTQB Foundation Tiếng Việt”". |
| TC-PROD-16 | Form gửi review hiển thị đủ trường bắt buộc | 1. Mở trang chi tiết SP.<br>2. Click tab "Reviews (0)".<br>3. Quan sát form review. | Có đủ trường: "Your rating" (select: Rate…, Perfect, Good, Average, Not that bad, Very poor) — bắt buộc; "Your review" (textarea) — bắt buộc; "Name" — bắt buộc; "Email" (type email) — bắt buộc; checkbox lưu thông tin; nút "Submit". |
| TC-PROD-17 | Submit review khi bỏ trống các trường bắt buộc | 1. Mở trang chi tiết SP.<br>2. Click tab "Reviews (0)".<br>3. Không nhập gì, click "Submit". | Form không gửi request tới `wp-comments-post.php`.<br>Trình duyệt hiển thị thông báo validation tại trường bắt buộc đầu tiên ("Your rating"), vẫn ở trang SP. |
| TC-PROD-18 | Gửi review hợp lệ (chỉ chạy trên DEV) | 1. Mở trang chi tiết SP.<br>2. Click tab "Reviews (0)".<br>3. Chọn rating "Perfect", nhập nội dung review, Name, Email hợp lệ.<br>4. Click "Submit". | Site hiển thị thông báo đã gửi review (mặc định WooCommerce: "Your review is awaiting approval").<br>Review chưa hiển thị công khai và số đếm ở tab "Reviews" không đổi cho tới khi được duyệt. |

## 5. Nhóm D — Sản phẩm liên quan & điều hướng

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-PROD-19 | Khối Related products hiển thị sản phẩm cùng danh mục | 1. Mở trang chi tiết SP.<br>2. Cuộn xuống cuối trang. | Khối "Related products" hiển thị 3 SP cùng danh mục "Chứng chỉ".<br>Mỗi SP có ảnh, tên (link), badge "Sale!" và giá sale. |
| TC-PROD-20 | Add to cart SP liên quan bằng AJAX | Điều kiện: giỏ trống.<br>1. Mở trang chi tiết SP.<br>2. Hover SP liên quan đầu tiên để hiện nút "Add to cart".<br>3. Click "Add to cart" của SP đó. | Không reload trang (URL không đổi).<br>Badge giỏ `.cart-count` tăng lên 1.<br>Nút Add to cart của SP đó đổi sang trạng thái đã thêm (class `added`). |
| TC-PROD-21 | Click tên SP liên quan mở đúng trang chi tiết SP đó | 1. Mở trang chi tiết SP.<br>2. Click tên SP liên quan đầu tiên. | Điều hướng tới `/product/<slug-của-SP-liên-quan>/`.<br>H1 hiển thị đúng tên SP vừa click; SKU, giá, danh mục tương ứng SP đó. |

## 6. Nhóm E — Trường hợp lỗi

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-PROD-22 | Truy cập slug sản phẩm không tồn tại | 1. Mở `/product/khong-ton-tai-abc/`. | HTTP 404.<br>Hiển thị trang 404 của site, không có thông tin SP, không có nút "Add to cart". |
| TC-PROD-23 | Truy cập `/product/` không có slug | 1. Mở `/product/`. | HTTP 404 (site không có trang archive `/product/`). |
| TC-PROD-24 | Hiển thị trên viewport mobile (375px) | 1. Mở trang chi tiết SP ở viewport 375x812.<br>2. Quan sát bố cục trang. | Ảnh, tên SP, giá, khối số lượng + nút "Add to cart" hiển thị đầy đủ và xếp dọc hợp lý.<br>Không có thanh cuộn ngang; nút "Add to cart" bấm được. |

## 7. Ghi chú
- **TC-PROD-18 tạo dữ liệu thật** (review/comment) → chỉ chạy trên DEV, không chạy Prod; nên xoá review sau khi test nếu cần.
- Trang `/cart/` dùng **WooCommerce Cart block** (render bằng JS), không phải bảng `tr.cart_item` cổ điển → khi assert cần chờ nội dung giỏ render xong.
- Nút "Add to cart" ở khối Related products **chỉ hiện khi hover** trên desktop.
- **Known issue (DEV):** console log lỗi `[PPCP SDK v6] TypeError: Failed to fetch` từ plugin WooCommerce PayPal Payments khi tải trang SP — không ảnh hưởng chức năng thêm giỏ, không dùng làm điều kiện fail TC.
- Giá, SKU, số SP liên quan có thể thay đổi theo dữ liệu shop → khi chạy tự động nên lấy dữ liệu động từ trang thay vì hardcode.

