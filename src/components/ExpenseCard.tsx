import { FontSize, Radius, Spacing } from "@/constants/theme";
import { useFormatMoney } from "@/context/settings";
import { useTheme } from "@/hooks/use-theme";
import type { Expense } from "@/types";
import { formatDate } from "@/utils/format";
import type { StyleProp, ViewStyle } from "react-native";
import { Pressable, StyleSheet, Text } from "react-native";

type ExpenseCardProps = {
  expense: Expense;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  onLongPress?: () => void;
};

export default function ExpenseCard({
  expense,
  style,
  onPress,
  onLongPress,
}: ExpenseCardProps) {
  const theme = useTheme();
  const money = useFormatMoney();
  const amount = money(expense.amount);
  const date = formatDate(expense.date);

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      android_ripple={{ color: theme.border }}
      accessibilityRole="button"
      accessibilityLabel={`${expense.title}, ${amount}, ${expense.category}, ${date}`}
      accessibilityHint="Opens the expense. Long press to delete."
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.border },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.title, { color: theme.text }]} numberOfLines={1}>
        {expense.title}
      </Text>
      <Text style={[styles.amount, { color: theme.text }]}>{amount}</Text>
      <Text style={[styles.date, { color: theme.muted }]}>{date}</Text>

      <Text
        style={[
          styles.badge,
          { backgroundColor: theme.primary, color: theme.onPrimary },
        ]}
      >
        {expense.category}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.md,
    gap: Spacing.xs,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  pressed: { opacity: 0.6 },
  title: { fontSize: FontSize.body, fontWeight: "bold" },
  amount: { fontSize: FontSize.title, fontWeight: "bold" },
  date: { fontSize: FontSize.small },
  badge: {
    position: "absolute",
    top: -Spacing.sm,
    right: Spacing.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.pill,
    overflow: "hidden",
    fontSize: FontSize.small,
    fontWeight: "bold",
  },
});
