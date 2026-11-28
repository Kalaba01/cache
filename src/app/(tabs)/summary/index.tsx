import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { StyleSheet, Text, View } from "react-native";

export default function SummaryScreen() {
  const theme = useTheme();

  return (
    <View style={styles.screen}>
      <Text style={[styles.text, { color: theme.text }]}>Summary</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: Spacing.md },
  text: { fontSize: FontSize.body },
});
