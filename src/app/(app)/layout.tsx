"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import api from "@/lib/axios";
import { LogOut, History, Home, Moon, Sun, Info } from "lucide-react";
import { Logo } from "@/components/Logo";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/auth/me")
      .then((res) => {
        setUser(res.data.data);
      })
      .catch(() => {
        // Optional: User not logged in
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      localStorage.removeItem("token");
      router.push("/login");
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0 opacity-50" />
        <nav className="relative z-50 py-4 px-6 flex items-center justify-between border-b border-white/5">
          <Logo />
          <div className="flex items-center gap-4">
            <div className="w-24 h-8 rounded-full bg-muted animate-pulse" />
          </div>
        </nav>
        <main className="flex-1 flex flex-col relative z-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0 opacity-50"></div>
      {/* Floating Glassmorphic Navbar */}
      <div className="fixed top-0 inset-x-0 z-50 flex justify-center px-2 sm:px-4 pt-4 pb-2 pointer-events-none">
        <nav className="relative w-full max-w-5xl px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between bg-white/80 dark:bg-background/60 backdrop-blur-xl border border-black/5 dark:border-white/10 rounded-full shadow-sm dark:shadow-2xl pointer-events-auto transition-all duration-300 hover:bg-white dark:hover:bg-background/80 hover:border-black/10 dark:hover:border-white/20">
          <Logo />
          
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 text-sm font-medium">
            <Link href="/" className={`px-4 py-2 rounded-full transition-all ${pathname === "/" ? "bg-black/5 dark:bg-white/10 text-foreground font-bold shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"}`}>Home</Link>
            <Link href="/history" className={`px-4 py-2 rounded-full transition-all ${pathname === "/history" ? "bg-black/5 dark:bg-white/10 text-foreground font-bold shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"}`}>History</Link>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <button onClick={() => document.documentElement.classList.toggle('dark')} className="p-2 sm:p-2.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all flex items-center justify-center">
              <Moon className="w-4 h-4 sm:w-5 sm:h-5 dark:hidden" />
              <Sun className="w-4 h-4 sm:w-5 sm:h-5 hidden dark:block" />
            </button>
            
            {user && (
              <Link href="/history" className="p-2 sm:p-2.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all md:hidden flex items-center justify-center">
                <History className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            )}
            
            {user ? (
              <button onClick={handleLogout} className="text-xs sm:text-sm font-bold px-3 sm:px-5 py-2 sm:py-2.5 bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground rounded-full transition-all flex items-center gap-1.5 sm:gap-2">
                <span>Logout</span>
                <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            ) : (
              <Link href="/login" className="text-xs sm:text-sm font-bold px-4 sm:px-6 py-2 sm:py-2.5 bg-primary text-primary-foreground rounded-full hover:shadow-[0_0_20px_rgba(var(--primary),0.4)] hover:-translate-y-0.5 transition-all flex items-center gap-1 sm:gap-2">
                <span>Try It Now</span> <span className="text-base sm:text-lg leading-none">&rsaquo;</span>
              </Link>
            )}
          </div>
        </nav>
      </div>
      
      <main className="flex-1 flex flex-col relative z-10 pt-24">
        {children}
      </main>
    </div>
  );
}
