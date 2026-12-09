import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import CartButton from "@/features/pharmacy/components/CartButton";
import MedicineCard from "@/features/pharmacy/components/MedicineCard";
import {
  medicineCategories,
  medicines,
  pharmacies,
  sampleOrders,
  formatNaira,
} from "@/features/pharmacy/constants/data";
import { useCart } from "@/features/pharmacy/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, TextInput, View, Pressable as RNPressable } from "react-native";

type Tab = "marketplace" | "prescriptions" | "orders";
const TABS: { id: Tab; label: string }[] = [
  { id: "marketplace", label: "Marketplace" },
  { id: "prescriptions", label: "Prescriptions" },
  { id: "orders", label: "Orders" },
];

export default function Marketplace() {
  const router = useAppRouter();
  const { add } = useCart();
  const params = useLocalSearchParams<{ pharmacyId?: string; tab?: string }>();
  const pharmacy = pharmacies.find((p) => p.id === params.pharmacyId) ?? pharmacies[0];
  const [tab, setTab] = useState<Tab>(
    (params.tab as Tab | undefined) ?? "marketplace"
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(medicineCategories[0]);
  const [code, setCode] = useState("");

  const visible = useMemo(
    () =>
      medicines.filter((m) =>
        m.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [query]
  );
  const rows = useMemo(() => {
    const out: (typeof medicines)[] = [];
    for (let i = 0; i < visible.length; i += 2) out.push(visible.slice(i, i + 2));
    return out;
  }, [visible]);

  return (
    <Screen>
      <View style={styles.header}>
        <BackButton style={{ marginBottom: 0 }} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text weight="semibold" style={styles.name}>
            {pharmacy.name}
          </Text>
          <View style={styles.statusRow}>
            <View style={styles.dot} />
            <Text weight="medium" style={styles.status}>
              Open · {pharmacy.distanceKm} km · {pharmacy.deliveryMinutes} min delivery
            </Text>
          </View>
        </View>
        <CartButton />
      </View>

      <View style={styles.tabs}>
        {TABS.map((t) => {
          const active = t.id === tab;
          return (
            <RNPressable
              key={t.id}
              onPress={() => setTab(t.id)}
              style={[styles.tab, active && styles.tabActive]}
            >
              <Text
                weight={active ? "semibold" : "medium"}
                style={[styles.tabText, active && { color: "#161A1D" }]}
              >
                {t.label}
              </Text>
            </RNPressable>
          );
        })}
      </View>

      {tab === "marketplace" && (
        <>
          <View style={styles.search}>
            <Ionicons name="search-outline" size={18} color="#667085" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search medications..."
              placeholderTextColor="#667085"
              style={styles.searchInput}
            />
          </View>
          <View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chips}
            >
              {medicineCategories.map((c) => {
                const active = c === category;
                return (
                  <Pressable
                    key={c}
                    onPress={() => setCategory(c)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text
                      weight="medium"
                      style={[styles.chipText, active && { color: "white" }]}
                    >
                      {c}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.grid}
          >
            {rows.map((row, i) => (
              <View key={i} style={styles.gridRow}>
                {row.map((m) => (
                  <MedicineCard
                    key={m.id}
                    medicine={m}
                    onPress={() => router.toMedicineOverview({ id: m.id })}
                    onAdd={() => add(m)}
                  />
                ))}
                {row.length === 1 && <View style={{ flex: 1 }} />}
              </View>
            ))}
          </ScrollView>
        </>
      )}

      {tab === "prescriptions" && (
        // NOTE: prescription-code frames were not captured before the Figma
        // MCP quota ran out; this is a best-effort layout (mock verification).
        <View style={styles.rxCard}>
          <Text weight="semibold" style={styles.rxTitle}>
            Have a prescription code?
          </Text>
          <Text weight="regular" style={styles.rxDesc}>
            Enter the code from your doctor to add the prescribed medications
            to your cart.
          </Text>
          <TextInput
            value={code}
            onChangeText={setCode}
            placeholder="Enter prescription code"
            placeholderTextColor="#667085"
            autoCapitalize="characters"
            style={styles.rxInput}
          />
          <Pressable
            disabled={!code.trim()}
            onPress={() => {
              add(medicines[1]);
              router.toPharmacyCart();
            }}
            style={[styles.rxButton, !code.trim() && { backgroundColor: "#B2CCFF" }]}
          >
            <Text weight="semibold" style={{ color: "white", fontSize: 14 }}>
              Verify & Add To Cart
            </Text>
          </Pressable>
        </View>
      )}

      {tab === "orders" && (
        <ScrollView contentContainerStyle={{ gap: 10, paddingTop: 8 }}>
          {sampleOrders.map((o) => (
            <Pressable
              key={o.id}
              onPress={() => router.toTrackOrder({ orderId: o.id })}
              style={styles.orderCard}
            >
              <View style={{ flex: 1, gap: 4 }}>
                <Text weight="bold" style={{ fontSize: 14, color: "#161A1D" }}>
                  {o.id}
                </Text>
                <Text weight="regular" style={{ fontSize: 12, color: "#667085" }}>
                  {o.pharmacyName} · {o.itemsCount} items · {formatNaira(o.total)}
                </Text>
              </View>
              <View style={styles.transit}>
                <Text weight="semibold" style={{ fontSize: 11, color: "white" }}>
                  In Transit
                </Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 14, paddingTop: 16 },
  name: { fontSize: 16, lineHeight: 22, color: "#1D2939" },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#00BC7D" },
  status: { fontSize: 12, lineHeight: 16, color: "#00A63E" },
  tabs: {
    flexDirection: "row",
    backgroundColor: "#F0F3F8",
    borderRadius: 24,
    padding: 5,
    marginTop: 20,
  },
  tab: { flex: 1, height: 34, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  tabActive: { backgroundColor: "white" },
  tabText: { fontSize: 12, lineHeight: 16, color: "#64748B" },
  search: {
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F0F3F8",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  searchInput: { flex: 1, fontSize: 14, color: "#161A1D", fontFamily: "Inter-Regular" },
  chips: { gap: 10, paddingVertical: 16 },
  chip: {
    height: 38,
    paddingHorizontal: 18,
    borderRadius: 19,
    backgroundColor: "#F0F3F8",
    justifyContent: "center",
  },
  chipActive: { backgroundColor: "#2970FF" },
  chipText: { fontSize: 14, lineHeight: 20, color: "#4D5761" },
  grid: { gap: 12, paddingBottom: 140 },
  gridRow: { flexDirection: "row", gap: 12 },
  rxCard: { backgroundColor: "#F0F3F8", borderRadius: 12, padding: 20, gap: 12, marginTop: 20 },
  rxTitle: { fontSize: 16, color: "#1D2939" },
  rxDesc: { fontSize: 13, lineHeight: 18, color: "#4D5761" },
  rxInput: {
    height: 44,
    borderRadius: 8,
    backgroundColor: "white",
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: "Inter-Regular",
  },
  rxButton: {
    height: 44,
    borderRadius: 22,
    backgroundColor: "#2970FF",
    alignItems: "center",
    justifyContent: "center",
  },
  orderCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 14,
  },
  transit: {
    backgroundColor: "#2970FF",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
});
