import { useHeaderOptions } from "@/hooks/use-header-options";
import { Stack } from "expo-router";

export default function ProfileLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen name="index" options={{ title: "Profile" }} />
    </Stack>
  );
}
