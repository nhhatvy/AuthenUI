"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AtSign, Lock, Eye, EyeOff } from "lucide-react";
import { LogoLockup } from "@/components/layout/logo";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** SĐT hợp lệ: 9-11 chữ số. */
const isPhone = (v: string) => {
  const d = v.replace(/\D/g, "");
  return d.length >= 9 && d.length <= 11;
};

export default function LoginPage() {
  const router = useRouter();
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(account) && !isPhone(account)) {
      setError("Nhập email hoặc số điện thoại hợp lệ.");
      return;
    }
    if (password.length < 6) {
      setError("Mật khẩu tối thiểu 6 ký tự.");
      return;
    }
    setError("");
    router.push("/dashboard");
  }

  return (
    <form className="my-form" onSubmit={submit} aria-labelledby="login-title" noValidate>
      <div className="login-welcome-row">
        <LogoLockup className="mx-auto mb-4 block h-16" />
        <h1 id="login-title">Chào mừng trở lại</h1>
        <p>Đăng nhập vào tài khoản của bạn.</p>
      </div>

      <div className="input__wrapper">
        <AtSign className="input__icon" />
        <input
          type="text"
          id="account"
          className="input__field"
          placeholder=" "
          required
          autoComplete="username"
          value={account}
          onChange={(e) => setAccount(e.target.value)}
        />
        <label htmlFor="account" className="input__label">Email hoặc số điện thoại</label>
      </div>

      <div className="input__wrapper">
        <Lock className="input__icon" />
        <input
          id="password"
          type={show ? "text" : "password"}
          className="input__field"
          placeholder=" "
          required
          autoComplete="current-password"
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <label htmlFor="password" className="input__label">Mật khẩu</label>
        <button
          type="button"
          className="password-toggle"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        >
          {show ? <EyeOff /> : <Eye />}
        </button>
      </div>

      {error && <span className="password-error visible">{error}</span>}

      <button type="submit" className="my-form__button">
        Đăng nhập
      </button>

      <div className="my-form__actions">
        <div className="my-form__row">
          <Link href="/quen-mat-khau" title="Đặt lại mật khẩu">
            Quên mật khẩu?
          </Link>
          <span>
            <span>Chưa có tài khoản? </span>
            <Link href="/register" title="Tạo tài khoản">
              Đăng ký
            </Link>
          </span>
        </div>
      </div>
    </form>
  );
}
