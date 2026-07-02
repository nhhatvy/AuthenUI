# SATA ROBO — Auth UI

Bộ giao diện xác thực tách riêng từ dự án SATA ROBO, xây bằng **Next.js 14 (App Router) + TypeScript + Tailwind CSS**. Chia **Sáng/Tối** (next-themes), brand **cam `#F97316` / tím `#7C3AED`**.

## Màn hình

| Route | Mô tả |
|---|---|
| `/login` | Đăng nhập bằng **email hoặc số điện thoại** + mật khẩu (nút hiện/ẩn). |
| `/register` | Đăng ký (họ tên, email, SĐT, mật khẩu) → **popup nhập OTP** xác thực email. |
| `/quen-mat-khau` | Quên mật khẩu 3 bước: nhập email → nhập OTP → đặt lại mật khẩu → về đăng nhập. |

Nền **sóng động (SVG)** đổi màu theo brand + Sáng/Tối, nút đổi giao diện ở góc phải. Floating-label input, hiệu ứng hover/focus đồng bộ.

> Đây là **UI mock** (chưa nối backend): mọi email hợp lệ + bất kỳ mã OTP 6 chữ số nào đều qua; đăng nhập/đăng ký thành công sẽ điều hướng nội bộ.

## Chạy thử

```bash
npm install
npm run dev
```

Mở http://localhost:3000 (tự chuyển tới `/login`).

## Cấu trúc

```
src/
  app/
    layout.tsx            # root: font + ThemeProvider (Sáng/Tối)
    page.tsx              # redirect -> /login
    globals.css           # shadcn design tokens (light + dark)
    (auth)/
      layout.tsx          # nền sóng + blob + nút đổi Sáng/Tối
      auth.css            # style riêng cho khối auth (scoped .auth-root)
      login/page.tsx
      register/page.tsx
      quen-mat-khau/page.tsx
  components/
    theme-provider.tsx
    layout/logo.tsx       # logo dùng public/logo.png
    ui/{button,input,dialog}.tsx
  lib/utils.ts            # cn()
public/logo.png           # thay bằng logo của bạn (nền trong suốt)
```
