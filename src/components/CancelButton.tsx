import { FontSize, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { Pressable, StyleSheet, Text } from "react-native";

type CancelButtonProps = { onPress: () => void };

export default function CancelButton({ onPress }: CancelButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      hitSlop={8}
      style={styles.button}
    >
      <Text style={[styles.text, { color: theme.primary }]}>Cancel</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { paddingRight: Spacing.md },
  text: { fontSize: FontSize.body },
});
