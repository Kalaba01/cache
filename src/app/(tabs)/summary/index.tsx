import EmptyState from "@/components/EmptyState";
import LoadingScreen from "@/components/LoadingScreen";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useFormatMoney } from "@/context/settings";
import { useTheme } from "@/hooks/use-theme";
import { useExpensesStore } from "@/store/expenses-store";
import type { Expense } from "@/types";
import { CATEGORIES } from "@/types";
import { formatMonth, shiftMonth, today } from "@/utils/format";
import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function latestMonth(expenses: Expense[]): string {
  if (expenses.length === 0) return today().slice(0, 7);
  const newest = expenses.reduce((a, b) => (b.date > a.date ? b : a));
  return newest.date.slice(0, 7);
}

export default function SummaryScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const expenses = useExpensesStore((s) => s.expenses);
  const status = useExpensesStore((s) => s.status);
  const [pickedMonth, setPickedMonth] = useState<string | null>(null);
  const money = useFormatMoney();

  if (status === "idle" || status === "loading") {
    return <LoadingScreen />;
  }

  if (status === "error") {
    return (
      <EmptyState
        title="Could not load expenses"
        message="Go to the Expenses tab and tap Try again."
      />
    );
  }

  if (expenses.length === 0) {
    return (
      <EmptyState
        title="No expenses yet"
        message="Add an expense and your summary will appear here."
      />
    );
  }

  const month = pickedMonth ?? latestMonth(expenses);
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
  const biggest =
    inMonth.length > 0
      ? inMonth.reduce((a, b) => (b.amount > a.amount ? b : a))
      : undefined;

  return (
    <ScrollView
      contentContainerStyle={[
        styles.content,
        { paddingBottom: Spacing.md + insets.bottom },
      ]}
    >
      <View style={styles.monthRow}>
        <Pressable
          onPress={() => setPickedMonth(shiftMonth(month, -1))}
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
          onPress={() => setPickedMonth(shiftMonth(month, 1))}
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
              {money(total)}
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
                    {money(row.amount)}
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
                {biggest.title} · {money(biggest.amount)}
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
