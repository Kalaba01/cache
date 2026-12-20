import { sampleExpenses } from "@/data/sample-expenses";
import type { Expense } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type NewExpense = Omit<Expense, "id">;

type ExpensesState = {
  expenses: Expense[];
  hydrated: boolean;
  addExpense: (input: NewExpense) => Expense;
  updateExpense: (id: string, input: NewExpense) => void;
  deleteExpense: (id: string) => void;
};

export const useExpensesStore = create<ExpensesState>()(
  persist(
    (set) => ({
      expenses: sampleExpenses,
      hydrated: false,

      addExpense: (input) => {
        const expense: Expense = { ...input, id: String(Date.now()) };
        set((s) => ({ expenses: [expense, ...s.expenses] }));
        return expense;
      },

      updateExpense: (id, input) => {
        set((s) => ({
          expenses: s.expenses.map((e) => (e.id === id ? { ...input, id } : e)),
        }));
      },

      deleteExpense: (id) => {
        set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) }));
      },
    }),
    {
      name: "cache-expenses",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ expenses: state.expenses }),
      version: 1,
      onRehydrateStorage: () => () => {
        useExpensesStore.setState({ hydrated: true });
      },
    },
  ),
);

export function useExpense(id: string) {
  return useExpensesStore((s) => s.expenses.find((e) => e.id === id));
}

export async function resetExpenses() {
  await useExpensesStore.persist.clearStorage();
  useExpensesStore.setState({ expenses: sampleExpenses });
}
