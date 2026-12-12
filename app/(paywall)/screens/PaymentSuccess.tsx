import Button from "@/components/Button";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { plans, type PlanId } from "@/features/subscription/constants/plans";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";

export default function SubscriptionPaymentSuccess() {
  const router = useAppRouter();
  const { plan: planId } = useLocalSearchParams<{ plan?: PlanId; amount?: string }>();
  const plan = plans.find((p) => p.id === planId) ?? plans[2];

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.icon}>
            <Ionicons name="ribbon-outline" size={40} color="white" />
          </View>
          <Text weight="semibold" style={styles.title}>
            Plan Activated
          </Text>
          <Text weight="regular" style={styles.sub}>
            Welcome to {plan.name}. Your health journey just got better.
          </Text>
        </View>
        <Text weight="regular" style={styles.email}>
          A confirmation email has been sent to your registered email address with all the details.
        </Text>

        <View style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.cardRow}>
              <Text weight="semibold" style={styles.planName}>
                {plan.name}
              </Text>
              <View style={styles.active}>
                <Text weight="semibold" style={styles.activeText}>
                  Active
                </Text>
              </View>
            </View>
            <Text weight="regular" style={styles.muted}>
              Monthly Billing
            </Text>
          </View>
          <View style={styles.cardRow}>
            <Text weight="regular" style={styles.muted}>
              Next billing
            </Text>
            <Text weight="regular" style={styles.blue}>
              June 11, 2026
            </Text>
          </View>
        </View>

        <View style={[styles.card, { gap: 16 }]}>
          <Text weight="semibold" style={styles.coverage}>
            Your Coverage Includes:
          </Text>
          <View style={{ gap: 8 }}>
            {plan.features.map((f) => (
              <View key={f} style={styles.feature}>
                <Ionicons name="checkmark-circle-outline" size={20} color="#155EEF" />
                <Text weight="regular" style={styles.blue}>
                  {f}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      <Button onPress={() => router.toHome()} style={styles.cta}>
        Start Using Benefits
      </Button>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 48, gap: 19, paddingBottom: 24 },
  hero: { alignItems: "center", gap: 24 },
  icon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#155EEF",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 30, lineHeight: 30, color: "#1A1A1A", textAlign: "center" },
  sub: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8, color: "#1A1A1A", textAlign: "center" },
  email: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8, color: "#4D5761", textAlign: "center" },
  card: { borderWidth: 1, borderColor: "#D2D6DB", borderRadius: 16, padding: 14, gap: 16 },
  cardTop: { gap: 8, borderBottomWidth: 1, borderBottomColor: "#E5E7EB", paddingBottom: 16 },
  cardRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  planName: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#161A1D" },
  active: { backgroundColor: "rgba(209,250,223,0.6)", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  activeText: { fontSize: 12, lineHeight: 16, color: "#039855" },
  muted: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#6C737F" },
  blue: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#155EEF" },
  coverage: { fontSize: 20, lineHeight: 20, letterSpacing: -0.8, color: "#161A1D" },
  feature: { flexDirection: "row", alignItems: "center", gap: 8 },
  cta: { marginBottom: 12, height: 52, borderRadius: 16 },
});
