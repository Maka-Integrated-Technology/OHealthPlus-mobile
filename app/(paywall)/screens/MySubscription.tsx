import { BackButton } from "@/components/BackButton";
import GreetingHeader from "@/components/GreetingHeader";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { ScrollView, StyleSheet, View } from "react-native";

// Mock usage figures (no subscription API yet) — values from Figma "My Subscription".
export default function MySubscription() {
  const router = useAppRouter();
  return (
    <Screen>
      <GreetingHeader />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleRow}>
          <BackButton style={{ marginBottom: 0 }} />
          <Text weight="semibold" style={styles.title}>
            My Subscription
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.row}>
              <Text weight="semibold" style={styles.planName}>
                Pro Plan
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
          <View style={styles.row}>
            <Text weight="regular" style={styles.muted}>
              Next billing
            </Text>
            <Text weight="regular" style={styles.blue}>
              June 11, 2026
            </Text>
          </View>
        </View>

        <View style={[styles.card, { gap: 16 }]}>
          <Text weight="medium" style={styles.usageTitle}>
            Coverage Usage This Month
          </Text>
          <Usage label="Consultations Used" value="5 of Unlimited" color="#0A0A0A" />
          <Usage label="Pharmacy Savings" value="₦12,450 saved" color="#00A63E" />
          <Usage label="Lab Test Savings" value="₦3,200 saved" color="#00A63E" />
        </View>

        <View style={{ gap: 12 }}>
          <Pressable style={styles.action} onPress={() => router.toSubscription()}>
            <Text weight="medium" style={[styles.actionText, { color: "#4D5761" }]}>
              Change Plan
            </Text>
          </Pressable>
          <Pressable style={styles.action}>
            <Text weight="medium" style={[styles.actionText, { color: "#4D5761" }]}>
              View Billing History
            </Text>
          </Pressable>
          <Pressable style={[styles.action, { borderColor: "#FECDCA" }]}>
            <Text weight="medium" style={[styles.actionText, { color: "#D92D20" }]}>
              Cancel Subscription
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </Screen>
  );
}

function Usage({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={styles.row}>
      <Text weight="regular" style={styles.blue}>
        {label}
      </Text>
      <Text weight="medium" style={{ fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color }}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 16, paddingBottom: 40 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  title: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#161A1D" },
  card: { borderWidth: 1, borderColor: "#D2D6DB", borderRadius: 16, padding: 14, gap: 16 },
  cardTop: { gap: 8, borderBottomWidth: 1, borderBottomColor: "#E5E7EB", paddingBottom: 16 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  planName: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#161A1D" },
  active: { backgroundColor: "rgba(209,250,223,0.6)", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  activeText: { fontSize: 12, lineHeight: 16, color: "#039855" },
  muted: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#6C737F" },
  blue: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#155EEF" },
  usageTitle: { fontSize: 18, lineHeight: 27, color: "#1A1A1A" },
  action: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5 },
});
