"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/auth.store";

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [step, setStep] = useState<"register" | "verify">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/register", { name, email, password });
      if (res.data.success) {
        setAuth(res.data.data);
        router.push("/");
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || "Registration failed";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const startOTPFlow = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/auth/register", { name, email, password });
      setStep("verify");
      setTimeLeft(60);
      const timer = setInterval(() => {
        setTimeLeft((t) => { if (t <= 1) clearInterval(timer); return t - 1; });
      }, 1000);
    } catch (err: any) {
      const msg = err.response?.data?.message || "Registration failed";
      setError(msg);
    } finally {
      setLoading(false);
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
      const msg = err.response?.data?.message || "Invalid verification code";
      setError(msg);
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

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
    if (value && index === 5) {
      const code = [...newOtp.slice(0, 5), value].join("");
      if (code.length === 6) {
        setTimeout(() => handleVerify(), 100);
      }
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      prev?.focus();
    }
  };

  if (step === "verify") {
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
                id={`otp-${i}`}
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

  return (
    <div className="w-full max-w-md p-8 bg-card rounded-3xl border border-border shadow-2xl animate-in fade-in zoom-in duration-300">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-serif font-bold mb-2">Create an Account</h1>
        <p className="text-muted-foreground text-sm font-medium">Join us to start downloading</p>
      </div>

      <form onSubmit={handleRegister} className="space-y-5">
        {error && <div className="p-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-xl text-sm font-medium">{error}</div>}
        
        <div>
          <label className="block text-sm font-medium mb-1.5 text-foreground">Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="John Doe"
          />
        </div>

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

        <div>
          <label className="block text-sm font-medium mb-1.5 text-foreground">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="••••••••"
          />
        </div>

        <button
          disabled={loading}
          className="w-full py-3.5 mt-2 bg-primary hover:opacity-90 disabled:opacity-50 text-primary-foreground rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>
      </form>

      <p className="text-center mt-8 text-sm text-muted-foreground font-medium">
        Already have an account? <Link href="/login" className="text-primary hover:underline">Sign in</Link>
      </p>
    </div>
  );
}
