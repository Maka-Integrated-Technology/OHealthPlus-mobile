import Avatar, { AvatarFallback } from "@/components/Avatar";
import { BackButton } from "@/components/BackButton";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { FeeFooter } from "@/features/appointments/components/NurseUi";
import { useProfessional } from "@/features/appointments/hooks/useAppointments";
import { getNameInitials } from "@/utils/avatar";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";

/** Figma nurse "Confirm Appointment". Totals are MOCK (10 hrs x N15,000). */
export default function NurseConfirm() {
  const router = useAppRouter();
  const p = useLocalSearchParams<Record<string, string>>();
  const { data: professional } = useProfessional(p.professionalId ?? "");
  const name = professional?.name ?? "Dr. Ngozi Adeyemi";

  return (
    <Screen>
      <View style={styles.header}>
        <BackButton style={{ marginBottom: 0 }} />
        <Text weight="semibold" style={styles.title}>
          Confirm Appointment
        </Text>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Avatar imageUrl={professional?.image} size="xl" rounded="md" accessibilityLabel={name}>
            <AvatarFallback size="xl" rounded="md">
              {getNameInitials(name)}
            </AvatarFallback>
          </Avatar>
          <View style={{ gap: 6 }}>
            <Text weight="semibold" style={styles.name}>
              {name}
            </Text>
            <Text weight="regular" style={styles.role}>
              {professional?.speciality ?? "General Nurse"}
            </Text>
          </View>
        </View>

        <Section title="Patient & Condition">
          <Row label="Patient Gender/Age" value="Female, 66 Yrs" />
          <Row label="Condition" value={p.condition || "Stroke"} />
        </Section>
        <Section title="Schedule & Location">
          <Row label="Address" value={p.address || "Centenary city, Enugu"} />
          <Row label="Date" value="21-07-2026" />
          <Row label="Shift Timing" value="Daily 9 AM - 12 PM" />
        </Section>
        <Section title="Payment Summary">
          <Row label="Hourly Rate" value="₦15,000" valueStyle={{ color: "#9DA4AE", fontSize: 18, lineHeight: 19.8 }} />
          <Row label="Care Visits (10 hrs total)" value="₦150,000" valueStyle={{ color: "#155EEF", fontSize: 18, lineHeight: 19.8 }} />
          <View style={styles.totalRow}>
            <Text weight="medium" style={styles.totalLabel}>
              Total
            </Text>
            <Text weight="semibold" style={styles.total}>
              ₦150,000
            </Text>
          </View>
        </Section>
      </ScrollView>
      <FeeFooter fee="₦150,000" label="Total" cta="Proceed to Payment" onPress={() => router.toNursePayment()} />
    </Screen>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 12 }}>
      <Text weight="semibold" style={styles.section}>
        {title}
      </Text>
      <View style={styles.box}>{children}</View>
    </View>
  );
}

function Row({ label, value, valueStyle }: { label: string; value: string; valueStyle?: object }) {
  return (
    <View style={{ gap: 6 }}>
      <Text weight="regular" style={styles.label}>
        {label}
      </Text>
      <Text weight="semibold" style={[styles.value, valueStyle]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingTop: 20, paddingBottom: 12 },
  title: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#161A1D" },
  content: { paddingTop: 12, gap: 20, paddingBottom: 24 },
  card: { flexDirection: "row", gap: 12, alignItems: "center", backgroundColor: "#FCFCFC", borderRadius: 16, padding: 14 },
  name: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#1A1A1A" },
  role: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#4D5761" },
  section: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#0F172A" },
  box: { backgroundColor: "#FCFCFC", borderRadius: 16, padding: 14, gap: 14 },
  label: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#64748B" },
  value: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#1A1A1A" },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  totalLabel: { fontSize: 14, lineHeight: 16.8, color: "#1A1A1A" },
  total: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#155EEF" },
});
