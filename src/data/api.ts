import type { Expense } from "@/types";
import { expenses } from "./expenses";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchExpenses(
  options: { fail?: boolean } = {},
): Promise<Expense[]> {
  await wait(800);
  if (options.fail) throw new Error("Could not load expenses");
  return [...expenses];
}

export function getExpense(id: string): Expense | undefined {
  return expenses.find((expense) => expense.id === id);
}

export async function saveExpense(
  input: Omit<Expense, "id">,
): Promise<Expense> {
  await wait(600);
  const expense: Expense = { ...input, id: Date.now().toString() };
  expenses.push(expense);
  return expense;
}

export async function updateExpense(
  id: string,
  input: Omit<Expense, "id">,
): Promise<Expense> {
  await wait(600);
  const index = expenses.findIndex((expense) => expense.id === id);
  if (index === -1) throw new Error("Expense not found");
  const updated: Expense = { ...input, id };
  expenses[index] = updated;
  return updated;
}

export async function deleteExpense(id: string): Promise<void> {
  await wait(400);
  const index = expenses.findIndex((expense) => expense.id === id);
  if (index !== -1) expenses.splice(index, 1);
}
