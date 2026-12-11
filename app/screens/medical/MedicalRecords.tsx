import DetailHeader from "@/components/DetailHeader";
import Screen from "@/components/Screen";
import { useAppRouter } from "@/config/route";
import { RecordRow } from "@/features/medical/components";
import MedBlend from "@/assets/icons/figma/med-blend.svg";
import MedDocument from "@/assets/icons/figma/med-document.svg";
import MedHealth from "@/assets/icons/figma/med-health.svg";
import MedHeart from "@/assets/icons/figma/med-heart.svg";
import type { ComponentType } from "react";
import type { SvgProps } from "react-native-svg";
import { ScrollView, StyleSheet, View } from "react-native";

export default function MedicalRecordsScreen() {
  const router = useAppRouter();

  const rows: {
    id: string;
    label: string;
    Icon: ComponentType<SvgProps>;
    onPress: () => void;
  }[] = [
    {
      id: "general",
      label: "General",
      Icon: MedHeart,
      onPress: () => router.toGeneralInformation(),
    },
    {
      id: "allergies",
      label: "Allergies",
      Icon: MedBlend,
      onPress: () => router.toAllergies(),
    },
    {
      id: "lab-results",
      label: "Lab Results",
      Icon: MedDocument,
      onPress: () => router.toLabResults(),
    },
    {
      id: "health-conditions",
      label: "Health Conditions",
      Icon: MedHealth,
      onPress: () => router.toHealthConditions(),
    },
    {
      // Inferred entry point: Figma has no frame linking to the tracker.
      id: "health-tracker",
      label: "Health Tracker",
      Icon: MedHealth,
      onPress: () => router.toHealthTracker(),
    },
  ];

  return (
    <Screen>
      <DetailHeader title="Medical Records" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.group}>
          {rows.map((row) => (
            <RecordRow
              key={row.id}
              Icon={row.Icon}
              label={row.label}
              onPress={row.onPress}
            />
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 24,
    paddingBottom: 40,
  },
  group: {
    gap: 12,
  },
});
