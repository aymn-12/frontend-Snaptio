"use client";

import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuthStore } from "@/store/auth.store";
import api from "@/lib/axios";

function AuthHydration({ children }: { children: React.ReactNode }) {
  const hydrate = useAuthStore((s) => s.hydrate);
  const setAuth = useAuthStore((s) => s.setAuth);
  const setVerifying = useAuthStore((s) => s.setVerifying);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    const initAuth = async () => {
      setVerifying(true);
      hydrate();

      try {
        await api.get("/auth/csrf-token");
        const res = await api.get("/auth/me", {
          headers: { "Cache-Control": "no-cache", Pragma: "no-cache" },
        });
        if (res.data.success && res.data.data) {
          setAuth(res.data.data);
        }
      } catch {
        logout();
      }
    };

    initAuth();
  }, []);

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <AuthHydration>{children}</AuthHydration>
      <Toaster theme="dark" position="top-center" />
    </QueryClientProvider>
  );
}
