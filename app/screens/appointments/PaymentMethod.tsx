import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { useCreateBooking } from "@/features/appointments/hooks/useAppointments";
import type { BookingConsultationType } from "@/features/appointments/types";
import { getApiErrorMessage } from "@/utils/apiError";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";

type Method = "paypal" | "apple" | "google";
const OPTIONS: { id: Method; label: string; icon: keyof typeof Ionicons.glyphMap; color: string }[] = [
  { id: "paypal", label: "PayPal", icon: "logo-paypal", color: "#28356A" },
  { id: "apple", label: "Apple Pay", icon: "logo-apple", color: "#000000" },
  { id: "google", label: "Google Pay", icon: "logo-google", color: "#4285F4" },
];

/**
 * Figma "Payment method". No payment SDK is integrated yet (MOCK): choosing a
 * method books the appointment through the existing booking API, as the old
 * Apple/Google Pay buttons on Confirm did.
 */
export default function PaymentMethod() {
  const router = useAppRouter();
  const params = useLocalSearchParams<{
    professionalId?: string;
    consultationType?: string;
    bookingDate?: string;
    bookingTime?: string;
    cardLast4?: string;
    kind?: string;
  }>();
  const { mutate: createBooking, isPending, error } = useCreateBooking();
  const [selected, setSelected] = useState<Method | "card" | null>(params.cardLast4 ? "card" : null);

  const pay = (method: Method | "card") => {
    setSelected(method);
    // Nurse/caregiver bookings have no booking API yet (MOCK): go straight to success.
    if (params.kind === "nurse") {
      router.toNurseSuccess();
      return;
    }
    const { professionalId, bookingDate, bookingTime, consultationType } = params;
    if (!professionalId || !bookingDate || !bookingTime || !consultationType) return;
    createBooking(
      {
        professional_id: professionalId,
        booking_date: bookingDate,
        booking_time: bookingTime,
        consultation_type: consultationType as BookingConsultationType,
      },
      { onSuccess: (b) => router.toAppointmentConfirmed({ bookingId: b.id }) }
    );
  };

  const addCard = () =>
    router.toAddCard({
      kind: params.kind,
      professionalId: params.professionalId,
      consultationType: params.consultationType,
      bookingDate: params.bookingDate,
      bookingTime: params.bookingTime,
    });

  return (
    <Screen>
      <View style={styles.header}>
        <BackButton style={{ marginBottom: 0 }} />
        <Text weight="semibold" style={styles.title}>
          Payment Method
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text weight="medium" style={styles.section}>
          Choose your payment method
        </Text>

        {params.cardLast4 ? (
          <Pressable style={styles.row} onPress={() => pay("card")} disabled={isPending}>
            <View style={styles.tile}>
              <Ionicons name="card" size={24} color="#155EEF" />
            </View>
            <Text weight="regular" style={[styles.rowText, { flex: 1, fontWeight: "400", color: "#21100B" }]}>
              1567 **** **** **{params.cardLast4}
            </Text>
            <Radio active={selected === "card"} />
          </Pressable>
        ) : (
          <Pressable style={styles.row} onPress={addCard}>
            <View style={styles.tile}>
              <Ionicons name="card-outline" size={24} color="#155EEF" />
            </View>
            <Text weight="medium" style={[styles.rowText, { flex: 1 }]}>
              Add new card
            </Text>
            <View style={styles.plus}>
              <Ionicons name="add" size={20} color="#161A1D" />
            </View>
          </Pressable>
        )}

        <Text weight="medium" style={styles.section}>
          More payment options
        </Text>
        {params.cardLast4 && (
          <Pressable style={styles.row} onPress={addCard}>
            <View style={styles.tile}>
              <Ionicons name="card-outline" size={24} color="#155EEF" />
            </View>
            <Text weight="medium" style={[styles.rowText, { flex: 1 }]}>
              Add new card
            </Text>
            <View style={styles.plus}>
              <Ionicons name="add" size={20} color="#161A1D" />
            </View>
          </Pressable>
        )}
        {OPTIONS.map((o) => (
          <Pressable key={o.id} style={styles.row} onPress={() => pay(o.id)} disabled={isPending}>
            <View style={styles.tile}>
              <Ionicons name={o.icon} size={24} color={o.color} />
            </View>
            <Text weight="medium" style={[styles.rowText, { flex: 1 }]}>
              {o.label}
            </Text>
            <Radio active={selected === o.id} />
          </Pressable>
        ))}

        {isPending && <ActivityIndicator color="#155EEF" style={{ marginTop: 8 }} />}
        {error ? (
          <Text weight="regular" style={styles.error}>
            {getApiErrorMessage(error)}
          </Text>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

function Radio({ active }: { active: boolean }) {
  return (
    <View style={[styles.check, active && styles.checkActive]}>
      {active && <View style={styles.dot} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingTop: 20, paddingBottom: 12 },
  title: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#161A1D" },
  content: { paddingTop: 4, gap: 16, paddingBottom: 40 },
  section: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#1A1A1A" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: 67,
    paddingHorizontal: 10,
    backgroundColor: "#FAFAFA",
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
    borderRadius: 16,
  },
  tile: { width: 44, height: 44, borderRadius: 12, backgroundColor: "#F3F4F6", alignItems: "center", justifyContent: "center" },
  rowText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#1B1B1D" },
  plus: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#F1F5F9", alignItems: "center", justifyContent: "center" },
  check: { width: 24, height: 24, borderRadius: 4, borderWidth: 1, borderColor: "#D0D5DD", backgroundColor: "white", alignItems: "center", justifyContent: "center" },
  checkActive: { backgroundColor: "#EFF4FF", borderColor: "#1570EF" },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#1570EF" },
  error: { fontSize: 14, color: "#F04438" },
});
