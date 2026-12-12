import CancelButton from "@/components/CancelButton";
import EmptyState from "@/components/EmptyState";
import ExpenseForm from "@/components/ExpenseForm";
import LoadingScreen from "@/components/LoadingScreen";
import { useExpense, useExpensesStore } from "@/store/expenses-store";
import type { ExpenseFormValues } from "@/types";
import { formToExpense, toFormValues } from "@/utils/expense-form";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

export default function EditExpenseScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const status = useExpensesStore((s) => s.status);
  const updateExpense = useExpensesStore((s) => s.updateExpense);
  const expense = useExpense(id);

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

  if (status === "idle" || status === "loading") {
    return (
      <>
        {header}
        <LoadingScreen />
      </>
    );
  }

  if (status === "error" || !expense) {
    return (
      <>
        {header}
        <EmptyState
          title={
            status === "error" ? "Could not load expenses" : "Expense not found"
          }
          message={
            status === "error"
              ? "Close this and try again from the list."
              : "It may have been deleted, or the link is wrong."
          }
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
