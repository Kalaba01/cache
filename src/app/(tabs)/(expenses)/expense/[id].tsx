import EmptyState from "@/components/EmptyState";
import ExpenseDetails from "@/components/ExpenseDetails";
import LoadingScreen from "@/components/LoadingScreen";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { useExpense, useExpensesStore } from "@/store/expenses-store";
import { Link, Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

export default function ExpenseDetailsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const status = useExpensesStore((s) => s.status);
  const expense = useExpense(id);

  function backToList() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  if (status === "idle" || status === "loading") {
    return (
      <>
        <Stack.Screen options={{ title: "" }} />
        <LoadingScreen />
      </>
    );
  }

  if (status === "error") {
    return (
      <>
        <Stack.Screen options={{ title: "" }} />
        <EmptyState
          title="Could not load expenses"
          message="Go back to the list and tap Try again."
        />
      </>
    );
  }

  if (!expense) {
    return (
      <>
        <Stack.Screen options={{ title: "Not found" }} />
        <EmptyState
          title="Expense not found"
          message="It may have been deleted, or the link is wrong."
        />
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: expense.title,
          headerRight: () => (
            <Link
              href={{
                pathname: "/edit-expense/[id]",
                params: { id: expense.id },
              }}
              style={[styles.headerLink, { color: theme.primary }]}
            >
              Edit
            </Link>
          ),
        }}
      />
      <ExpenseDetails expense={expense}>
        <Pressable
          onPress={backToList}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            { borderColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.buttonText, { color: theme.primary }]}>
            Back to the list
          </Text>
        </Pressable>
      </ExpenseDetails>
    </>
  );
}

const styles = StyleSheet.create({
  headerLink: { fontSize: FontSize.body, fontWeight: "bold" },
  button: {
    paddingVertical: Spacing.sm + 4,
    borderRadius: Radius.pill,
    borderWidth: 1,
    alignItems: "center",
  },
  pressed: { opacity: 0.6 },
  buttonText: { fontSize: FontSize.body, fontWeight: "bold" },
});
