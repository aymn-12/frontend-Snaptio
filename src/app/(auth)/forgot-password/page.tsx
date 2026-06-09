"use client";

import { useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"email" | "reset">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const res = await api.post("/auth/forgot-password", { email });
      setMessage(res.data.message || "If that email exists, a code has been sent.");
      setStep("reset");
      setTimeLeft(60);
      const timer = setInterval(() => {
        setTimeLeft((t) => { if (t <= 1) clearInterval(timer); return t - 1; });
      }, 1000);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to send reset code");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6 || !newPassword) return;
    setLoading(true);
    setError("");
    try {
      await api.post("/auth/reset-password", { email, otp: code, newPassword });
      setMessage("Password reset successfully! Redirecting to login...");
      setTimeout(() => { window.location.href = "/login"; }, 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timeLeft > 0) return;
    try {
      await api.post("/auth/forgot-password", { email });
      setTimeLeft(60);
      setError("");
    } catch {
      setError("Failed to resend code");
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const next = document.getElementById(`fotp-${index + 1}`);
      next?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prev = document.getElementById(`fotp-${index - 1}`);
      prev?.focus();
    }
  };

  if (step === "reset") {
    return (
      <div className="w-full max-w-md p-8 bg-card rounded-3xl border border-border shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif font-bold mb-2">Reset Password</h1>
          <p className="text-muted-foreground text-sm font-medium">
            Enter the code sent to<br />
            <strong className="text-foreground">{email}</strong>
          </p>
        </div>

        {message && !error && <div className="mb-6 p-3 bg-green-500/10 border border-green-500/20 text-green-600 rounded-xl text-sm font-medium">{message}</div>}
        {error && <div className="mb-6 p-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl text-sm font-medium">{error}</div>}

        <form onSubmit={handleReset} className="space-y-5">
          <div className="flex justify-center gap-2" dir="ltr">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`fotp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="w-12 h-14 text-center text-xl font-bold rounded-xl border border-border bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            ))}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5 text-foreground">New Password</label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
              placeholder="••••••••"
              minLength={8}
            />
          </div>

          <button
            disabled={loading || otp.join("").length < 6 || !newPassword}
            className="w-full py-3.5 bg-primary hover:opacity-90 disabled:opacity-50 text-primary-foreground rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        <div className="mt-6 flex justify-center">
          <button
            onClick={handleResend}
            disabled={timeLeft > 0}
            className="text-sm font-medium text-primary disabled:text-muted-foreground hover:underline transition-colors"
          >
            {timeLeft > 0 ? `Resend code in ${timeLeft}s` : "Resend Code"}
          </button>
        </div>

        <p className="text-center mt-6 text-sm text-muted-foreground font-medium">
          <Link href="/login" className="text-primary hover:underline">Back to login</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md p-8 bg-card rounded-3xl border border-border shadow-2xl animate-in fade-in zoom-in duration-300">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-serif font-bold mb-2">Forgot Password</h1>
        <p className="text-muted-foreground text-sm font-medium">Enter your email to receive a reset code.</p>
      </div>

      {error && <div className="mb-6 p-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl text-sm font-medium">{error}</div>}
      {message && <div className="mb-6 p-3 bg-green-500/10 border border-green-500/20 text-green-600 rounded-xl text-sm font-medium">{message}</div>}

      <form onSubmit={handleSendOTP} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1.5 text-foreground">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="name@example.com"
          />
        </div>

        <button
          disabled={loading}
          className="w-full py-3.5 bg-primary hover:opacity-90 disabled:opacity-50 text-primary-foreground rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2"
        >
          {loading ? "Sending..." : "Send Reset Code"}
        </button>
      </form>

      <p className="text-center mt-8 text-sm text-muted-foreground font-medium">
        <Link href="/login" className="text-primary hover:underline">Back to login</Link>
      </p>
    </div>
  );
}
