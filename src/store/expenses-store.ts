import { fetchExpenses } from "@/data/api";
import type { Expense } from "@/types";
import { create } from "zustand";

export type LoadStatus = "idle" | "loading" | "error" | "ready";

type ExpensesState = {
  expenses: Expense[];
  status: LoadStatus;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
};

export const useExpensesStore = create<ExpensesState>()((set, get) => ({
  expenses: [],
  status: "idle",

  load: async () => {
    if (get().status === "loading") return;
    set({ status: "loading" });
    try {
      const expenses = await fetchExpenses();
      set({ expenses, status: "ready" });
    } catch {
      set({ status: "error" });
    }
  },

  refresh: async () => {
    try {
      const expenses = await fetchExpenses();
      set({ expenses, status: "ready" });
    } catch {
      // osvježavanje nije uspjelo, stara lista ostaje
    }
  },
}));
