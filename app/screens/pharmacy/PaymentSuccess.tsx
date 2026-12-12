import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function PharmacyPaymentSuccess() {
  const router = useAppRouter();
  const { orderId } = useLocalSearchParams<{ orderId?: string }>();
  const id = orderId ?? "ORD-88219";

  return (
    <Screen style={{ paddingHorizontal: 0 }}>
      <View style={styles.center}>
        <View style={styles.halo}>
          <View style={styles.circle}>
            <Ionicons name="checkmark" size={44} color="white" />
          </View>
        </View>
        <Text weight="bold" style={styles.title}>
          Payment Successful!
        </Text>
        <Text weight="regular" style={styles.sub}>
          Your order has been confirmed and is being prepared
        </Text>
      </View>

      <View style={styles.card}>
        <Cell label="Order ID" value={`#${id}`} />
        <Cell label="Pharmacy" value="MedQuick" />
        <Cell label="Est. Arrival" value="2:45 PM Today" />
        <Cell label="Total Paid" value="₦3,500" />
      </View>

      <View style={styles.actions}>
        <Pressable onPress={() => router.toTrackOrder({ orderId: id })} style={styles.primary}>
          <Ionicons name="bicycle" size={20} color="white" />
          <Text weight="semibold" style={styles.primaryText}>
            Track My Order
          </Text>
        </Pressable>
        <Pressable onPress={() => router.toPharmacies()} style={styles.secondary}>
          <Text weight="semibold" style={styles.secondaryText}>
            Back To Pharmacy
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.cell}>
      <Text weight="regular" style={styles.cellLabel}>
        {label}
      </Text>
      <Text weight="bold" style={styles.cellValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: "center", marginTop: 96, paddingHorizontal: 40, gap: 10 },
  halo: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "#C6F6E0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  circle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#00BC7D",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#00BC7D",
    shadowOpacity: 0.4,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
  },
  title: { fontSize: 24, lineHeight: 32, color: "#1D2939" },
  sub: { fontSize: 14, lineHeight: 20, color: "#667085", textAlign: "center" },
  card: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: 24,
    marginTop: 36,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 16,
    padding: 20,
    rowGap: 16,
  },
  cell: { width: "50%", gap: 4 },
  cellLabel: { fontSize: 12, color: "#667085" },
  cellValue: { fontSize: 14, color: "#161A1D" },
  actions: { paddingHorizontal: 28, marginTop: 36, gap: 14 },
  primary: {
    height: 56,
    borderRadius: 16,
    backgroundColor: "#2970FF",
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: { color: "white", fontSize: 16 },
  secondary: {
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryText: { color: "#475467", fontSize: 14 },
});
