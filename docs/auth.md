# Đăng nhập / Đăng ký (My Account)

> [← Docs index](./README.md) · Liên kết từ [AGENTS.md](../AGENTS.md) · URL: `/my-account/`

## Mục lục
- [1. Tổng quan](#1-tổng-quan)
- [2. Form đăng nhập](#2-form-đăng-nhập)
- [3. Form đăng ký](#3-form-đăng-ký)
- [4. Sau khi đăng nhập](#4-sau-khi-đăng-nhập)
- [5. Selector gợi ý](#5-selector-gợi-ý)
- [6. Ghi chú test](#6-ghi-chú-test)

## 1. Tổng quan
Trang `/my-account/` hiển thị đồng thời 2 form **Login** và **Register** (WooCommerce).
Vùng form: `#customer_login`; thông báo lỗi: `.woocommerce-notices-wrapper`.

## 2. Form đăng nhập
| Trường | Label | Selector |
| --- | --- | --- |
| Username | Username or email address * | `#username` (`name="login"`) |
| Password | Password * | `#password` |
| Remember me | Remember me | `.woocommerce-form-login__rememberme input` |
| Nút | Log in | `.woocommerce-form-login__submit` |
| Quên MK | Lost your password? | `.woocommerce-LostPassword a` |

## 3. Form đăng ký
| Trường | Label | Selector |
| --- | --- | --- |
| Email | Email address * | `#reg_email` (`name="email"`) |
| Nút | Register | `.woocommerce-form-register__submit` |

- Đăng ký xong hệ thống gửi link đặt mật khẩu qua email.
- Có đoạn cảnh báo privacy policy; link tới trang chính sách.

## 4. Sau khi đăng nhập
WooCommerce hiển thị các tab tài khoản: Dashboard, Orders, Downloads, Addresses,
Account details, Log out (`/my-account/logout/`).

## 5. Selector gợi ý
- `getByRole('textbox', { name: /Username or email address/ })`, `getByLabel('Password')`.
- `getByRole('button', { name: 'Log in' })` / `getByRole('button', { name: 'Register' })`.
- Nonce ẩn: `woocommerce-login-nonce`, `woocommerce-register-nonce`.

## 6. Ghi chú test
- Không dùng credential thật trong code — lấy từ `.env`.
- Kiểm tra: bỏ trống trường bắt buộc (*), sai mật khẩu, đăng ký email trùng.
- Mỗi test tự đăng nhập/đăng xuất, không phụ thuộc thứ tự chạy.
