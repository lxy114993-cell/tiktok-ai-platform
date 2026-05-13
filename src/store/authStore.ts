"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserProfile } from "@/lib/api";

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  showAuthModal: boolean;
  authStep: "email" | "code" | "success";
  authEmail: string;
  isLoading: boolean;
  error: string | null;

  setUser: (user: UserProfile, token: string) => void;
  logout: () => void;
  setShowAuthModal: (show: boolean) => void;
  setAuthStep: (step: "email" | "code" | "success") => void;
  setAuthEmail: (email: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  resetAuth: () => void;
  updateCredits: (credits: number) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      showAuthModal: false,
      authStep: "email",
      authEmail: "",
      isLoading: false,
      error: null,

      setUser: (user, token) =>
        set({ user, token, isAuthenticated: true, showAuthModal: false, error: null }),

      logout: () =>
        set({ user: null, token: null, isAuthenticated: false }),

      setShowAuthModal: (show) =>
        set({ showAuthModal: show, error: null }),

      setAuthStep: (step) => set({ authStep: step }),
      setAuthEmail: (email) => set({ authEmail: email }),
      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),

      resetAuth: () =>
        set({
          authStep: "email",
          authEmail: "",
          error: null,
          isLoading: false,
        }),

      updateCredits: (credits) =>
        set((state) => ({
          user: state.user ? { ...state.user, credits } : null,
        })),
    }),
    {
      name: "tiktok-ai-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
