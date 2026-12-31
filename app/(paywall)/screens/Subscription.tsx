import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import {
  cycleLabels,
  cycleSavings,
  cycleSuffix,
  plans,
  shortPrice,
  type BillingCycle,
} from "@/features/subscription/constants/plans";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Pressable as RNPressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

const CYCLES: BillingCycle[] = ["monthly", "quarterly", "annual"];

export default function Subscription() {
  const router = useAppRouter();
  const [cycle, setCycle] = useState<BillingCycle>("monthly");

  return (
    <Screen>
      {/* <GreetingHeader /> */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.titleRow}>
          <BackButton style={{ marginBottom: 0 }} />
          <Text weight="semibold" style={styles.title}>
            Choose Your Plan
          </Text>
        </View>
        <Text weight="regular" style={styles.subtitle}>
          Save on consultations, medications, and lab tests
        </Text>

        <View style={styles.cycles}>
          {CYCLES.map((c) => {
            const active = c === cycle;
            return (
              <RNPressable
                key={c}
                onPress={() => setCycle(c)}
                style={[styles.cycle, active && styles.cycleActive]}
              >
                <Text
                  weight={active ? "medium" : "regular"}
                  style={[styles.cycleText, active && { color: "white" }]}
                >
                  {cycleLabels[c]}
                </Text>
              </RNPressable>
            );
          })}
        </View>

        {plans.map((p) => {
          const savings = cycleSavings[cycle];
          return (
            <View key={p.id} style={styles.card}>
              <View style={{ gap: 8 }}>
                <View style={styles.cardHeader}>
                  <Text weight="semibold" style={styles.planName}>
                    {p.name}
                  </Text>
                  {p.badge && (
                    <View style={styles.badge}>
                      <Text weight="medium" style={styles.badgeText}>
                        {p.badge}
                      </Text>
                    </View>
                  )}
                </View>
                <Text weight="regular" style={styles.tagline}>
                  {p.tagline}
                </Text>
              </View>

              <View style={{ gap: 16 }}>
                <Text weight="semibold" style={styles.price}>
                  {shortPrice(p.prices[cycle])}/{cycleSuffix[cycle]}
                </Text>
                {savings && (
                  <Text weight="regular" style={styles.savings}>
                    {savings}
                  </Text>
                )}
                <View style={{ gap: 8 }}>
                  {p.features.map((f) => (
                    <View key={f} style={styles.feature}>
                      <Ionicons
                        name="checkmark-circle-outline"
                        size={20}
                        color="#155EEF"
                      />
                      <Text weight="regular" style={styles.featureText}>
                        {f}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <Pressable
                style={styles.select}
                onPress={() => router.toUpgradePlan({ plan: p.id, cycle })}
              >
                <Text weight="medium" style={styles.selectText}>
                  Select {p.name}
                </Text>
                <Ionicons name="arrow-forward" size={20} color="white" />
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 16, paddingBottom: 40 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  title: {
    fontSize: 18,
    lineHeight: 19.8,
    letterSpacing: -0.8,
    color: "#161A1D",
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 19.2,
    letterSpacing: -0.8,
    color: "#155EEF",
  },
  cycles: { flexDirection: "row", gap: 8 },
  cycle: {
    flex: 1,
    height: 45,
    borderRadius: 16,
    backgroundColor: "#FAFAFA",
    alignItems: "center",
    justifyContent: "center",
  },
  cycleActive: { backgroundColor: "#155EEF" },
  cycleText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1A1A1A",
  },
  card: {
    borderWidth: 1,
    borderColor: "#D2D6DB",
    borderRadius: 16,
    padding: 14,
    gap: 24,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  planName: {
    fontSize: 20,
    lineHeight: 20,
    letterSpacing: -0.8,
    color: "#161A1D",
  },
  badge: {
    backgroundColor: "#155EEF",
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { color: "white", fontSize: 12, lineHeight: 14.4 },
  tagline: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#155EEF",
  },
  price: {
    fontSize: 20,
    lineHeight: 20,
    letterSpacing: -0.8,
    color: "#1A1A1A",
  },
  savings: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#039855",
  },
  feature: { flexDirection: "row", alignItems: "center", gap: 8 },
  featureText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#155EEF",
  },
  select: {
    height: 52,
    borderRadius: 16,
    backgroundColor: "#155EEF",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  selectText: {
    color: "white",
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.2,
  },
});
