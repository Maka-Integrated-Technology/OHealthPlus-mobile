import Pressable from "@/components/Pressable";
import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import { StyleSheet, View } from "react-native";
import type { CompletedLabTest } from "../types";

interface CompletedTestCardProps {
  test: CompletedLabTest;
  onViewResults: () => void;
}

export default function CompletedTestCard({
  test,
  onViewResults,
}: CompletedTestCardProps) {
  return (
    <View style={styles.card}>
      <Text weight="bold" style={styles.title}>
        {test.testName}
      </Text>
      <Text weight="regular" style={styles.labName}>
        {test.labName}
      </Text>
      <Text weight="regular" style={styles.completedLabel}>
        {test.completedDateLabel}
      </Text>

      <Pressable onPress={onViewResults} style={styles.viewButton}>
        <Text weight="semibold" style={styles.viewText}>
          View Results
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: Colors.neutral200,
    borderRadius: 12,
    padding: 16,
    gap: 4,
  },
  title: {
    fontSize: 16,
    lineHeight: 28,
    color: "#1F2A37",
  },
  labName: {
    fontSize: 14,
    lineHeight: 20,
    color: "#4D5761",
  },
  completedLabel: {
    fontSize: 14,
    lineHeight: 20,
    color: "#6C737F",
    marginTop: 8,
  },
  viewButton: {
    marginTop: 16,
    height: 39,
    borderWidth: 1.276,
    borderColor: "#E2E8F0",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  viewText: { fontSize: 14, lineHeight: 20, color: "#1F2A37" },
});
