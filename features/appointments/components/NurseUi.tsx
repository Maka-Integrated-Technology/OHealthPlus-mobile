import { Text } from "@/components/Text";
import { Pressable as RNPressable, StyleSheet, View } from "react-native";

export const nurseFont = { fontFamily: "Inter-Regular" } as const;

export function SectionTitle({ children }: { children: string }) {
  return (
    <Text weight="semibold" style={styles.sectionTitle}>
      {children}
    </Text>
  );
}

export function Chip({
  label,
  sub,
  active,
  onPress,
}: {
  label: string;
  sub?: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <RNPressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text weight="medium" style={styles.chipText}>
        {label}
      </Text>
      {sub ? (
        <Text weight="regular" style={styles.chipSub}>
          {sub}
        </Text>
      ) : null}
    </RNPressable>
  );
}

export function FeeFooter({
  fee,
  cta,
  onPress,
  disabled,
  label = "Consultation Fee",
}: {
  fee: string;
  cta: string;
  onPress: () => void;
  disabled?: boolean;
  label?: string;
}) {
  return (
    <View style={styles.footer}>
      <View>
        <Text weight="regular" style={styles.feeLabel}>
          {label}
        </Text>
        <Text weight="semibold" style={styles.fee}>
          {fee}
        </Text>
      </View>
      <RNPressable onPress={onPress} disabled={disabled} style={[styles.cta, disabled && { opacity: 0.5 }]}>
        <Text weight="medium" style={styles.ctaText}>
          {cta}
        </Text>
      </RNPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#1A1A1A" },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "white",
    alignItems: "center",
    gap: 4,
  },
  chipActive: { backgroundColor: "#EFF4FF", borderColor: "#155EEF" },
  chipText: { fontSize: 14, lineHeight: 14, color: "#1F2A37" },
  chipSub: { fontSize: 12, lineHeight: 14.4, color: "#6C737F" },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    backgroundColor: "white",
  },
  feeLabel: { fontSize: 12, lineHeight: 14.4, color: "#6C737F" },
  fee: { fontSize: 18, lineHeight: 19.8, color: "#155EEF" },
  cta: { height: 52, paddingHorizontal: 32, borderRadius: 16, backgroundColor: "#155EEF", justifyContent: "center" },
  ctaText: { color: "white", fontSize: 16, lineHeight: 17.6, letterSpacing: -0.2 },
});
