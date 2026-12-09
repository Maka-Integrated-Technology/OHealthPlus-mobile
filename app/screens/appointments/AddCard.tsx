import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { ROUTES } from "@/constants/routes";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Switch, TextInput, View } from "react-native";

/**
 * Figma "Add Card". MOCK: card details are NOT sent anywhere or stored — a real
 * implementation must use the payment provider's card SDK (no raw PAN handling).
 */
export default function AddCard() {
  const router = useAppRouter();
  const params = useLocalSearchParams<{
    professionalId?: string;
    consultationType?: string;
    bookingDate?: string;
    bookingTime?: string;
    kind?: string;
  }>();
  const [holder, setHolder] = useState("");
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [save, setSave] = useState(true);
  const valid = holder.trim() && number.replace(/\s/g, "").length >= 12 && expiry.length >= 4 && cvv.length >= 3;

  return (
    <Screen>
      <View style={styles.header}>
        <BackButton style={{ marginBottom: 0 }} />
        <Text weight="semibold" style={styles.title}>
          Add Card
        </Text>
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Field label="Card Holder Name" placeholder="Jane Doe" value={holder} onChangeText={setHolder} />
          <Field label="Card Number" placeholder="1567 9854 2354 0734" value={number} onChangeText={setNumber} keyboardType="number-pad" />
          <View style={{ flexDirection: "row", gap: 16 }}>
            <View style={{ flex: 1 }}>
              <Field label="Expiry Date" placeholder="03/30" value={expiry} onChangeText={setExpiry} keyboardType="number-pad" />
            </View>
            <View style={{ flex: 1 }}>
              <Field label="CVV" placeholder="667" value={cvv} onChangeText={setCvv} keyboardType="number-pad" secureTextEntry />
            </View>
          </View>
          <View style={styles.saveRow}>
            <Text weight="regular" style={styles.saveText}>
              Save Card data for payments
            </Text>
            <Switch value={save} onValueChange={setSave} trackColor={{ true: "#155EEF", false: "#E5E7EB" }} thumbColor="white" />
          </View>
        </ScrollView>
        <View style={{ paddingBottom: 16 }}>
          <Button
            size="lg"
            disabled={!valid}
            onPress={() =>
              router.replace(ROUTES.APPOINTMENT_PAYMENT_METHOD, {
                ...params,
                cardLast4: number.replace(/\s/g, "").slice(-2),
              } as Record<string, string>)
            }
          >
            Confirm Payment
          </Button>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function Field({ label, ...props }: { label: string } & React.ComponentProps<typeof TextInput>) {
  return (
    <View style={{ gap: 6 }}>
      <Text weight="semibold" style={styles.label}>
        {label}
      </Text>
      <TextInput placeholderTextColor="#6C737F" style={styles.input} {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingTop: 20, paddingBottom: 12 },
  title: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#161A1D" },
  content: { paddingTop: 12, gap: 20, paddingBottom: 24 },
  label: { fontSize: 14, lineHeight: 20, color: "#384250" },
  input: {
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D2D6DB",
    backgroundColor: "white",
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#21100B",
    fontFamily: "Inter-Regular",
    shadowColor: "#101828",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  saveRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  saveText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#1A1A1A" },
});
