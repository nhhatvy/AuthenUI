"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, KeyRound, ArrowLeft } from "lucide-react";
import { LogoLockup } from "@/components/layout/logo";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Step = "email" | "otp" | "reset";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step === "email") {
      if (!EMAIL_RE.test(email)) return setError("Email không hợp lệ.");
      setError("");
      setNote("");
      setOtp("");
      // Mô phỏng gửi mã OTP về email.
      setStep("otp");
      return;
    }
    if (step === "otp") {
      if (otp.replace(/\D/g, "").length !== 6) return setError("Mã OTP gồm 6 chữ số.");
      setError("");
      setNote("");
      setStep("reset");
      return;
    }
    // step === "reset"
    if (password.length < 6) return setError("Mật khẩu tối thiểu 6 ký tự.");
    if (password !== confirm) return setError("Mật khẩu nhập lại không khớp.");
    setError("");
    // Đặt lại mật khẩu xong → về trang đăng nhập.
    router.push("/login");
  }

  function resend() {
    setOtp("");
    setError("");
    setNote("Đã gửi lại mã OTP mới về email.");
  }

  const heading =
    step === "email"
      ? "Nhập email để nhận mã OTP đặt lại mật khẩu."
      : step === "otp"
      ? `Nhập mã OTP gồm 6 chữ số đã gửi tới ${email}.`
      : "Tạo mật khẩu mới cho tài khoản của bạn.";

  const buttonLabel =
    step === "email" ? "Gửi mã OTP" : step === "otp" ? "Xác nhận" : "Đặt lại mật khẩu";

  return (
    <form className="my-form" onSubmit={onSubmit} aria-labelledby="forgot-title" noValidate>
      <div className="login-welcome-row">
        <LogoLockup className="mx-auto mb-4 block h-16" />
        <h1 id="forgot-title">Quên mật khẩu</h1>
        <p>{heading}</p>
      </div>

      {/* Bước dấu tiến trình */}
      <div className="flex items-center justify-center gap-2">
        {(["email", "otp", "reset"] as Step[]).map((s, i) => {
          const idx = ["email", "otp", "reset"].indexOf(step);
          const active = i <= idx;
          return (
            <span
              key={s}
              className={
                active
                  ? "h-1.5 w-8 rounded-full bg-accent-500"
                  : "h-1.5 w-8 rounded-full bg-border"
              }
            />
          );
        })}
      </div>

      {step === "email" && (
        <div className="input__wrapper">
          <Mail className="input__icon" />
          <input
            type="email"
            id="fp-email"
            className="input__field"
            placeholder=" "
            required
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />
          <label htmlFor="fp-email" className="input__label">Email</label>
        </div>
      )}

      {step === "otp" && (
        <div className="input__wrapper">
          <KeyRound className="input__icon" />
          <input
            id="fp-otp"
            className="input__field"
            placeholder=" "
            required
            autoFocus
            inputMode="numeric"
            maxLength={6}
            style={{ textAlign: "center", letterSpacing: "0.4em", fontWeight: 700 }}
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
              setError("");
              setNote("");
            }}
          />
          <label htmlFor="fp-otp" className="input__label">Mã OTP</label>
        </div>
      )}

      {step === "reset" && (
        <>
          <div className="input__wrapper">
            <Lock className="input__icon" />
            <input
              id="fp-pass"
              type={show ? "text" : "password"}
              className="input__field"
              placeholder=" "
              required
              autoFocus
              autoComplete="new-password"
              minLength={6}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
            />
            <label htmlFor="fp-pass" className="input__label">Mật khẩu mới</label>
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
              id="fp-confirm"
              type={show ? "text" : "password"}
              className="input__field"
              placeholder=" "
              required
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => {
                setConfirm(e.target.value);
                setError("");
              }}
            />
            <label htmlFor="fp-confirm" className="input__label">Nhập lại mật khẩu mới</label>
          </div>
        </>
      )}

      {error && <span className="password-error visible">{error}</span>}
      {note && (
        <p className="text-center text-sm font-medium text-primary-600">{note}</p>
      )}

      <button type="submit" className="my-form__button">
        {buttonLabel}
      </button>

      {step === "otp" && (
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
      )}

      <div className="my-form__actions">
        <div className="my-form__row my-form__row--center">
          {step === "email" ? (
            <Link href="/login" title="Đăng nhập" className="inline-flex items-center gap-1.5">
              <ArrowLeft className="h-4 w-4" /> Quay lại đăng nhập
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setError("");
                setNote("");
                setStep(step === "reset" ? "otp" : "email");
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> Quay lại
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
