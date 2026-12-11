import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import PaymentInformationModal from "@/features/labs/components/PaymentInformationModal";
import { formatNaira } from "@/features/pharmacy/constants/data";
import { useCart } from "@/features/pharmacy/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Checkout() {
  const router = useAppRouter();
  const insets = useSafeAreaInsets();
  const { subtotal, deliveryFee, total, clear } = useCart();
  const [cardModal, setCardModal] = useState(false);

  const pay = () => {
    clear();
    router.toPharmacyPaymentSuccess({ orderId: "ORD-88219" });
  };

  return (
    <Screen style={{ paddingHorizontal: 0 }}>
      <View style={styles.header}>
        <BackButton style={{ marginBottom: 0 }} />
        <Text weight="semibold" style={styles.title}>
          Checkout
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.sectionHead}>
          <Text weight="semibold" style={styles.section}>
            Delivery Location
          </Text>
          <Text weight="semibold" style={styles.link}>
            Add new
          </Text>
        </View>
        <Info
          icon={null}
          title="Home Address"
          sub="123, healthcare Rd, Lagos Island"
        />

        <Text weight="semibold" style={[styles.section, { marginTop: 8 }]}>
          Contact Number
        </Text>
        <Info icon="call" title="Phone Number" sub="08123456789" />

        <View style={styles.sectionHead}>
          <Text weight="semibold" style={[styles.section, { marginTop: 8 }]}>
            Payment Method
          </Text>
          <Pressable onPress={() => setCardModal(true)}>
            <Text weight="semibold" style={styles.link}>
              Add card
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 24) }]}>
        <View style={styles.grabber} />
        <View style={styles.details}>
          <Text weight="semibold" style={styles.detailsTitle}>
            DETAILS
          </Text>
          <Row label="Payment method" value="Master card *** 6543" strong />
          <Row label="Subtotal" value={formatNaira(subtotal)} />
          <Row label="Delivery Fee" value={formatNaira(deliveryFee)} />
          <View style={styles.rowTotal}>
            <Text weight="bold" style={styles.totalLabel}>
              Total Due
            </Text>
            <Text weight="bold" style={styles.totalValue}>
              {formatNaira(total)}
            </Text>
          </View>
        </View>
        <Pressable onPress={pay} style={styles.pay}>
          <Text weight="semibold" style={styles.payText}>
            Pay now
          </Text>
        </Pressable>
      </View>

      <PaymentInformationModal
        visible={cardModal}
        onClose={() => setCardModal(false)}
        onSubmit={() => {
          setCardModal(false);
          pay();
        }}
      />
    </Screen>
  );
}

function Info({
  icon,
  title,
  sub,
}: {
  icon: "call" | null;
  title: string;
  sub: string;
}) {
  return (
    <View style={styles.info}>
      {icon && (
        <View style={styles.infoIcon}>
          <Ionicons name={icon} size={16} color="#344054" />
        </View>
      )}
      <View style={{ flex: 1, gap: 4 }}>
        <Text weight="semibold" style={styles.infoTitle}>
          {title}
        </Text>
        <Text weight="regular" style={styles.infoSub}>
          {sub}
        </Text>
      </View>
      <Ionicons name="create-outline" size={20} color="#2970FF" />
    </View>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <View style={styles.rowBorder}>
      <Text weight="regular" style={styles.rowLabel}>
        {label}
      </Text>
      <Text weight={strong ? "semibold" : "bold"} style={styles.rowValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingTop: 16 },
  title: { flex: 1, textAlign: "center", fontSize: 18, lineHeight: 24, color: "#1D2939", marginLeft: -40 },
  content: { padding: 16, gap: 12 },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  section: { fontSize: 14, lineHeight: 20, color: "#1D2939" },
  link: { fontSize: 14, color: "#2970FF" },
  info: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
  },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F2F4F7",
    alignItems: "center",
    justifyContent: "center",
  },
  infoTitle: { fontSize: 14, color: "#1D2939" },
  infoSub: { fontSize: 12, color: "#475467" },
  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
    paddingTop: 16,
    gap: 28,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 20,
  },
  grabber: { alignSelf: "center", width: 48, height: 6, borderRadius: 3, backgroundColor: "#D0D5DD" },
  details: { borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 12, padding: 16, gap: 10 },
  detailsTitle: { fontSize: 11, letterSpacing: 0.6, color: "#475467" },
  rowBorder: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F4F7",
  },
  rowLabel: { fontSize: 14, color: "#475467" },
  rowValue: { fontSize: 14, color: "#161A1D" },
  rowTotal: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  totalLabel: { fontSize: 16, color: "#161A1D" },
  totalValue: { fontSize: 18, color: "#2970FF" },
  pay: {
    height: 56,
    borderRadius: 16,
    backgroundColor: "#2970FF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#2970FF",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  payText: { color: "white", fontSize: 16 },
});
