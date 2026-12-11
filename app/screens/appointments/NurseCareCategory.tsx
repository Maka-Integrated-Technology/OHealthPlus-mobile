import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

type Category = {
  id: string;
  title: string;
  description: string;
  tags: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconBg: string;
  iconColor: string;
};

// Static copy straight from Figma ("Nurse care category").
const CATEGORIES: Category[] = [
  {
    id: "general",
    title: "General Nurse",
    description: "Skilled nursing care for general medical needs at home or hospital.",
    tags: "Post-illness recovery, medication management, vital monitoring",
    icon: "medkit-outline",
    iconBg: "#DBEAFE",
    iconColor: "#155DFC",
  },
  {
    id: "home",
    title: "Home Care Nurse",
    description: "Professional nursing support delivered in the comfort of your home.",
    tags: "Chronic condition management, wound care, daily health monitoring",
    icon: "home-outline",
    iconBg: "rgba(203,251,241,0.5)",
    iconColor: "#009689",
  },
  {
    id: "elderly",
    title: "Elderly Caregiver",
    description: "Compassionate care and companionship for senior family members.",
    tags: "Daily living assistance, companionship, fall prevention, memory care",
    icon: "people-outline",
    iconBg: "#F3E8FF",
    iconColor: "#9810FA",
  },
  {
    id: "surgery",
    title: "Post-Surgery Caregiver",
    description: "Supports recovery, mobility assistance, and wound monitoring.",
    tags: "Post-op recovery, rehabilitation support, physiotherapy assistance",
    icon: "bandage-outline",
    iconBg: "rgba(255,237,212,0.8)",
    iconColor: "#F54900",
  },
  {
    id: "child",
    title: "Childcare Nurse",
    description: "Specialized pediatric nursing care for infants and children.",
    tags: "Newborn care, pediatric illness support, developmental monitoring",
    icon: "happy-outline",
    iconBg: "rgba(252,231,243,0.9)",
    iconColor: "#E60076",
  },
];

export default function NurseCareCategory() {
  const router = useAppRouter();
  const params = useLocalSearchParams<{ specialityId?: string; specialityName?: string }>();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <BackButton style={{ marginBottom: 0 }} />
            <Text weight="medium" style={styles.pageTitle}>
              Book Nurse/Caregiver
            </Text>
          </View>
          <View style={{ gap: 8 }}>
            <Text weight="semibold" style={styles.title}>
              What type of care do you need?
            </Text>
            <Text weight="medium" style={styles.sub}>
              Choose a care specialty to find the right caregiver for your needs.
            </Text>
          </View>
        </View>

        <View style={{ gap: 25 }}>
          {CATEGORIES.map((c) => {
            const active = c.id === selected;
            return (
              <Pressable
                key={c.id}
                onPress={() => setSelected(c.id)}
                style={[styles.card, active && styles.cardActive]}
              >
                <View style={[styles.icon, { backgroundColor: c.iconBg }]}>
                  <Ionicons name={c.icon} size={24} color={c.iconColor} />
                </View>
                <Text weight="semibold" style={styles.cardTitle}>
                  {c.title}
                </Text>
                <Text weight="medium" style={styles.cardDesc}>
                  {c.description}
                </Text>
                <Text weight="medium" style={styles.cardTags}>
                  {c.tags}
                </Text>
              </Pressable>
            );
          })}
          <Pressable
            disabled={!selected}
            style={[styles.cta, !selected && styles.ctaDisabled]}
            onPress={() =>
              router.toAvailabeleProfessionals({
                specialityId: params.specialityId,
                specialityName: params.specialityName ?? "Nurse",
              })
            }
          >
            <Text weight="medium" style={styles.ctaText}>
              Continue
            </Text>
            <Ionicons name="arrow-forward" size={20} color="white" />
          </Pressable>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, paddingBottom: 40, gap: 24 },
  header: { gap: 24 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  pageTitle: { fontSize: 16, lineHeight: 24, color: "#0F1A2E" },
  title: { fontSize: 18, lineHeight: 24, color: "#0F1A2E" },
  sub: { fontSize: 12, lineHeight: 20, color: "#5A7499" },
  card: { backgroundColor: "#F9F9F9", borderRadius: 10, padding: 20, borderWidth: 1, borderColor: "transparent" },
  cardActive: { backgroundColor: "rgba(26,115,216,0.1)", borderColor: "#1A73D8" },
  icon: { width: 48, height: 48, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  cardTitle: { fontSize: 16, lineHeight: 27, color: "#0F1A2E", marginTop: 12 },
  cardDesc: { fontSize: 14, lineHeight: 20, color: "#5A7499", marginTop: 4 },
  cardTags: { fontSize: 12, lineHeight: 16, color: "rgba(90,116,153,0.8)", marginTop: 8 },
  cta: {
    height: 44,
    borderRadius: 10,
    backgroundColor: "#1A73D8",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaDisabled: { backgroundColor: "rgba(26,115,216,0.5)" },
  ctaText: { color: "white", fontSize: 16, lineHeight: 24 },
});
