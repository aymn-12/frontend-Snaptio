import { create } from "zustand";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  isVerified?: boolean;
}

interface AuthState {
  user: User | null;
  isHydrated: boolean;
  isVerifying: boolean;
  setAuth: (user: User) => void;
  setVerifying: (v: boolean) => void;
  setHydrated: (v: boolean) => void;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isHydrated: false,
  isVerifying: false,

  setAuth: (user) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("user", JSON.stringify(user));
    }
    set({ user, isHydrated: true, isVerifying: false });
  },

  setVerifying: (isVerifying) => set({ isVerifying }),

  setHydrated: (isHydrated) => set({ isHydrated }),

  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
    }
    set({ user: null, isHydrated: true, isVerifying: false });
  },

  hydrate: () => {
    if (typeof window !== "undefined") {
      const userStr = localStorage.getItem("user");
      try {
        const user = userStr ? JSON.parse(userStr) : null;
        set({ user, isHydrated: true });
      } catch {
        set({ user: null, isHydrated: true });
      }
    }
  },
}));
