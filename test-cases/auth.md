# Test Cases — Đăng nhập / Đăng ký (My Account)

> Module: [docs/auth.md](../docs/auth.md) · Quy tắc viết TC: [docs/quy-tac-tc.md](../docs/quy-tac-tc.md) · Dữ liệu test: [docs/quy-tac-du-lieu-test.md](../docs/quy-tac-du-lieu-test.md)
> Môi trường: **DEV** — <https://ecom-dev.thuchanhtest.com/> · URL: `/my-account/`, `/my-account/lost-password/`
> Dữ liệu mẫu (dùng để test không tạo dữ liệu): username không tồn tại `qa-khong-ton-tai-xyz` · email không tồn tại `qa-khong-ton-tai-xyz@example.com` · mật khẩu sai `SaiMatKhau123!`

## Mục lục
- [1. Phạm vi & điều kiện chung](#1-phạm-vi--điều-kiện-chung)
- [2. Nhóm A — Hiển thị trang & form](#2-nhóm-a--hiển-thị-trang--form)
- [3. Nhóm B — Đăng nhập: validation & lỗi](#3-nhóm-b--đăng-nhập-validation--lỗi)
- [4. Nhóm C — Đăng ký](#4-nhóm-c--đăng-ký)
- [5. Nhóm D — Quên mật khẩu](#5-nhóm-d--quên-mật-khẩu)
- [6. Nhóm E — Trang con khi chưa đăng nhập](#6-nhóm-e--trang-con-khi-chưa-đăng-nhập)
- [7. Nhóm F — Sau đăng nhập / đăng xuất](#7-nhóm-f--sau-đăng-nhập--đăng-xuất)
- [8. Trạng thái automation & ghi chú](#8-trạng-thái-automation--ghi-chú)

## 1. Phạm vi & điều kiện chung
- Đối tượng test: `/my-account/` (2 form Login + Register trong `#customer_login`), `/my-account/lost-password/` và các trang con `/my-account/*` (WooCommerce My Account, theme Botiga).
- Điều kiện mặc định: **chưa đăng nhập**, browser context mới (không cookie/session) trừ khi TC ghi khác.
- Ưu tiên: **High** — TC-AUTH-01, 02, 06, 08, 10, 11, 15, 22; **Medium** — các TC còn lại; **Low** — TC-AUTH-05, 21.
- TC ghi "chỉ chạy DEV" tạo dữ liệu/gửi email → **không** chạy trên PROD ([docs/quy-tac-du-lieu-test.md](../docs/quy-tac-du-lieu-test.md)).
- Mỗi TC độc lập, không phụ thuộc thứ tự chạy. Nội dung thông báo lỗi đã xác minh trên DEV ngày 01/01/2027.

## 2. Nhóm A — Hiển thị trang & form

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-AUTH-01 | Mở trang My Account khi chưa đăng nhập | 1. Mở `/my-account/` (phiên mới, chưa đăng nhập).<br>2. Quan sát trang. | HTTP 200, URL `/my-account/`, tiêu đề tab "My account – E-Commerce (DEV)".<br>H1 "My account"; trong `#customer_login` có đúng 2 form: `form.woocommerce-form-login` (Login) và `form.woocommerce-form-register` (Register).<br>Không hiển thị link "Log out" hay menu tài khoản. |
| TC-AUTH-02 | Form Login hiển thị đủ trường, nút và trạng thái mặc định | 1. Mở `/my-account/`.<br>2. Quan sát form Login. | `#username` (name="username", type=text, required, autocomplete="username"), label "Username or email address * Required".<br>`#password` (name="password", type=password, required, autocomplete="current-password"), label "Password * Required".<br>Checkbox `#rememberme` + label "Remember me" — mặc định **không** tick.<br>Nút `button[name="login"]` (class `woocommerce-form-login__submit`, text "LOG IN"), nút ẩn/hiện mật khẩu `.show-password-input`, link "Lost your password?". |
| TC-AUTH-03 | Form Register chỉ có trường email kèm thông báo privacy policy | 1. Mở `/my-account/`.<br>2. Quan sát form Register. | Chỉ có 1 trường nhập `#reg_email` (name="email", type=email, required, autocomplete="email"), label "Email address * Required" — **không** có trường mật khẩu.<br>Text "A link to set a new password will be sent to your email address." và đoạn privacy policy có link "privacy policy".<br>Nút `button[name="register"]` (class `woocommerce-form-register__submit`, text "REGISTER"). |
| TC-AUTH-04 | Link "Lost your password?" và "privacy policy" điều hướng đúng | 1. Mở `/my-account/`.<br>2. Đọc `href` của 2 link.<br>3. Click "Lost your password?". | `href` của "Lost your password?" = `/my-account/lost-password/`; của "privacy policy" = `/?page_id=3`.<br>Sau click: tới `/my-account/lost-password/` (HTTP 200), H1 "Lost password". |
| TC-AUTH-05 | Nút ẩn/hiện mật khẩu đổi kiểu ô Password | 1. Mở `/my-account/`, nhập `Abc12345!` vào `#password`.<br>2. Click `.show-password-input` lần 1.<br>3. Click lần 2. | `type` của `#password`: `password` → `text` (lần 1) → `password` (lần 2).<br>Giá trị đã nhập không đổi sau mỗi lần click. |

## 3. Nhóm B — Đăng nhập: validation & lỗi

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-AUTH-06 | Submit rỗng form Login báo thiếu username | 1. Mở `/my-account/`.<br>2. Không nhập gì, click "LOG IN". | Form Login có `novalidate` → trình duyệt **không** hiện bubble "Please fill out this field.".<br>Trang gửi POST và quay lại `/my-account/`; hiển thị `.woocommerce-error`: "Error: Username is required.".<br>Vẫn hiển thị form Login; không có link "Log out". |
| TC-AUTH-07 | Bỏ trống Password khi đã nhập Username | 1. Mở `/my-account/`.<br>2. Nhập `qa-khong-ton-tai-xyz` vào `#username`, để trống `#password`.<br>3. Click "LOG IN". | Thông báo `.woocommerce-error`: "Error: The password field is empty.".<br>Vẫn ở `/my-account/`, không đăng nhập. |
| TC-AUTH-08 | Đăng nhập bằng email không tồn tại | 1. Mở `/my-account/`.<br>2. Nhập `qa-khong-ton-tai-xyz@example.com` và `SaiMatKhau123!`.<br>3. Click "LOG IN". | Thông báo "Unknown email address. Check again or try your username." (không có tiền tố "Error:").<br>Vẫn hiển thị form Login, không có link "Log out" hay menu tài khoản. |
| TC-AUTH-09 | Đăng nhập bằng username không tồn tại | 1. Mở `/my-account/`.<br>2. Nhập `qa-khong-ton-tai-xyz` và `SaiMatKhau123!`.<br>3. Click "LOG IN". | Thông báo "Error: The username qa-khong-ton-tai-xyz is not registered on this site. If you are unsure of your username, try your email address instead.".<br>`#username` giữ nguyên giá trị đã nhập, `#password` bị xoá trắng; form Login vẫn hiển thị. |
| TC-AUTH-10 | Đăng nhập bằng mật khẩu sai của tài khoản tồn tại | Điều kiện: có tài khoản test trên DEV (`.env`: `ECOM_USERNAME`, `ECOM_PASSWORD`).<br>1. Mở `/my-account/`.<br>2. Nhập `ECOM_USERNAME` và một mật khẩu sai.<br>3. Click "LOG IN". | Thông báo "Error: The password you entered for the username <username> is incorrect. Lost your password?" (`<username>` = tên đăng nhập vừa nhập).<br>Không đăng nhập được: vẫn form Login, không có link "Log out"; `#password` bị xoá trắng. |

## 4. Nhóm C — Đăng ký

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-AUTH-11 | Submit rỗng form Register bị validation trình duyệt chặn | 1. Mở `/my-account/`.<br>2. Không nhập gì, click "REGISTER". | Không gửi request (không có navigation, URL giữ nguyên `/my-account/`).<br>Tại `#reg_email` hiển thị bubble "Please fill out this field."; không có `.woocommerce-error`. |
| TC-AUTH-12 | Email đăng ký sai định dạng | 1. Mở `/my-account/`.<br>2. Nhập `abc` vào `#reg_email`.<br>3. Click "REGISTER". | Không gửi request.<br>Bubble tại `#reg_email`: "Please include an '@' in the email address. 'abc' is missing an '@'." (thông báo theo ngôn ngữ trình duyệt). |
| TC-AUTH-13 | Đăng ký với email đã tồn tại (chỉ chạy DEV) | Điều kiện: biết email của một tài khoản đã có trên DEV.<br>1. Mở `/my-account/`.<br>2. Nhập email đã tồn tại vào `#reg_email`.<br>3. Click "REGISTER". | Hiển thị `.woocommerce-error` báo email đã được đăng ký (nội dung chính xác **chưa xác minh**).<br>Không tạo tài khoản mới; số lượng tài khoản không đổi. |
| TC-AUTH-14 | Đăng ký email hợp lệ mới (chỉ chạy DEV) | Điều kiện: có hộp thư test nhận email; dùng email mới `qa-auth-<timestamp>@example.com`.<br>1. Mở `/my-account/`.<br>2. Nhập email mới vào `#reg_email`.<br>3. Click "REGISTER".<br>4. Kiểm tra hộp thư. | Hiển thị thông báo yêu cầu kiểm tra email để đặt mật khẩu (nội dung **chưa xác minh**).<br>Hộp thư nhận được link đặt mật khẩu; tài khoản chỉ dùng được sau khi đặt mật khẩu.<br>Dọn dẹp: xoá tài khoản test sau khi chạy, hoặc ghi lại email đã tạo trong báo cáo. |

## 5. Nhóm D — Quên mật khẩu

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-AUTH-15 | Trang Lost password hiển thị đúng thành phần | 1. Mở `/my-account/`.<br>2. Click link "Lost your password?".<br>3. Quan sát trang. | HTTP 200, tiêu đề tab "Lost password – E-Commerce (DEV)", H1 "Lost password".<br>Form `form.woocommerce-ResetPassword.lost_reset_password` gồm `#user_login` (name="user_login", type=text, required, autocomplete="username"), label "Username or email * Required" và nút "RESET PASSWORD". |
| TC-AUTH-16 | Submit rỗng form Lost password | 1. Mở `/my-account/lost-password/`.<br>2. Không nhập gì, click "RESET PASSWORD". | Không gửi request (không navigation; không có `.woocommerce-message` hay `.woocommerce-error`).<br>Bubble tại `#user_login`: "Please fill out this field.". |
| TC-AUTH-17 | Yêu cầu đặt lại mật khẩu cho username/email không tồn tại | 1. Mở `/my-account/lost-password/`.<br>2. Nhập `qa-khong-ton-tai-xyz` vào `#user_login`.<br>3. Click "RESET PASSWORD". | Thông báo `.woocommerce-error`: "Invalid username or email.".<br>Không có email nào được gửi. |
| TC-AUTH-18 | Yêu cầu đặt lại mật khẩu cho tài khoản tồn tại (chỉ chạy DEV) | Điều kiện: có hộp thư test của tài khoản test; **không** chạy trên PROD.<br>1. Mở `/my-account/lost-password/`.<br>2. Nhập `ECOM_USERNAME` vào `#user_login`.<br>3. Click "RESET PASSWORD".<br>4. Kiểm tra hộp thư. | Hiển thị thông báo đã gửi email đặt lại mật khẩu (nội dung **chưa xác minh**).<br>Hộp thư nhận được email kèm link đặt lại mật khẩu. |

## 6. Nhóm E — Trang con khi chưa đăng nhập

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-AUTH-19 | Truy cập trang con khi chưa đăng nhập bị yêu cầu đăng nhập | 1. Mở lần lượt `/my-account/orders/`, `/my-account/downloads/`, `/my-account/edit-address/`, `/my-account/edit-account/`. | Mỗi URL: HTTP 200, URL không đổi, nội dung hiển thị là form Login (`form.woocommerce-form-login`).<br>Không hiển thị thông tin tài khoản hay đơn hàng nào. |
| TC-AUTH-20 | Truy cập `/my-account/logout/` khi chưa đăng nhập | 1. Mở `/my-account/logout/`. | HTTP 404; không hiển thị form Login; không có nội dung tài khoản. |
| TC-AUTH-21 | Mở `/my-account/?action=register` | 1. Mở `/my-account/?action=register`. | HTTP 200, URL giữ nguyên; hiển thị trang My Account với cả form Login và Register (giống `/my-account/`). |

## 7. Nhóm F — Sau đăng nhập / đăng xuất

| ID | Tiêu đề | Steps | Expected |
| --- | --- | --- | --- |
| TC-AUTH-22 | Đăng nhập thành công bằng tài khoản test (chỉ chạy DEV) | Điều kiện: `.env` có `ECOM_USERNAME`, `ECOM_PASSWORD` hợp lệ.<br>1. Mở `/my-account/`.<br>2. Nhập `ECOM_USERNAME` và `ECOM_PASSWORD`.<br>3. Click "LOG IN". | Đăng nhập thành công: không còn form Login trong `#customer_login`.<br>Hiển thị menu tài khoản WooCommerce: Dashboard, Orders, Downloads, Addresses, Account details, Log out.<br>Context có cookie `wordpress_logged_in_*`. |
| TC-AUTH-23 | Đăng xuất khỏi tài khoản | Điều kiện: đã đăng nhập (TC-AUTH-22).<br>1. Mở `/my-account/`.<br>2. Click "Log out" (`/my-account/logout/`). | Trở về trang yêu cầu đăng nhập với form Login; không còn menu tài khoản.<br>Cookie `wordpress_logged_in_*` bị xoá. |
| TC-AUTH-24 | Sau khi đăng xuất không xem được trang tài khoản | Điều kiện: đã đăng xuất.<br>1. Mở `/my-account/orders/`. | Hiển thị form Login (không hiển thị danh sách đơn hàng); URL không đổi, HTTP 200. |

## 8. Trạng thái automation & ghi chú

### Trạng thái automation
- Toàn bộ **TC-AUTH-01 → TC-AUTH-24**: **Planned** (chưa có automation trong `tests/`). Automation hiện có: `tests/home.spec.ts` (SMOKE-01, `@readonly`).
- Có thể automation **read-only** (không cần tài khoản, gắn `@readonly`): TC-AUTH-01, 02, 03, 04, 05, 06, 07, 08, 09, 11, 12, 15, 16, 17, 19, 20, 21.
- Cần tài khoản test trong `.env` — hiện **BLOCKED**: TC-AUTH-10, 22, 23, 24.
- Tạo dữ liệu/gửi email — chỉ DEV, cần hộp thư test — hiện **BLOCKED**: TC-AUTH-13, 14, 18.

### Ghi chú
- Dữ liệu test an toàn (không tạo dữ liệu): username `qa-khong-ton-tai-xyz`, email `qa-khong-ton-tai-xyz@example.com`, mật khẩu sai `SaiMatKhau123!`.
- Đã xác minh trên **DEV ngày 01/01/2027** (chỉ đọc, không đăng ký tài khoản, không đặt lại mật khẩu): TC-AUTH-01 → 09, 11, 12, 15 → 17, 19 → 21; nội dung thông báo của TC-AUTH-10 xác minh bằng username `admin` + mật khẩu sai.
- **Chưa xác minh**: nội dung thông báo của TC-AUTH-13, 14, 18 (tạo dữ liệu/gửi email) và các TC-AUTH-22 → 24 (cần tài khoản test).
- Form Login có `novalidate` → lỗi hiển thị ở `.woocommerce-error`; form Register và Lost password dùng validation của trình duyệt (bubble).
- Trang `/my-account/` và `/my-account/lost-password/` có thêm form search ở header → automation phải scope theo `form.woocommerce-form-login`, `form.woocommerce-form-register`, `form:has(#user_login)`; nếu dùng `form button[type=submit]` sẽ trúng nút Search ẩn và timeout.
- Không dùng username `admin` cho automation (tài khoản có thật trên DEV) — dùng tài khoản test trong `.env`.
- Không chạy TC-AUTH-13, 14, 18, 22 trên PROD (tạo dữ liệu/gửi email tới người dùng thật).
- Cập nhật tài liệu: [docs/auth.md](../docs/auth.md) ghi `#username` (`name="login"`) là sai — thực tế `name="username"`; đã sửa và bổ sung thông tin xác minh ngày 01/01/2027.
