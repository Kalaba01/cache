import type { Category } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type Currency = "BAM" | "EUR" | "USD";
export const CURRENCIES: Currency[] = ["BAM", "EUR", "USD"];

export const CURRENCY_LABELS: Record<Currency, string> = {
  BAM: "KM",
  EUR: "EUR",
  USD: "USD",
};

type SettingsState = {
  currency: Currency;
  lastCategory: Category | null;
  setCurrency: (currency: Currency) => void;
  setLastCategory: (category: Category) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      currency: "BAM",
      lastCategory: null,
      setCurrency: (currency) => set({ currency }),
      setLastCategory: (category) => set({ lastCategory: category }),
    }),
    {
      name: "cache-settings",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        currency: state.currency,
        lastCategory: state.lastCategory,
      }),
      version: 1,
    },
  ),
);
