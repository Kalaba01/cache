import { FontSize } from "@/constants/theme";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useTheme } from "@/hooks/use-theme";
import { Link, Stack } from "expo-router";

export const unstable_settings = {
  initialRouteName: "index",
};

export default function ExpensesLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{
          title: "Expenses",
          headerRight: () => (
            <Link
              href="/new-expense"
              style={{
                color: theme.primary,
                fontSize: FontSize.body,
                fontWeight: "bold",
              }}
            >
              Add
            </Link>
          ),
        }}
      />
      <Stack.Screen name="expense/[id]" options={{ title: "" }} />
    </Stack>
  );
}
