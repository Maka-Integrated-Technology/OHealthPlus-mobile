import ChevronRight from "@/assets/icons/figma/chevron-right.svg";
import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentType } from "react";
import type { SvgProps } from "react-native-svg";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface RecordRowProps {
  /** Ionicons name (fallback) */
  icon?: keyof typeof Ionicons.glyphMap;
  /** Figma vector icon (preferred) */
  Icon?: ComponentType<SvgProps>;
  label: string;
  onPress?: () => void;
}

/** A single row on the Medical Records hub (icon + label + chevron). */
export function RecordRow({ icon, Icon, label, onPress }: RecordRowProps) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.7}>
      {Icon ? (
        <Icon width={20} height={20} color={Colors.primary} />
      ) : icon ? (
        <Ionicons name={icon} size={20} color={Colors.primary} />
      ) : null}
      <Text weight="medium" style={styles.label}>
        {label}
      </Text>
      <ChevronRight width={8} height={14} color={Colors.neutral300} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: Colors.homeneutral,
    borderRadius: 16,
    height: 52,
    paddingHorizontal: 16,
    gap: 12,
  },
  label: {
    flex: 1,
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#4D5761",
  },
});
