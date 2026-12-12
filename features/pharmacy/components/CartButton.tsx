import Pressable from "@/components/Pressable";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { useCart } from "../context/CartContext";

export default function CartButton() {
  const router = useAppRouter();
  const { count } = useCart();
  return (
    <Pressable onPress={() => router.toPharmacyCart()} style={styles.wrap}>
      <Ionicons name="cart-outline" size={24} color="#161A1D" />
      {count > 0 && (
        <View style={styles.badge}>
          <Text weight="semibold" style={styles.badgeText}>
            {count}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#2970FF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: { color: "white", fontSize: 11, lineHeight: 14 },
});
