import FilterChip from "@/components/FilterChip";
import FormField from "@/components/FormField";
import { FontSize, Radius, Spacing } from "@/constants/theme";
import { saveExpense } from "@/data/api";
import { useTheme } from "@/hooks/use-theme";
import type { ExpenseFormValues } from "@/types";
import { CATEGORIES } from "@/types";
import { emptyExpenseValues, formToExpense } from "@/utils/expense-form";
import type { ExpenseFormErrors } from "@/utils/validate-expense";
import { validateExpense } from "@/utils/validate-expense";
import { Stack, useRouter } from "expo-router";
import { useHeaderHeight } from "expo-router/react-navigation";
import { useRef, useState } from "react";
import type { TextInputInstance } from "react-native";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function NewExpenseScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const [values, setValues] = useState<ExpenseFormValues>(emptyExpenseValues);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const dateRef = useRef<TextInputInstance>(null);
  const amountRef = useRef<TextInputInstance>(null);

  const errors = validateExpense(values);
  const shown: ExpenseFormErrors = submitted ? errors : {};

  function set<K extends keyof ExpenseFormValues>(
    key: K,
    value: ExpenseFormValues[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function close() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  async function save() {
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    if (savingRef.current) return;

    savingRef.current = true;
    setSaving(true);
    try {
      await saveExpense(formToExpense(values));
      close();
    } catch {
      savingRef.current = false;
      setSaving(false);
      Alert.alert("Could not save", "Please try again.");
    }
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerTitleAlign: "center",
          headerLeft: () => (
            <Pressable
              onPress={close}
              accessibilityRole="button"
              hitSlop={8}
              style={styles.cancel}
            >
              <Text style={[styles.headerButton, { color: theme.primary }]}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior="padding"
        keyboardVerticalOffset={headerHeight}
      >
        <ScrollView
          contentContainerStyle={[
            styles.screen,
            { paddingBottom: Spacing.md + insets.bottom },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          <View style={styles.fields}>
            <FormField
              label="Title"
              placeholder="Groceries"
              value={values.title}
              onChangeText={(text) => set("title", text)}
              error={shown.title}
              autoCapitalize="sentences"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => dateRef.current?.focus()}
            />
            <FormField
              ref={dateRef}
              label="Date (YYYY-MM-DD)"
              placeholder="2026-10-23"
              value={values.date}
              onChangeText={(text) => set("date", text)}
              error={shown.date}
              keyboardType="numbers-and-punctuation"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => amountRef.current?.focus()}
            />
            <FormField
              ref={amountRef}
              label="Amount (KM)"
              placeholder="0.00"
              value={values.amount}
              onChangeText={(text) => set("amount", text)}
              error={shown.amount}
              keyboardType="decimal-pad"
              returnKeyType="done"
            />

            <View style={styles.group}>
              <Text style={[styles.groupLabel, { color: theme.text }]}>
                Category
              </Text>
              <View style={styles.chips}>
                {CATEGORIES.map((c) => (
                  <FilterChip
                    key={c}
                    label={c}
                    selected={values.category === c}
                    onPress={() => set("category", c)}
                  />
                ))}
              </View>
              {shown.category ? (
                <Text style={[styles.error, { color: theme.danger }]}>
                  {shown.category}
                </Text>
              ) : null}
            </View>

            <View style={styles.switchRow}>
              <Text style={[styles.groupLabel, { color: theme.text }]}>
                Add a note
              </Text>
              <Switch
                value={values.hasNote}
                onValueChange={(on) => set("hasNote", on)}
                trackColor={{ false: theme.border, true: theme.primary }}
                ios_backgroundColor={theme.border}
                accessibilityLabel="Add a note"
              />
            </View>

            {values.hasNote ? (
              <FormField
                label="Note"
                placeholder="Weekly shopping"
                value={values.note}
                onChangeText={(text) => set("note", text)}
                error={shown.note}
                autoCapitalize="sentences"
                multiline
                style={styles.note}
              />
            ) : null}
          </View>

          <Pressable
            onPress={save}
            disabled={saving}
            accessibilityRole="button"
            accessibilityState={{ busy: saving, disabled: saving }}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: theme.primary },
              (pressed || saving) && styles.pressed,
            ]}
          >
            {saving ? (
              <ActivityIndicator color={theme.onPrimary} />
            ) : (
              <Text style={[styles.buttonText, { color: theme.onPrimary }]}>
                Save expense
              </Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: {
    flexGrow: 1,
    padding: Spacing.md,
    gap: Spacing.lg,
    justifyContent: "space-between",
  },
  fields: { gap: Spacing.md },
  note: { minHeight: 96, textAlignVertical: "top" },
  group: { gap: Spacing.sm },
  groupLabel: { fontSize: FontSize.small, fontWeight: "bold" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  error: { fontSize: FontSize.small },
  cancel: { paddingRight: Spacing.md },
  headerButton: { fontSize: FontSize.body },
  button: {
    minHeight: 48,
    paddingVertical: Spacing.sm + 4,
    borderRadius: Radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { fontSize: FontSize.body, fontWeight: "bold" },
  pressed: { opacity: 0.6 },
});
