"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/auth.store";

function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setAuth = useAuthStore((s) => s.setAuth);
  const email = searchParams.get("email") || "";
  
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!email) router.push("/register");
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [email, timeLeft, router]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const code = otp.join("");
    if (code.length < 6) return;
    
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/verify-email", { email, otp: code });
      if (res.data.success) {
        setAuth(res.data.data);
        router.push("/");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid verification code");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timeLeft > 0) return;
    try {
      await api.post("/auth/resend-otp", { email });
      setTimeLeft(60);
      setError("");
    } catch {
      setError("Failed to resend code");
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-card rounded-3xl border border-border shadow-2xl animate-in fade-in zoom-in duration-300 text-center">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold mb-2">Verify Email</h1>
        <p className="text-muted-foreground text-sm font-medium">
          We sent a 6-digit code to<br />
          <strong className="text-foreground">{email}</strong>
        </p>
      </div>

      {error && <div className="mb-6 p-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl text-sm font-medium">{error}</div>}

      <form onSubmit={handleVerify}>
        <div className="flex justify-center gap-2 mb-8" dir="ltr">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-12 h-14 text-center text-xl font-bold rounded-xl border border-border bg-background text-foreground focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-all"
            />
          ))}
        </div>

        <button
          disabled={loading || otp.join("").length < 6}
          className="w-full py-3.5 bg-primary hover:opacity-90 disabled:opacity-50 text-primary-foreground rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2"
        >
          {loading ? "Verifying..." : "Verify Account"}
        </button>
      </form>

      <div className="mt-8">
        <button
          onClick={handleResend}
          disabled={timeLeft > 0}
          className="text-sm font-medium text-primary disabled:text-muted-foreground hover:underline transition-colors"
        >
          {timeLeft > 0 ? `Resend code in ${timeLeft}s` : "Resend Code"}
        </button>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="text-foreground">Loading...</div>}>
      <VerifyEmailForm />
    </Suspense>
  );
}
