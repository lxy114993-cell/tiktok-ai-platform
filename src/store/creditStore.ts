"use client";

import { create } from "zustand";
import { creditsApi } from "@/lib/api";

interface CreditState {
  balance: number;
  isLoading: boolean;
  error: string | null;

  fetchBalance: () => Promise<void>;
  setBalance: (balance: number) => void;
  deductCredits: (amount: number) => void;
}

export const useCreditStore = create<CreditState>((set) => ({
  balance: 0,
  isLoading: false,
  error: null,

  fetchBalance: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await creditsApi.getBalance();
      set({ balance: data.balance, isLoading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "获取积分失败",
        isLoading: false,
      });
    }
  },

  setBalance: (balance) => set({ balance }),

  deductCredits: (amount) =>
    set((state) => ({ balance: Math.max(0, state.balance - amount) })),
}));
