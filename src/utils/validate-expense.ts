import type { ExpenseFormValues } from "@/types";
import { today } from "@/utils/format";

export type ExpenseFormErrors = Partial<
  Record<keyof ExpenseFormValues, string>
>;

// '11,5' -> 11.5
export function parseAmount(text: string): number {
  return Number(text.trim().replace(",", "."));
}

function isRealDate(date: string): boolean {
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return (
    dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d
  );
}

export function validateExpense(
  values: ExpenseFormValues,
  todayDate: string = today(),
): ExpenseFormErrors {
  const errors: ExpenseFormErrors = {};

  const title = values.title.trim();
  if (title.length === 0) {
    errors.title = "Enter a title.";
  } else if (title.length > 60) {
    errors.title = "The title can have at most 60 characters.";
  }

  const date = values.date.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.date = "Use the format YYYY-MM-DD, for example 2026-10-23.";
  } else if (!isRealDate(date)) {
    errors.date = "This date does not exist.";
  } else if (date > todayDate) {
    errors.date = "The date cannot be in the future.";
  }

  const amountText = values.amount.trim().replace(",", ".");
  const amount = Number(amountText);
  if (amountText === "") {
    errors.amount = "Enter an amount.";
  } else if (Number.isNaN(amount)) {
    errors.amount = "Enter a number, for example 12.50.";
  } else if (amount <= 0) {
    errors.amount = "The amount must be greater than 0.";
  } else if (!/^\d*(\.\d{0,2})?$/.test(amountText)) {
    errors.amount = "Use at most two decimals.";
  }

  if (values.category === null) {
    errors.category = "Choose a category.";
  }

  if (values.hasNote && values.note.trim().length > 200) {
    errors.note = "The note can have at most 200 characters.";
  }

  return errors;
}
