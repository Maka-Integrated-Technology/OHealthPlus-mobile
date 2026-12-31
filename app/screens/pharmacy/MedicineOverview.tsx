import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { pharmacyAssets } from "@/features/pharmacy/assets";
import { formatNaira, medicines } from "@/features/pharmacy/constants/data";
import { useCart } from "@/features/pharmacy/context/CartContext";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function MedicineOverview() {
  const router = useAppRouter();
  const insets = useSafeAreaInsets();
  const { add } = useCart();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const medicine = medicines.find((m) => m.id === id) ?? medicines[1];
  const [qty, setQty] = useState(1);

  return (
    <View style={styles.root}>
      <Animated.ScrollView
        entering={FadeIn.duration(200)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <View>
          <Image source={medicine.requiresPrescription ? pharmacyAssets.images.hero : medicine.image} style={styles.hero} resizeMode="cover" />
          <BackButton
            style={[styles.back, { top: insets.top + 8, marginBottom: 0, backgroundColor: "white" }]}
          />
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text weight="bold" style={styles.title}>
              {medicine.name}
            </Text>
            <Text weight="bold" style={styles.price}>
              {formatNaira(medicine.price)}
            </Text>
          </View>

          <View style={styles.badges}>
            {medicine.requiresPrescription && (
              <View style={[styles.badge, { backgroundColor: "#FEFCE8", borderColor: "#FEF08A" }]}>
                <Ionicons name="lock-closed-outline" size={12} color="#A16207" />
                <Text weight="semibold" style={[styles.badgeText, { color: "#A16207" }]}>
                  Prescription Required
                </Text>
              </View>
            )}
            <View style={[styles.badge, { backgroundColor: "#ECFDF3", borderColor: "#ABEFC6" }]}>
              <Ionicons name="checkmark-circle-outline" size={12} color="#067647" />
              <Text weight="semibold" style={[styles.badgeText, { color: "#067647" }]}>
                In Stock
              </Text>
            </View>
          </View>

          {medicine.requiresPrescription && (
            <View style={styles.notice}>
              <Ionicons name="shield-outline" size={20} color="#F79009" />
              <View style={{ flex: 1, gap: 2 }}>
                <Text weight="semibold" style={styles.noticeTitle}>
                  Prescription Required
                </Text>
                <Text weight="regular" style={styles.noticeText}>
                  This medication requires a valid prescription. Please have your
                  prescription code ready at checkout. Our pharmacist verifies
                  every order.
                </Text>
              </View>
            </View>
          )}

          <Text weight="semibold" style={styles.label}>
            DESCRIPTION
          </Text>
          <Text weight="regular" style={styles.paragraph}>
            {medicine.description}
          </Text>
          <Text weight="semibold" style={[styles.label, { marginTop: 24 }]}>
            USAGE
          </Text>
          <Text weight="regular" style={styles.paragraph}>
            {medicine.usage}
          </Text>
        </View>
      </Animated.ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <View style={styles.stepper}>
          <Pressable onPress={() => setQty((q) => Math.max(1, q - 1))} hitSlop={8}>
            <Ionicons name="remove" size={18} color="#161A1D" />
          </Pressable>
          <Text weight="bold" style={{ fontSize: 16, color: "#161A1D" }}>
            {qty}
          </Text>
          <Pressable onPress={() => setQty((q) => q + 1)} hitSlop={8}>
            <Ionicons name="add" size={18} color="#161A1D" />
          </Pressable>
        </View>
        <Pressable
          style={styles.addBtn}
          onPress={() => {
            add(medicine, qty);
            router.back();
          }}
        >
          <Ionicons name="cart-outline" size={20} color="white" />
          <Text weight="semibold" style={styles.addText}>
            Add To Cart · {formatNaira(medicine.price * qty)}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "white" },
  hero: { width: "100%", height: 220 },
  back: { position: "absolute", left: 16 },
  body: { padding: 16, gap: 12 },
  titleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontSize: 20, lineHeight: 28, color: "#1D2939", flex: 1 },
  price: { fontSize: 20, lineHeight: 28, color: "#155EEF" },
  badges: { flexDirection: "row", gap: 8 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: { fontSize: 12, lineHeight: 16 },
  notice: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: "#FEFCE8",
    borderWidth: 1,
    borderColor: "#FEF08A",
    borderRadius: 12,
    padding: 12,
  },
  noticeTitle: { fontSize: 12, lineHeight: 18, color: "#B54708" },
  noticeText: { fontSize: 12, lineHeight: 18, color: "#B54708" },
  label: { fontSize: 12, lineHeight: 16, color: "#667085", letterSpacing: 0.6, marginTop: 8, paddingHorizontal: 4 },
  paragraph: { fontSize: 14, lineHeight: 24, color: "#161A1D", paddingHorizontal: 4 },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    gap: 12,
    padding: 16,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: "#F2F4F7",
  },
  stepper: {
    width: 116,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#F0F3F8",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  addBtn: {
    flex: 1,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#155EEF",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  addText: { color: "white", fontSize: 14, lineHeight: 20 },
});
