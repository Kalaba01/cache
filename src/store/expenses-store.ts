import * as api from "@/data/api";
import type { Expense } from "@/types";
import { create } from "zustand";

export type LoadStatus = "idle" | "loading" | "error" | "ready";

type NewExpense = Omit<Expense, "id">;

type ExpensesState = {
  expenses: Expense[];
  status: LoadStatus;
  load: () => Promise<void>;
  refresh: () => Promise<void>;
  addExpense: (input: NewExpense) => Promise<Expense>;
  updateExpense: (id: string, input: NewExpense) => Promise<Expense>;
  deleteExpense: (id: string) => Promise<void>;
};

export const useExpensesStore = create<ExpensesState>()((set, get) => ({
  expenses: [],
  status: "idle",

  load: async () => {
    if (get().status === "loading") return;
    set({ status: "loading" });
    try {
      const expenses = await api.fetchExpenses();
      set({ expenses, status: "ready" });
    } catch {
      set({ status: "error" });
    }
  },

  refresh: async () => {
    try {
      const expenses = await api.fetchExpenses();
      set({ expenses, status: "ready" });
    } catch {}
  },

  addExpense: async (input) => {
    const created = await api.saveExpense(input);
    set((s) => ({ expenses: [created, ...s.expenses] }));
    return created;
  },

  updateExpense: async (id, input) => {
    const updated = await api.updateExpense(id, input);
    set((s) => ({
      expenses: s.expenses.map((e) => (e.id === id ? updated : e)),
    }));
    return updated;
  },

  deleteExpense: async (id) => {
    await api.deleteExpense(id);
    set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) }));
  },
}));

export function useExpense(id: string) {
  return useExpensesStore((s) => s.expenses.find((e) => e.id === id));
}
