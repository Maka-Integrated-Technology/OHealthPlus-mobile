import Pressable from "@/components/Pressable";
import { Text } from "@/components/Text";
import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, View, Pressable as RNPressable } from "react-native";
import { formatNaira } from "../constants/data";
import type { Medicine } from "../types";

interface Props {
  medicine: Medicine;
  onPress: () => void;
  onAdd: () => void;
}

export default function MedicineCard({ medicine, onPress, onAdd }: Props) {
  return (
    <RNPressable onPress={onPress} style={styles.card}>
      <Image source={medicine.image} style={styles.image} resizeMode="cover" />
      <Text weight="semibold" style={styles.name} numberOfLines={1}>
        {medicine.name}
      </Text>
      <View style={styles.row}>
        <View>
          <Text weight="bold" style={styles.price}>
            {formatNaira(medicine.price)}
          </Text>
          {medicine.requiresPrescription && (
            <Text weight="medium" style={styles.rx}>
              RX required
            </Text>
          )}
        </View>
        <Pressable onPress={onAdd} style={styles.add} hitSlop={8}>
          <Ionicons name="add" size={18} color="white" />
        </Pressable>
      </View>
    </RNPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    gap: 8,
    backgroundColor: "white",
  },
  image: { width: "100%", height: 92, borderRadius: 10 },
  name: { fontSize: 14, lineHeight: 20, color: "#161A1D", marginTop: 4 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  price: { fontSize: 14, lineHeight: 20, color: "#2970FF" },
  rx: { fontSize: 10, lineHeight: 12, color: "#00A63E" },
  add: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#2970FF",
    alignItems: "center",
    justifyContent: "center",
  },
});
