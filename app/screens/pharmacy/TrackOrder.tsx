import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { formatNaira, sampleOrders } from "@/features/pharmacy/constants/data";
import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, StyleSheet, View } from "react-native";

const avatar = require("@/assets/images/avatar.png");

type StepState = "done" | "current" | "pending";
const STEPS: { icon: keyof typeof Ionicons.glyphMap; title: string; time: string; state: StepState }[] = [
  { icon: "cart-outline", title: "Pharmacy preparing order", time: "12:30 PM", state: "done" },
  { icon: "checkmark-circle-outline", title: "Ready for dispatch", time: "1:15 PM", state: "done" },
  { icon: "bicycle-outline", title: "Out for delivery", time: "2:00 PM", state: "current" },
  { icon: "bicycle-outline", title: "Delivered", time: "Expected by 3:30 PM", state: "pending" },
];

export default function TrackOrder() {
  const order = sampleOrders[0];
  return (
    <Screen style={{ paddingHorizontal: 0 }}>
      <View style={styles.topbar}>
        <Image source={avatar} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text weight="bold" style={styles.hello}>
            Hello, Olivia Jane
          </Text>
          <Text weight="regular" style={styles.welcome}>
            Welcome back
          </Text>
        </View>
        <Ionicons name="cart-outline" size={24} color="#161A1D" />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleRow}>
          <BackButton style={{ marginBottom: 0 }} />
          <Text weight="semibold" style={styles.title}>
            Track My Order
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text weight="bold" style={styles.orderId}>
              {order.id}
            </Text>
            <View style={styles.transit}>
              <Text weight="semibold" style={styles.transitText}>
                In Transit
              </Text>
            </View>
          </View>
          <Text weight="regular" style={styles.muted}>
            Your order is on the way!
          </Text>
          <View style={styles.sep} />
          <View style={styles.eta}>
            <Ionicons name="time-outline" size={20} color="#2970FF" />
            <Text weight="medium" style={styles.etaText}>
              Estimated delivery: Today, 3:30pm
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text weight="bold" style={styles.cardTitle}>
            Delivery Status
          </Text>
          {STEPS.map((s, i) => (
            <View key={s.title} style={styles.step}>
              <View style={styles.rail}>
                <View
                  style={[
                    styles.stepIcon,
                    s.state === "done" && { backgroundColor: "#155EEF", borderColor: "#155EEF" },
                    s.state === "current" && { borderColor: "#155EEF" },
                    s.state === "pending" && { borderColor: "#D0D5DD" },
                  ]}
                >
                  <Ionicons
                    name={s.icon}
                    size={18}
                    color={s.state === "done" ? "white" : s.state === "current" ? "#161A1D" : "#98A2B3"}
                  />
                </View>
                {i < STEPS.length - 1 && (
                  <View
                    style={[
                      styles.line,
                      { backgroundColor: s.state === "pending" ? "#D0D5DD" : "#155EEF" },
                    ]}
                  />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text weight="regular" style={styles.stepTitle}>
                  {s.title}
                </Text>
                <Text weight="regular" style={styles.stepTime}>
                  {s.time}
                </Text>
              </View>
              {s.state === "current" && (
                <View style={styles.progress}>
                  <Text weight="semibold" style={styles.progressText}>
                    In Progress
                  </Text>
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text weight="bold" style={styles.cardTitle}>
            Delivery Partner
          </Text>
          <View style={styles.partner}>
            <Image source={avatar} style={styles.partnerAvatar} />
            <View>
              <Text weight="regular" style={styles.partnerName}>
                Michael Johnson
              </Text>
              <Text weight="regular" style={styles.partnerSub}>
                Delivery Partner • ID: DP-4532
              </Text>
            </View>
          </View>
          <View style={styles.sep} />
          <View style={styles.actions}>
            <Pressable style={styles.action}>
              <Ionicons name="arrow-forward" size={14} color="#155EEF" />
              <Text weight="semibold" style={styles.actionText}>
                Call
              </Text>
              <Ionicons name="call-outline" size={14} color="#155EEF" />
            </Pressable>
            <Pressable style={styles.action}>
              <Ionicons name="arrow-forward" size={14} color="#155EEF" />
              <Text weight="semibold" style={styles.actionText}>
                Message
              </Text>
              <Ionicons name="chatbubbles-outline" size={14} color="#155EEF" />
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          <Text weight="bold" style={styles.cardTitle}>
            Order Details
          </Text>
          <Detail label="Pharmacy" value={order.pharmacyName} />
          <Detail label="Items" value={`${order.itemsCount} items`} />
          <Detail label="Total Cost" value={formatNaira(order.total)} />
          <Detail label="Delivery Address" value={order.address} last />
        </View>
      </ScrollView>
    </Screen>
  );
}

function Detail({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={[styles.detail, !last && styles.detailBorder]}>
      <Text weight="regular" style={styles.detailLabel}>
        {label}
      </Text>
      <Text weight="medium" style={styles.detailValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topbar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F4F7",
  },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  hello: { fontSize: 14, lineHeight: 20, color: "#161A1D" },
  welcome: { fontSize: 12, lineHeight: 16, color: "#475467" },
  content: { padding: 16, gap: 14, paddingBottom: 40 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  title: { fontSize: 18, lineHeight: 24, color: "#1D2939" },
  card: { borderWidth: 1, borderColor: "#D0D5DD", borderRadius: 14, padding: 14, gap: 12 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  orderId: { fontSize: 18, color: "#161A1D" },
  transit: { backgroundColor: "#2970FF", borderRadius: 6, paddingHorizontal: 12, paddingVertical: 6 },
  transitText: { color: "white", fontSize: 12 },
  muted: { fontSize: 14, color: "#667085" },
  sep: { height: 1, backgroundColor: "#EAECF0" },
  eta: { flexDirection: "row", gap: 10, alignItems: "center", backgroundColor: "#EFF4FF", borderRadius: 20, padding: 10 },
  etaText: { fontSize: 14, color: "#344054" },
  cardTitle: { fontSize: 16, color: "#161A1D" },
  step: { flexDirection: "row", gap: 14, minHeight: 85 },
  rail: { alignItems: "center", width: 40 },
  stepIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  line: { width: 1, flex: 1, marginVertical: 2 },
  stepTitle: { fontSize: 14, lineHeight: 20, color: "#475467" },
  stepTime: { fontSize: 14, lineHeight: 20, color: "#667085", marginTop: 4 },
  progress: { alignSelf: "flex-start", backgroundColor: "#EFF4FF", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8 },
  progressText: { fontSize: 12, color: "#155EEF" },
  partner: { flexDirection: "row", gap: 10, alignItems: "center" },
  partnerAvatar: { width: 40, height: 40, borderRadius: 20 },
  partnerName: { fontSize: 14, color: "#475467" },
  partnerSub: { fontSize: 14, color: "#667085" },
  actions: { flexDirection: "row", gap: 12 },
  action: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#EFF4FF",
    borderWidth: 1,
    borderColor: "#B2CCFF",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: { color: "#155EEF", fontSize: 14 },
  detail: { flexDirection: "row", justifyContent: "space-between", paddingBottom: 8 },
  detailBorder: { borderBottomWidth: 1, borderBottomColor: "#EAECF0" },
  detailLabel: { fontSize: 14, color: "#667085" },
  detailValue: { fontSize: 14, color: "#161A1D" },
});
