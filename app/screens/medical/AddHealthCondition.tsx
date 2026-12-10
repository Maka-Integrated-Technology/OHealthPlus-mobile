import Button from "@/components/Button";
import DetailHeader from "@/components/DetailHeader";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import { useAddHealthConditions } from "@/features/medical/hooks/useMedical";
import Svg, { Polyline } from "react-native-svg";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const COMMON_CONDITIONS = [
  "Stroke",
  "Diabetes",
  "Hypertension",
  "Heart disease",
  "Cancer",
  "Kidney disease",
  "High Cholesterol",
  "High blood pressure",
];

export default function AddHealthConditionScreen() {
  const router = useAppRouter();
  const { mutateAsync: addConditions, isPending } = useAddHealthConditions();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (name: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  const handleSave = async () => {
    const names = Array.from(selected);
    if (names.length === 0) {
      Alert.alert("Select a condition", "Choose at least one condition to add.");
      return;
    }
    try {
      await addConditions({ names });
      router.back();
    } catch {
      Alert.alert("Couldn't save", "Please try again in a moment.");
    }
  };

  return (
    <Screen>
      <DetailHeader title="Health Conditions" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.list}>
          {COMMON_CONDITIONS.map((name) => {
            const checked = selected.has(name);
            return (
              <TouchableOpacity
                key={name}
                style={styles.row}
                activeOpacity={0.7}
                onPress={() => toggle(name)}
              >
                <Text weight="medium" style={styles.rowLabel}>
                  {name}
                </Text>
                <View style={[styles.checkbox, checked && styles.checkboxOn]}>
                  {checked && (
                    <Svg width={12} height={12} viewBox="0 0 12 12" fill="none">
                      <Polyline
                        points="2.5,6.2 5,8.6 9.5,3.6"
                        stroke="#155EEF"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}

          {/* Other → custom condition flow */}
          {/* Figma shows "Other" in its highlighted state (#FCFCFC, 0.5 #155EEF border); applied while pressed. */}
          <Pressable
            style={({ pressed }) => [styles.row, pressed && styles.rowActive]}
            onPress={() => router.toAddOtherCondition()}
          >
            {({ pressed }) => (
              <>
                <Text weight="medium" style={styles.rowLabel}>
                  Other
                </Text>
                <View style={[styles.checkbox, pressed && styles.checkboxActive]} />
              </>
            )}
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button size="lg" onPress={handleSave} disabled={isPending}>
          {isPending ? "Saving…" : "Save Condition"}
        </Button>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 12,
    paddingBottom: 24,
  },
  list: {
    gap: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    minHeight: 52,
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#F3F4F6",
    borderRadius: 16,
    padding: 16,
  },
  rowActive: {
    backgroundColor: "#FCFCFC",
    borderWidth: 0.5,
    borderColor: Colors.primary,
  },
  rowLabel: {
    flex: 1,
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.2,
    color: "#000000",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#D2D6DB",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxOn: {
    backgroundColor: "#EFF4FF",
    borderColor: "#2970FF",
  },
  checkboxActive: {
    backgroundColor: "#EFF4FF",
    borderColor: "#2970FF",
  },
  footer: {
    paddingVertical: 16,
  },
});
