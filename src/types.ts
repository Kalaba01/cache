export const CATEGORIES = [
  "Food",
  "Transport",
  "Bills",
  "Shopping",
  "Health",
  "Fun",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;
  note?: string;
  receiptUri?: string;
};

export type ExpenseFormValues = {
  title: string;
  date: string;
  amount: string;
  category: Category | null;
  hasNote: boolean;
  note: string;
};
