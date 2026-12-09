import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { ScrollView, StyleSheet, View, Pressable as RNPressable } from "react-native";

// Figma "paywall" (AI assistant limit). Prices are from the design; no billing API yet (MOCK).
const FEATURES: { icon: keyof typeof Ionicons.glyphMap; color: string; title: string; desc: string }[] = [
  { icon: "chatbubbles-outline", color: "#155EEF", title: "Unlimited conversations", desc: "Ask as many health questions as you need" },
  { icon: "volume-medium-outline", color: "#DC6803", title: "Voice responses", desc: "Listen to AI responses with natural text-to-speech" },
  { icon: "flash-outline", color: "#D92D20", title: "Instant responses", desc: "Get priority processing for faster answers" },
  { icon: "analytics-outline", color: "#039855", title: "Advanced health insights", desc: "Detailed symptom analysis and recommendations" },
  { icon: "time-outline", color: "#4D5761", title: "Conversation history", desc: "Review your past consultations anytime" },
];

export default function AIPaywall() {
  const router = useAppRouter();
  const [plan, setPlan] = useState<"monthly" | "yearly">("monthly");

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <BackButton style={{ marginBottom: 0 }} />
        <View style={styles.hero}>
          <View style={styles.crown}>
            <Ionicons name="trophy-outline" size={40} color="white" />
          </View>
          <Text weight="semibold" style={styles.title}>
            Unlock Your Complete Health Assistant
          </Text>
          <Text weight="regular" style={styles.sub}>
            Get unlimited access to AI-powered health consultations and premium features
          </Text>
        </View>

        <View style={styles.plans}>
          <Plan active={plan === "monthly"} onPress={() => setPlan("monthly")} label="Pro Monthly" price="₦20,000" per="per month" />
          <Plan active={plan === "yearly"} onPress={() => setPlan("yearly")} label="Pro Yearly" price="₦170,000" per="per year" badge="Save 20%" />
        </View>

        <View style={{ gap: 16 }}>
          <Text weight="semibold" style={styles.section}>
            Premium Features
          </Text>
          {FEATURES.map((f) => (
            <View key={f.title} style={styles.feature}>
              <View style={[styles.featureIcon, { backgroundColor: `${f.color}1A` }]}>
                <Ionicons name={f.icon} size={22} color={f.color} />
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <Text weight="semibold" style={[styles.featureTitle, { color: f.color }]}>
                  {f.title}
                </Text>
                <Text weight="regular" style={styles.featureDesc}>
                  {f.desc}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <Button onPress={() => router.toSubscription()} style={styles.cta}>
        Subscribe to Pro
      </Button>
    </Screen>
  );
}

function Plan({
  active,
  onPress,
  label,
  price,
  per,
  badge,
}: {
  active: boolean;
  onPress: () => void;
  label: string;
  price: string;
  per: string;
  badge?: string;
}) {
  return (
    <RNPressable onPress={onPress} style={[styles.plan, active && styles.planActive]}>
      {badge && (
        <LinearGradient colors={["#FFB900", "#FF6900"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.badge}>
          <Text weight="medium" style={styles.badgeText}>
            {badge}
          </Text>
        </LinearGradient>
      )}
      <Text weight="medium" style={styles.planLabel}>
        {label}
      </Text>
      <Text weight="semibold" style={styles.planPrice}>
        {price}
      </Text>
      <Text weight="regular" style={styles.planPer}>
        {per}
      </Text>
    </RNPressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 24, paddingBottom: 24 },
  hero: { alignItems: "center", gap: 12 },
  crown: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#155EEF", alignItems: "center", justifyContent: "center", marginTop: 4 },
  title: { fontSize: 30, lineHeight: 30, color: "#1A1A1A", textAlign: "center" },
  sub: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8, color: "#4D5761", textAlign: "center" },
  plans: { flexDirection: "row", gap: 12 },
  plan: { flex: 1, height: 98, borderRadius: 16, borderWidth: 1, borderColor: "#D2D6DB", padding: 14, justifyContent: "center", gap: 2 },
  planActive: { backgroundColor: "rgba(239,244,255,0.5)", borderColor: "#155EEF" },
  badge: { position: "absolute", top: -10, alignSelf: "center", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { color: "white", fontSize: 12, lineHeight: 14.4 },
  planLabel: { fontSize: 16, lineHeight: 17.6, color: "#9DA4AE" },
  planPrice: { fontSize: 20, lineHeight: 20, color: "#1A1A1A" },
  planPer: { fontSize: 14, lineHeight: 16.8, color: "#9DA4AE" },
  section: { fontSize: 16, lineHeight: 17.6, color: "#1A1A1A" },
  feature: { flexDirection: "row", gap: 12, alignItems: "center" },
  featureIcon: { width: 40, height: 40, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  featureTitle: { fontSize: 16, lineHeight: 17.6 },
  featureDesc: { fontSize: 14, lineHeight: 16.8, color: "#6C737F" },
  cta: { marginBottom: 12, borderRadius: 12 },
});
