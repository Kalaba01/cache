import FilterChip from "@/components/FilterChip";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { CURRENCIES, useSettings } from "@/context/settings";
import { useTheme } from "@/hooks/use-theme";
import { resetExpenses } from "@/store/expenses-store";
import { Link } from "expo-router";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { currency, setCurrency } = useSettings();

  function confirmReset() {
    Alert.alert(
      "Reset all expenses?",
      "Your expenses will be deleted and the sample expenses will come back.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Reset", style: "destructive", onPress: resetExpenses },
      ],
    );
  }

  const cardStyle = [
    styles.card,
    { backgroundColor: theme.card, borderColor: theme.border },
  ];

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.md + insets.bottom },
      ]}
    >
      <View style={cardStyle}>
        <Text style={[styles.label, { color: theme.muted }]}>Account</Text>
        <Text style={[styles.value, { color: theme.text }]}>Not signed in</Text>
      </View>

      <View style={cardStyle}>
        <Text style={[styles.label, { color: theme.muted }]}>Currency</Text>
        <View style={styles.chips}>
          {CURRENCIES.map((c) => (
            <FilterChip
              key={c}
              label={c}
              selected={currency === c}
              onPress={() => setCurrency(c)}
            />
          ))}
        </View>
        <Text style={[styles.hint, { color: theme.muted }]}>
          Only the label next to amounts changes. Cache does not convert money.
        </Text>
      </View>

      <View style={cardStyle}>
        <Text style={[styles.label, { color: theme.muted }]}>Data</Text>
        <Pressable
          onPress={confirmReset}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.dangerButton,
            { borderColor: theme.danger },
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.dangerText, { color: theme.danger }]}>
            Reset to sample expenses
          </Text>
        </Pressable>
      </View>

      <View style={cardStyle}>
        <Link href="/about" style={[styles.link, { color: theme.primary }]}>
          About Cache
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.md, gap: Spacing.md },
  card: {
    padding: Spacing.md,
    gap: Spacing.sm,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  label: { fontSize: FontSize.small },
  value: { fontSize: FontSize.body, fontWeight: "bold" },
  chips: { flexDirection: "row", gap: Spacing.sm },
  hint: { fontSize: FontSize.small },
  dangerButton: {
    paddingVertical: Spacing.sm + 4,
    borderRadius: Radius.pill,
    borderWidth: 1,
    alignItems: "center",
  },
  dangerText: { fontSize: FontSize.body, fontWeight: "bold" },
  pressed: { opacity: 0.6 },
  link: { fontSize: FontSize.body, fontWeight: "bold" },
});
