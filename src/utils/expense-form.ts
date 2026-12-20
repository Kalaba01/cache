import type { Category, Expense, ExpenseFormValues } from "@/types";
import { today } from "@/utils/format";
import { parseAmount } from "@/utils/validate-expense";

export function emptyExpenseValues(
  category: Category | null = null,
): ExpenseFormValues {
  return {
    title: "",
    date: today(),
    amount: "",
    category,
    hasNote: false,
    note: "",
  };
}

export function formToExpense(values: ExpenseFormValues): Omit<Expense, "id"> {
  const note = values.note.trim();
  return {
    title: values.title.trim(),
    amount: parseAmount(values.amount),
    category: values.category as Category,
    date: values.date.trim(),
    note: values.hasNote && note ? note : undefined,
  };
}

export function toFormValues(expense: Expense): ExpenseFormValues {
  return {
    title: expense.title,
    date: expense.date,
    amount: expense.amount.toFixed(2),
    category: expense.category,
    hasNote: Boolean(expense.note),
    note: expense.note ?? "",
  };
}
