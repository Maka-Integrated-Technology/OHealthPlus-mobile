import Pressable from "@/components/Pressable";
import { Text } from "@/components/Text";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Image, StyleSheet, View } from "react-native";
import type { Pharmacy } from "../types";

export default function PharmacyCard({
  pharmacy,
  onPress,
}: {
  pharmacy: Pharmacy;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={pharmacy.image} style={styles.image} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text weight="bold" style={styles.name} numberOfLines={1}>
            {pharmacy.name}
          </Text>
          <MaterialCommunityIcons name="check-decagram" size={16} color="#00BC7D" />
          <View style={{ flex: 1 }} />
          <View
            style={[
              styles.status,
              { backgroundColor: pharmacy.isOpen ? "#ECFDF3" : "#FEF3F2" },
            ]}
          >
            <Text
              weight="medium"
              style={{
                fontSize: 10,
                lineHeight: 12,
                color: pharmacy.isOpen ? "#00A63E" : "#F04438",
              }}
            >
              {pharmacy.isOpen ? "Open" : "closed"}
            </Text>
          </View>
        </View>
        <View style={styles.metaRow}>
          <View style={styles.meta}>
            <Ionicons name="location-outline" size={13} color="#161A1D" />
            <Text weight="medium" style={styles.metaText}>
              {pharmacy.distanceKm} km
            </Text>
          </View>
          <View style={styles.meta}>
            <Ionicons name="bicycle-outline" size={14} color="#161A1D" />
            <Text weight="medium" style={styles.metaText}>
              {pharmacy.deliveryMinutes} min
            </Text>
          </View>
          <View style={styles.meta}>
            <Ionicons name="star" size={13} color="#F79009" />
            <Text weight="medium" style={styles.metaText}>
              {pharmacy.rating}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.pill,
            { backgroundColor: pharmacy.deliveryAvailable ? "#EFF4FF" : "#F2F4F7" },
          ]}
        >
          <Text
            weight="medium"
            style={{
              fontSize: 10,
              lineHeight: 14,
              color: pharmacy.deliveryAvailable ? "#155EEF" : "#161A1D",
            }}
          >
            {pharmacy.deliveryAvailable ? "Available for delivery" : "Not available"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "white",
  },
  image: { width: 68, height: 72, borderRadius: 6 },
  body: { flex: 1, gap: 6, justifyContent: "center" },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  name: { fontSize: 14, lineHeight: 20, color: "#161A1D", flexShrink: 1 },
  status: { borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 },
  metaRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  meta: { flexDirection: "row", alignItems: "center", gap: 3 },
  metaText: { fontSize: 12, lineHeight: 16, color: "#161A1D" },
  pill: {
    alignSelf: "flex-start",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
});
