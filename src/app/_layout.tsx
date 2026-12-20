/*
  Navigator tree

  Root Stack                         src/app/_layout.tsx
  ├── (tabs)  NativeTabs             src/app/(tabs)/_layout.tsx   headerShown: false
  │   ├── (expenses)  Stack          src/app/(tabs)/(expenses)/_layout.tsx
  │   │   ├── index                  /             expense list
  │   │   └── expense/[id]           /expense/4    expense details
  │   ├── summary  Stack             src/app/(tabs)/summary/_layout.tsx
  │   │   └── index                  /summary      totals per category
  │   └── profile  Stack             src/app/(tabs)/profile/_layout.tsx
  │       └── index                  /profile      currency, about
  ├── about                          /about
  ├── new-expense  (modal)           /new-expense  covers the tabs
  ├── edit-expense/[id]  (modal)     /edit-expense/4
  └── +not-found
*/
import { SettingsProvider } from "@/context/settings";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { useExpensesStore } from "@/store/expenses-store";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();
  const load = useExpensesStore((s) => s.load);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <SettingsProvider>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: "About" }} />
        <Stack.Screen
          name="new-expense"
          options={{ presentation: "modal", title: "New expense" }}
        />
        <Stack.Screen
          name="edit-expense/[id]"
          options={{ presentation: "modal", title: "Edit expense" }}
        />
      </Stack>
    </SettingsProvider>
  );
}
