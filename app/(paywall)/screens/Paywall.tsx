import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Platform, ScrollView, StyleSheet, View } from "react-native";

// Figma "subscribtion-paywall (IOS / Android)". Prices are USD in the design;
// no store/billing integration exists yet, so the CTA opens the plan flow.
const BENEFITS: {
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  title: string;
  desc: string;
}[] = [
  { icon: "chatbubble-ellipses-outline", color: "#CB30E0", title: "Unlimited AI Assistant", desc: "Upload images, lab results, and documents anytime." },
  { icon: "calendar-outline", color: "#FF2D55", title: "7-Day Post-Consult Follow-up", desc: "Stay connected with your doctor after your session." },
  { icon: "flask-outline", color: "#DC6803", title: "Up to 20% Off Lab Tests", desc: "Save on diagnostics when prescribed." },
  { icon: "medical-outline", color: "#6155F5", title: "Discounted Medications", desc: "Lower pharmacy costs on approved prescriptions." },
  { icon: "flash-outline", color: "#039855", title: "Priority Appointments", desc: "Faster booking and reduced waiting time." },
];

const PLANS = [
  { id: "monthly", name: "Monthly", price: "$29/month", desc: "Best for occasional care needs." },
  { id: "quarterly", name: "Quarterly", price: "$79/3 months", desc: "Best for ongoing treatment plans.", badge: "Save 10%" },
  { id: "annual", name: "Annual", price: "$299/year", desc: "Best value for long-term care.", badge: "Save 25%" },
];

export default function Paywall() {
  const router = useAppRouter();
  const [selected, setSelected] = useState("monthly");
  const isIOS = Platform.OS === "ios";

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <BackButton style={{ marginBottom: 0 }} />
          <View style={styles.restore}>
            <Text weight="medium" style={styles.restoreText}>
              Restore Purchase
            </Text>
          </View>
        </View>

        <View style={{ gap: 8 }}>
          <Text weight="semibold" style={styles.title}>
            Premium Care
          </Text>
          <Text weight="regular" style={styles.sub}>
            Continuous medical support, extended follow-ups, and exclusive savings.
          </Text>
        </View>

        <View style={{ gap: 16 }}>
          {BENEFITS.map((b) => (
            <View key={b.title} style={styles.benefit}>
              <Ionicons name={b.icon} size={24} color={b.color} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text weight="medium" style={[styles.benefitTitle, { color: b.color }]}>
                  {b.title}
                </Text>
                <Text weight="regular" style={styles.benefitDesc}>
                  {b.desc}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ gap: 18 }}>
          {PLANS.map((p) => {
            const active = p.id === selected;
            return (
              <Pressable key={p.id} onPress={() => setSelected(p.id)} style={styles.plan}>
                <View style={{ flex: 1, gap: 2 }}>
                  <View style={styles.planTop}>
                    <Text weight="semibold" style={styles.planName}>
                      {p.name}
                    </Text>
                    <Text weight="regular" style={styles.planPrice}>
                      {p.price}
                    </Text>
                  </View>
                  <Text weight="regular" style={styles.planDesc}>
                    {p.desc}
                  </Text>
                </View>
                {p.badge && (
                  <View style={styles.save}>
                    <Text weight="medium" style={styles.saveText}>
                      {p.badge}
                    </Text>
                  </View>
                )}
                <View style={[styles.check, active && styles.checkActive]}>
                  {active && <View style={styles.dot} />}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={() => router.toSubscription()}
          style={[styles.cta, isIOS ? styles.ctaIos : styles.ctaAndroid]}
        >
          <Ionicons
            name={isIOS ? "logo-apple" : "logo-google"}
            size={22}
            color={isIOS ? "white" : "#161A1D"}
          />
          <Text weight="medium" style={[styles.ctaText, { color: isIOS ? "white" : "#161A1D" }]}>
            {isIOS ? "Subscribe with Apple Pay" : "Subscribe with Google Pay"}
          </Text>
        </Pressable>

        <View style={styles.footer}>
          <Text weight="regular" style={styles.footText}>
            Cancel anytime.
          </Text>
          <View style={{ flexDirection: "row", gap: 16 }}>
            <Text weight="regular" style={styles.footText} onPress={() => router.toPrivacyPolicy()}>
              Privacy Policy
            </Text>
            <Text weight="regular" style={styles.footText} onPress={() => router.toTermsAndConditions()}>
              Terms of Use
            </Text>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 12, paddingBottom: 32, gap: 24 },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  restore: { backgroundColor: "#EFF4FF", borderRadius: 17, paddingHorizontal: 11, paddingVertical: 8 },
  restoreText: { fontSize: 13.36, lineHeight: 16, letterSpacing: -0.48, color: "#155EEF" },
  title: { fontSize: 26, lineHeight: 28.6, letterSpacing: -0.8, color: "#000" },
  sub: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#4D5761" },
  benefit: { flexDirection: "row", gap: 8, alignItems: "flex-start" },
  benefitTitle: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8 },
  benefitDesc: { fontSize: 12, lineHeight: 14.4, letterSpacing: -0.2, color: "#4D5761" },
  plan: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 38 },
  planTop: { flexDirection: "row", alignItems: "center", gap: 8 },
  planName: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#1A1A1A" },
  planPrice: { fontSize: 16, lineHeight: 21, color: "#6C737F" },
  planDesc: { fontSize: 12, lineHeight: 14.4, color: "#9DA4AE" },
  save: { backgroundColor: "#FDB022", borderRadius: 100, padding: 4 },
  saveText: { fontSize: 12, lineHeight: 14.4, color: "#1A1A1A" },
  check: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#D0D5DD",
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  checkActive: { backgroundColor: "#EFF4FF", borderColor: "#1570EF" },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#1570EF" },
  cta: { height: 52, borderRadius: 16, flexDirection: "row", gap: 8, alignItems: "center", justifyContent: "center" },
  ctaIos: { backgroundColor: "#1A1A1A", borderWidth: 0.5, borderColor: "#4D5761" },
  ctaAndroid: { backgroundColor: "#EFF4FF", borderWidth: 1, borderColor: "#1570EF" },
  ctaText: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.2 },
  footer: { flexDirection: "row", justifyContent: "space-between" },
  footText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#6C737F" },
});
