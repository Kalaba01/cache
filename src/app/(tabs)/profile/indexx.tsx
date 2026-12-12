import FilterChip from "@/components/FilterChip";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { CURRENCIES, useSettings } from "@/context/settings";
import { useTheme } from "@/hooks/use-theme";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { currency, setCurrency } = useSettings();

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
  link: { fontSize: FontSize.body, fontWeight: "bold" },
});
