import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import type { Allergy } from "../types";
import { ALLERGY_SEVERITY_LABELS, formatAddedOn } from "../utils/formatters";

interface AllergyCardProps {
  allergy: Allergy;
  onDelete?: () => void;
  deleting?: boolean;
}

export function AllergyCard({ allergy, onDelete, deleting }: AllergyCardProps) {
  const isSevere = allergy.severity === "life_threatening";

  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text weight="semibold" style={styles.name}>
          {allergy.name}
        </Text>
        <Text weight="regular" style={styles.date}>
          {formatAddedOn(allergy.created_at)}
        </Text>
        <Text
          weight="medium"
          style={[styles.severity, isSevere ? styles.severe : styles.mild]}
        >
          {ALLERGY_SEVERITY_LABELS[allergy.severity]}
        </Text>
      </View>
      <TouchableOpacity
        onPress={onDelete}
        disabled={deleting || !onDelete}
        hitSlop={8}
        style={styles.deleteButton}
      >
        <Ionicons name="trash-outline" size={24} color={Colors.red500} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: Colors.homeneutral,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 79,
    alignItems: "center",
    gap: 12,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.8,
    color: "#1A1A1A",
  },
  date: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#9DA4AE",
  },
  severity: {
    fontSize: 12,
    lineHeight: 20,
  },
  severe: {
    color: "#D92D20",
  },
  mild: {
    color: "#DC6803",
  },
  deleteButton: {
    padding: 4,
  },
});
