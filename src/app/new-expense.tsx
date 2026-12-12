import CancelButton from "@/components/CancelButton";
import ExpenseForm from "@/components/ExpenseForm";
import { useExpensesStore } from "@/store/expenses-store";
import type { ExpenseFormValues } from "@/types";
import { emptyExpenseValues, formToExpense } from "@/utils/expense-form";
import { Stack, useRouter } from "expo-router";

export default function NewExpenseScreen() {
  const router = useRouter();
  const addExpense = useExpensesStore((s) => s.addExpense);

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  async function create(values: ExpenseFormValues) {
    await addExpense(formToExpense(values));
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
        initialValues={emptyExpenseValues()}
        submitLabel="Save expense"
        onSubmit={create}
      />
    </>
  );
}
