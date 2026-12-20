import CancelButton from "@/components/CancelButton";
import ExpenseForm from "@/components/ExpenseForm";
import { useExpensesStore } from "@/store/expenses-store";
import { useSettingsStore } from "@/store/settings-store";
import type { ExpenseFormValues } from "@/types";
import { emptyExpenseValues, formToExpense } from "@/utils/expense-form";
import { Stack, useRouter } from "expo-router";

export default function NewExpenseScreen() {
  const router = useRouter();
  const addExpense = useExpensesStore((s) => s.addExpense);
  const lastCategory = useSettingsStore((s) => s.lastCategory);
  const setLastCategory = useSettingsStore((s) => s.setLastCategory);

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  async function create(values: ExpenseFormValues) {
    const expense = addExpense(formToExpense(values));
    setLastCategory(expense.category);
    close();
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerTitleAlign: "center",
          headerLeft: () => <CancelButton onPress={close} />,
        }}
      />
      <ExpenseForm
        initialValues={emptyExpenseValues(lastCategory)}
        submitLabel="Save expense"
        onSubmit={create}
      />
    </>
  );
}
