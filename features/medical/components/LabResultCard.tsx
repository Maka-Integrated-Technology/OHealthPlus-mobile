import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import type { LabResultSummary } from "../types";
import { formatNumericDate } from "../utils/formatters";

interface LabResultCardProps {
  result: LabResultSummary;
  onDownload?: () => void;
}

export function LabResultCard({ result, onDownload }: LabResultCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.iconWrapper}>
        <Ionicons name="document-text-outline" size={20} color={Colors.primary} />
      </View>
      <View style={styles.info}>
        <Text weight="semibold" style={styles.name}>
          {result.name}
        </Text>
        <Text weight="regular" style={styles.meta}>
          {formatNumericDate(result.result_date)}
        </Text>
        <Text weight="regular" style={styles.meta}>
          {result.lab_name}
        </Text>
      </View>
      <TouchableOpacity
        onPress={onDownload}
        disabled={!onDownload}
        hitSlop={8}
        style={styles.downloadButton}
      >
        <Ionicons name="download-outline" size={20} color={Colors.neutral} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 12,
    minHeight: 77,
    gap: 12,
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#D1E0FF",
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1B1B1D",
  },
  meta: {
    fontSize: 12,
    lineHeight: 14.4,
    letterSpacing: -0.2,
    color: "#7E7E7E",
  },
  downloadButton: {
    padding: 4,
  },
});
