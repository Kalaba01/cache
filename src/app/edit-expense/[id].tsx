import CancelButton from "@/components/CancelButton";
import EmptyState from "@/components/EmptyState";
import ExpenseForm from "@/components/ExpenseForm";
import { getExpense } from "@/data/api";
import { useExpensesStore } from "@/store/expenses-store";
import type { ExpenseFormValues } from "@/types";
import { formToExpense, toFormValues } from "@/utils/expense-form";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

export default function EditExpenseScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const updateExpense = useExpensesStore((s) => s.updateExpense);
  const expense = getExpense(id);

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace({ pathname: "/expense/[id]", params: { id } });
    }
  }

  async function update(values: ExpenseFormValues) {
    await updateExpense(id, formToExpense(values));
    close();
  }

  const header = (
    <Stack.Screen
      options={{
        headerTitleAlign: "center",
        headerLeft: () => <CancelButton onPress={close} />,
      }}
    />
  );

  if (!expense) {
    return (
      <>
        {header}
        <EmptyState
          title="Expense not found"
          message="It may have been deleted, or the link is wrong."
        />
      </>
    );
  }

  return (
    <>
      {header}
      <ExpenseForm
        initialValues={toFormValues(expense)}
        submitLabel="Save changes"
        onSubmit={update}
      />
    </>
  );
}
