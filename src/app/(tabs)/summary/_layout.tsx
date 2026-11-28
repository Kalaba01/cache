import { useHeaderOptions } from "@/hooks/use-header-options";
import { Stack } from "expo-router";

export default function SummaryLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="index" options={{ title: "Summary" }} />
    </Stack>
  );
}
