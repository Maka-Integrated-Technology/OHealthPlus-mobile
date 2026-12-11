import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
}

export function EmptyState({ icon, title, subtitle }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <Ionicons name={icon} size={48} color={Colors.neutral600} />
      </View>
      <Text weight="semibold" style={styles.title}>
        {title}
      </Text>
      {subtitle ? (
        <Text weight="regular" style={styles.subtitle}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 12,
    paddingHorizontal: 32,
    gap: 8,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.8,
    color: "#4D5761",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#4D5761",
    textAlign: "center",
  },
});
