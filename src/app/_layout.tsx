import { SettingsProvider } from "@/context/settings";
import { useHeaderOptions } from "@/hooks/use-header-options";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const headerOptions = useHeaderOptions();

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
