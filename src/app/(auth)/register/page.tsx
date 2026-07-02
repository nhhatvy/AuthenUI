"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, Lock, Eye, EyeOff, ShieldCheck, MailCheck } from "lucide-react";
import { LogoLockup } from "@/components/layout/logo";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** SĐT hợp lệ: 9-11 chữ số (bỏ qua khoảng trắng, dấu chấm, gạch). */
const isPhone = (v: string) => {
  const d = v.replace(/\D/g, "");
  return d.length >= 9 && d.length <= 11;
};

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  // Popup xác thực OTP sau khi đăng ký.
  const [otpOpen, setOtpOpen] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpNote, setOtpNote] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError("Vui lòng nhập họ và tên.");
    if (!EMAIL_RE.test(email)) return setError("Email không hợp lệ.");
    if (!isPhone(phone)) return setError("Số điện thoại không hợp lệ.");
    if (password.length < 6) return setError("Mật khẩu tối thiểu 6 ký tự.");
    if (password !== confirm) return setError("Mật khẩu nhập lại không khớp.");
    setError("");
    // Mô phỏng gửi mã OTP về email rồi mở popup xác thực.
    setOtp("");
    setOtpError("");
    setOtpNote("");
    setOtpOpen(true);
  }

  function verify() {
    if (otp.replace(/\D/g, "").length !== 6) {
      setOtpError("Mã OTP gồm 6 chữ số.");
      return;
    }
    setOtpError("");
    setOtpOpen(false);
    router.push("/dashboard");
  }

  function resend() {
    setOtp("");
    setOtpError("");
    setOtpNote("Đã gửi lại mã OTP mới về email của bạn.");
  }

  return (
    <>
      <form className="my-form" onSubmit={submit} aria-labelledby="register-title" noValidate>
        <div className="login-welcome-row">
          <LogoLockup className="mx-auto mb-4 block h-16" />
          <h1 id="register-title">Tạo tài khoản</h1>
          <p>Đăng ký tài khoản để bắt đầu.</p>
        </div>

        <div className="input__wrapper">
          <User className="input__icon" />
          <input
            id="name"
            className="input__field"
            placeholder=" "
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label htmlFor="name" className="input__label">Họ và tên</label>
        </div>

        <div className="input__wrapper">
          <Mail className="input__icon" />
          <input
            type="email"
            id="email"
            className="input__field"
            placeholder=" "
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="email" className="input__label">Email</label>
        </div>

        <div className="input__wrapper">
          <Phone className="input__icon" />
          <input
            id="phone"
            type="tel"
            className="input__field"
            placeholder=" "
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <label htmlFor="phone" className="input__label">Số điện thoại</label>
        </div>

        <div className="input__wrapper">
          <Lock className="input__icon" />
          <input
            id="password"
            type={show ? "text" : "password"}
            className="input__field"
            placeholder=" "
            required
            autoComplete="new-password"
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

        <div className="input__wrapper">
          <Lock className="input__icon" />
          <input
            id="confirm"
            type={show ? "text" : "password"}
            className="input__field"
            placeholder=" "
            required
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          <label htmlFor="confirm" className="input__label">Nhập lại mật khẩu</label>
        </div>

        {error && <span className="password-error visible">{error}</span>}

        <button type="submit" className="my-form__button">
          Tạo tài khoản
        </button>

        <div className="my-form__actions">
          <div className="my-form__row my-form__row--center">
            <span>
              <span>Đã có tài khoản? </span>
              <Link href="/login" title="Đăng nhập">
                Đăng nhập
              </Link>
            </span>
          </div>
        </div>
      </form>

      {/* Popup xác thực OTP */}
      <Dialog open={otpOpen} onOpenChange={setOtpOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-100 text-accent-700 dark:bg-accent-500/15 dark:text-accent-300">
              <MailCheck className="h-6 w-6" />
            </div>
            <DialogTitle>Xác thực email</DialogTitle>
            <DialogDescription>
              Nhập mã OTP gồm 6 chữ số vừa gửi tới{" "}
              <span className="font-semibold text-foreground">{email || "email của bạn"}</span>.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <Input
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                setOtpError("");
                setOtpNote("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") verify();
              }}
              inputMode="numeric"
              autoFocus
              maxLength={6}
              placeholder="––––––"
              aria-label="Mã OTP"
              className="h-12 text-center text-xl font-bold tracking-[0.5em]"
            />

            {otpError && <p className="text-sm font-medium text-destructive">{otpError}</p>}
            {otpNote && <p className="text-sm font-medium text-primary-600">{otpNote}</p>}

            <Button type="button" className="w-full" onClick={verify}>
              <ShieldCheck className="h-4 w-4" /> Xác thực
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Không nhận được mã?{" "}
              <button
                type="button"
                onClick={resend}
                className="font-semibold text-accent-700 hover:text-accent-800"
              >
                Gửi lại mã
              </button>
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
