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
  └── +not-found
*/
import { useTheme } from "@/hooks/use-theme";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: "About" }} />
      </Stack>
    </>
  );
}
