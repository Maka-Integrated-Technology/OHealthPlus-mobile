import { BackButton } from "@/components/BackButton";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Pressable from "@/components/Pressable";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

export default function FindPharmacy() {
  const router = useAppRouter();
  const [address, setAddress] = useState("");
  const canSearch = address.trim().length > 0;

  return (
    <Screen>
      <View style={styles.header}>
        <BackButton style={{ marginBottom: 0 }} />
        <View style={styles.support}>
          <Ionicons name="headset" size={18} color="#161A1D" />
        </View>
      </View>

      <Text weight="bold" style={styles.title}>
        Find Your Pharmacy
      </Text>
      <Text weight="medium" style={styles.subtitle}>
        Medications delivered to your door in minutes
      </Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <View style={styles.iconCircle}>
            <Ionicons name="location-outline" size={20} color="#2970FF" />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Text weight="semibold" style={styles.cardTitle}>
              Enable Location Access
            </Text>
            <Text weight="medium" style={styles.cardDesc}>
              Allow OHealth to find pharmacies near you and estimate accurate
              delivery times
            </Text>
          </View>
        </View>
        <Pressable onPress={() => router.toPharmacies()} style={styles.primary}>
          <Ionicons name="locate" size={16} color="white" />
          <Text weight="semibold" style={styles.primaryText}>
            Auto-detect My Location
          </Text>
        </Pressable>
      </View>

      <Text weight="medium" style={styles.or}>
        OR
      </Text>

      <View style={styles.card}>
        <View style={styles.input}>
          <Ionicons name="location-sharp" size={18} color="#161A1D" />
          <TextInput
            value={address}
            onChangeText={setAddress}
            placeholder="Enter delivery address manually"
            placeholderTextColor="#161A1D"
            style={styles.inputText}
          />
        </View>
        <Pressable
          disabled={!canSearch}
          onPress={() => router.toPharmacies()}
          style={[styles.primary, !canSearch && styles.disabled]}
        >
          <Ionicons name="search" size={16} color="white" />
          <Text weight="semibold" style={styles.primaryText}>
            Search
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 16,
  },
  support: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F2F4F7",
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 20, lineHeight: 28, color: "#1D2939", marginTop: 20 },
  subtitle: { fontSize: 14, lineHeight: 20, color: "#000", marginTop: 8, marginBottom: 24 },
  card: { backgroundColor: "#F0F3F8", borderRadius: 10, padding: 20, gap: 14 },
  row: { flexDirection: "row", gap: 12 },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DCE6FB",
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: { fontSize: 14, lineHeight: 20, color: "#1D2939" },
  cardDesc: { fontSize: 12, lineHeight: 16, color: "#000" },
  primary: {
    height: 40,
    borderRadius: 20,
    backgroundColor: "#2970FF",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  disabled: { backgroundColor: "#B2CCFF" },
  primaryText: { color: "white", fontSize: 14, lineHeight: 20 },
  or: { textAlign: "center", fontSize: 14, color: "#000", marginVertical: 14 },
  input: {
    height: 44,
    borderRadius: 8,
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
  },
  inputText: { flex: 1, fontSize: 14, color: "#161A1D", fontFamily: "Inter-Regular" },
});
