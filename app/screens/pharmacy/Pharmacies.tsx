import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { pharmacies } from "@/features/pharmacy/constants/data";
import PharmacyCard from "@/features/pharmacy/components/PharmacyCard";
import type { PharmacyFilter } from "@/features/pharmacy/types";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

const FILTERS: { id: PharmacyFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "open", label: "Open now" },
  { id: "fast", label: "Fast delivery" },
  { id: "rated", label: "Highest rated" },
];

export default function Pharmacies() {
  const router = useAppRouter();
  const [filter, setFilter] = useState<PharmacyFilter>("all");

  const list = useMemo(() => {
    if (filter === "open") return pharmacies.filter((p) => p.isOpen);
    if (filter === "fast")
      return [...pharmacies].sort((a, b) => a.deliveryMinutes - b.deliveryMinutes);
    if (filter === "rated")
      return [...pharmacies].sort((a, b) => b.rating - a.rating);
    return pharmacies;
  }, [filter]);

  return (
    <Screen>
      <View style={styles.header}>
        <Ionicons name="location-outline" size={18} color="#667085" />
        <View style={{ flex: 1 }}>
          <Text weight="medium" style={styles.locLabel}>
            Current Location
          </Text>
          <Pressable onPress={() => router.back()} style={styles.locRow}>
            <Text weight="medium" style={styles.locValue}>
              Lagos Island, Lagos
            </Text>
            <Ionicons name="chevron-down" size={14} color="#161A1D" />
          </Pressable>
        </View>
        <View style={styles.support}>
          <Ionicons name="headset" size={18} color="#155EEF" />
        </View>
      </View>

      <Text weight="bold" style={styles.title}>
        Pharmacies Near You
      </Text>

      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
        >
          {FILTERS.map((f) => {
            const active = f.id === filter;
            return (
              <Pressable
                key={f.id}
                onPress={() => setFilter(f.id)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text
                  weight="medium"
                  style={[styles.chipText, active && { color: "white" }]}
                >
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <Text weight="regular" style={styles.count}>
        12 pharmacies nearby · sorted by distance
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {list.map((p) => (
          <PharmacyCard
            key={p.id}
            pharmacy={p}
            onPress={() => router.toPharmacyMarketplace({ pharmacyId: p.id })}
          />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 6, paddingTop: 12 },
  locLabel: { fontSize: 10, lineHeight: 14, color: "#155EEF" },
  locRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  locValue: { fontSize: 14, lineHeight: 20, color: "#161A1D" },
  support: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F2F4F7",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 20, lineHeight: 28, color: "#1D2939", marginTop: 18 },
  chips: { gap: 10, paddingVertical: 14 },
  chip: {
    height: 36,
    paddingHorizontal: 18,
    borderRadius: 18,
    backgroundColor: "#F0F3F8",
    justifyContent: "center",
  },
  chipActive: { backgroundColor: "#2970FF" },
  chipText: { fontSize: 14, lineHeight: 20, color: "#4D5761" },
  count: { fontSize: 12, lineHeight: 16, color: "#98A2B3", marginBottom: 10 },
  list: { gap: 10, paddingBottom: 24 },
});
