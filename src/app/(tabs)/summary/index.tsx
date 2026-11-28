import EmptyState from "@/components/EmptyState";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { expenses } from "@/data/expenses";
import { useTheme } from "@/hooks/use-theme";
import { CATEGORIES } from "@/types";
import { formatMonth, shiftMonth } from "@/utils/format";
import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function latestMonth(): string {
  const newest = [...expenses].sort((a, b) => b.date.localeCompare(a.date))[0];
  return newest
    ? newest.date.slice(0, 7)
    : new Date().toISOString().slice(0, 7);
}

export default function SummaryScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [month, setMonth] = useState(latestMonth);

  const inMonth = expenses.filter((e) => e.date.startsWith(month));
  const total = inMonth.reduce((sum, e) => sum + e.amount, 0);

  const byCategory = CATEGORIES.map((category) => ({
    category,
    amount: inMonth
      .filter((e) => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0),
  }))
    .filter((row) => row.amount > 0)
    .sort((a, b) => b.amount - a.amount);

  const max = byCategory.length > 0 ? byCategory[0].amount : 0;
  const biggest = [...inMonth].sort((a, b) => b.amount - a.amount)[0];

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.md + insets.bottom },
      ]}
    >
      <View style={styles.monthRow}>
        <Pressable
          onPress={() => setMonth((m) => shiftMonth(m, -1))}
          accessibilityRole="button"
          accessibilityLabel="Previous month"
          hitSlop={12}
        >
          <Text style={[styles.arrow, { color: theme.primary }]}>‹</Text>
        </Pressable>
        <Text style={[styles.monthTitle, { color: theme.text }]}>
          {formatMonth(month)}
        </Text>
        <Pressable
          onPress={() => setMonth((m) => shiftMonth(m, 1))}
          accessibilityRole="button"
          accessibilityLabel="Next month"
          hitSlop={12}
        >
          <Text style={[styles.arrow, { color: theme.primary }]}>›</Text>
        </Pressable>
      </View>

      {inMonth.length === 0 ? (
        <EmptyState
          title="No expenses this month"
          message="Pick another month with the arrows."
        />
      ) : (
        <>
          <View style={styles.totalBox}>
            <Text style={[styles.total, { color: theme.text }]}>
              {total.toFixed(2)} KM
            </Text>
            <Text style={{ color: theme.muted }}>spent this month</Text>
          </View>

          <View style={styles.bars}>
            {byCategory.map((row) => (
              <View key={row.category} style={styles.barRow}>
                <View style={styles.barLabels}>
                  <Text style={[styles.barName, { color: theme.text }]}>
                    {row.category}
                  </Text>
                  <Text style={{ color: theme.muted }}>
                    {row.amount.toFixed(2)} KM
                  </Text>
                </View>
                <View style={[styles.track, { backgroundColor: theme.card }]}>
                  <View
                    style={[
                      styles.fill,
                      {
                        flex: row.amount / max,
                        backgroundColor: theme.primary,
                      },
                    ]}
                  />
                  <View style={{ flex: 1 - row.amount / max }} />
                </View>
              </View>
            ))}
          </View>

          {biggest ? (
            <View
              style={[
                styles.card,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={{ color: theme.muted }}>Biggest expense</Text>
              <Text style={[styles.barName, { color: theme.text }]}>
                {biggest.title} · {biggest.amount.toFixed(2)} KM
              </Text>
              <Link
                href={{ pathname: "/expense/[id]", params: { id: biggest.id } }}
                style={[styles.link, { color: theme.primary }]}
              >
                Open expense
              </Link>
            </View>
          ) : null}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: Spacing.md, gap: Spacing.lg, flexGrow: 1 },
  monthRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  arrow: { fontSize: FontSize.hero, paddingHorizontal: Spacing.sm },
  monthTitle: { fontSize: FontSize.title, fontWeight: "bold" },
  totalBox: { alignItems: "center", gap: Spacing.xs },
  total: { fontSize: FontSize.hero + 8, fontWeight: "bold" },
  bars: { gap: Spacing.md },
  barRow: { gap: Spacing.xs },
  barLabels: { flexDirection: "row", justifyContent: "space-between" },
  barName: { fontSize: FontSize.body, fontWeight: "bold" },
  track: {
    flexDirection: "row",
    height: 10,
    borderRadius: Radius.pill,
    overflow: "hidden",
  },
  fill: { borderRadius: Radius.pill },
  card: {
    padding: Spacing.md,
    gap: Spacing.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  link: { fontSize: FontSize.body, fontWeight: "bold", marginTop: Spacing.xs },
});
