import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { formatNaira } from "@/features/pharmacy/constants/data";
import { useCart } from "@/features/pharmacy/context/CartContext";
import type { CoverageStatus } from "@/features/pharmacy/types";
import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const COVERAGE: Record<CoverageStatus, { label: string; fg: string; bg: string; border: string }> = {
  covered: { label: "Covered", fg: "#067647", bg: "#ECFDF3", border: "#ABEFC6" },
  partial: { label: "Partial", fg: "#B54708", bg: "#FFFAEB", border: "#FEDF89" },
  not_covered: { label: "Not Covered", fg: "#D92D20", bg: "#FEF3F2", border: "#FECDCA" },
};

export default function Cart() {
  const router = useAppRouter();
  const insets = useSafeAreaInsets();
  const { items, remove, subtotal, deliveryFee, total } = useCart();

  return (
    <SafeAreaView style={styles.root} edges={["top"]}>
      <View style={styles.header}>
        <BackButton style={{ marginBottom: 0 }} />
        <Text weight="bold" style={styles.title}>
          Cart
        </Text>
        <Text weight="semibold" style={styles.count}>
          {items.length} items
        </Text>
      </View>

      <Animated.ScrollView
        entering={FadeIn.duration(200)}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {items.length === 0 && (
          <Text weight="medium" style={styles.empty}>
            Your cart is empty.
          </Text>
        )}
        {items.map((i) => {
          const c = COVERAGE[i.coverage];
          return (
            <View key={i.medicine.id} style={styles.item}>
              <Image source={i.medicine.image} style={styles.thumb} />
              <View style={{ flex: 1, gap: 4 }}>
                <View style={styles.itemTop}>
                  <Text weight="semibold" style={styles.itemName} numberOfLines={1}>
                    {i.medicine.name}
                  </Text>
                  <Pressable onPress={() => remove(i.medicine.id)} hitSlop={8}>
                    <Ionicons name="close" size={18} color="#344054" />
                  </Pressable>
                </View>
                <Text weight="regular" style={styles.itemSub}>
                  {i.medicine.name.match(/\d+mg/)?.[0]}
                </Text>
                <View style={styles.itemBottom}>
                  <View style={[styles.cov, { backgroundColor: c.bg, borderColor: c.border }]}>
                    <Text weight="semibold" style={{ fontSize: 11, color: c.fg }}>
                      {c.label}
                    </Text>
                  </View>
                  <Text weight="medium" style={styles.qty}>
                    Qty: {i.quantity}
                  </Text>
                  <View style={{ flex: 1 }} />
                  <Text weight="bold" style={styles.itemPrice}>
                    {formatNaira(i.medicine.price)}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}

        <Pressable onPress={() => router.toSubscription()} style={styles.plan}>
          <View style={styles.planIcon}>
            <Ionicons name="heart-outline" size={18} color="white" />
          </View>
          <Text weight="semibold" style={styles.planText}>
            Save more with OHealth Care Plan
          </Text>
          <Ionicons name="chevron-forward" size={16} color="white" />
        </Pressable>

        <View style={styles.summary}>
          <Text weight="semibold" style={styles.summaryTitle}>
            ORDER SUMMARY
          </Text>
          <Row label="Subtotal" value={formatNaira(subtotal)} />
          <Row label="Delivery Fee" value={formatNaira(deliveryFee)} />
          <View style={styles.rule} />
          <View style={styles.row}>
            <Text weight="bold" style={styles.totalLabel}>
              Total Due
            </Text>
            <Text weight="bold" style={styles.totalValue}>
              {formatNaira(total)}
            </Text>
          </View>
        </View>
      </Animated.ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <Pressable
          disabled={items.length === 0}
          onPress={() => router.toPharmacyCheckout()}
          style={[styles.cta, items.length === 0 && { opacity: 0.5 }]}
        >
          <Text weight="semibold" style={styles.ctaText}>
            Proceed To Checkout · {formatNaira(total)}
          </Text>
          <Ionicons name="arrow-forward" size={18} color="white" />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={[styles.row, styles.rowBorder]}>
      <Text weight="regular" style={styles.rowLabel}>
        {label}
      </Text>
      <Text weight="bold" style={styles.rowValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "white" },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingTop: 16, gap: 24 },
  title: { flex: 1, textAlign: "center", fontSize: 18, lineHeight: 24, color: "#1D2939", marginLeft: -40 },
  count: { fontSize: 14, color: "#667085" },
  content: { padding: 16, gap: 12, paddingBottom: 120 },
  empty: { textAlign: "center", color: "#667085", marginTop: 40 },
  item: {
    flexDirection: "row",
    gap: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 10,
  },
  thumb: { width: 62, height: 62, borderRadius: 8 },
  itemTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  itemName: { fontSize: 14, lineHeight: 20, color: "#161A1D", flex: 1 },
  itemSub: { fontSize: 12, lineHeight: 16, color: "#667085" },
  itemBottom: { flexDirection: "row", alignItems: "center", gap: 10 },
  cov: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2 },
  qty: { fontSize: 12, color: "#344054" },
  itemPrice: { fontSize: 14, color: "#155EEF" },
  plan: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#528BFF",
    borderRadius: 10,
    padding: 16,
    marginTop: 4,
  },
  planIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  planText: { flex: 1, color: "white", fontSize: 14, lineHeight: 20 },
  summary: { borderWidth: 1, borderColor: "#E5E7EB", borderRadius: 10, padding: 16, gap: 4 },
  summaryTitle: { fontSize: 11, letterSpacing: 0.6, color: "#667085", marginBottom: 6 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 8 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: "#F2F4F7" },
  rowLabel: { fontSize: 14, color: "#475467" },
  rowValue: { fontSize: 14, color: "#161A1D" },
  rule: { height: 1, backgroundColor: "#E5E7EB" },
  totalLabel: { fontSize: 16, color: "#161A1D" },
  totalValue: { fontSize: 18, color: "#155EEF" },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#F2F4F7",
  },
  cta: {
    height: 56,
    borderRadius: 14,
    backgroundColor: "#155EEF",
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaText: { color: "white", fontSize: 15 },
});
