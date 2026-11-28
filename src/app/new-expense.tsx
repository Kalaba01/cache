import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Stack, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NewExpenseScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <Pressable onPress={close} accessibilityRole="button" hitSlop={8}>
              <Text style={[styles.headerButton, { color: theme.primary }]}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />
      <View
        style={[styles.screen, { paddingBottom: Spacing.md + insets.bottom }]}
      >
        <Text style={[styles.text, { color: theme.muted }]}>
          The form for a new expense comes in Week 9.
        </Text>
        <Pressable
          onPress={close}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
            Done
          </Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: Spacing.md,
    gap: Spacing.lg,
    justifyContent: "space-between",
  },
  text: { fontSize: FontSize.body },
  headerButton: { fontSize: FontSize.body },
  button: {
    paddingVertical: Spacing.sm + 4,
    borderRadius: Radius.pill,
    alignItems: "center",
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "bold" },
  pressed: { opacity: 0.6 },
});
