import { BackButton } from "@/components/BackButton";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { Chip, FeeFooter, SectionTitle } from "@/features/appointments/components/NurseUi";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, TextInput, View } from "react-native";

const DURATIONS = ["1 Day", "3 Days", "1 Week", "2 Weeks", "1 Month", "Long Term"];
const FREQUENCIES = ["24 hour live-in", "Daily basis", "One-time visit", "Weekends only", "Weekdays only"];
const SHIFTS = [
  { id: "Morning", range: "8 AM - 12 PM" },
  { id: "Afternoon", range: "8 AM - 12 PM" },
  { id: "Night Shift", range: "8 AM - 12 PM" },
];

/** Figma "Schedule Service" (nurse / caregiver booking). Pricing is MOCK (no nurse-care API). */
export default function NurseSchedule() {
  const router = useAppRouter();
  const { professionalId } = useLocalSearchParams<{ professionalId?: string }>();
  const [address, setAddress] = useState("");
  const [duration, setDuration] = useState("1 Week");
  const [freq, setFreq] = useState("Daily basis");
  const [shift, setShift] = useState("Morning");

  return (
    <Screen>
      <View style={styles.header}>
        <BackButton style={{ marginBottom: 0 }} />
        <Text weight="semibold" style={styles.title}>
          Schedule Service
        </Text>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.block}>
          <SectionTitle>Home Address</SectionTitle>
          <View style={styles.input}>
            <Ionicons name="location-outline" size={20} color="#9DA4AE" />
            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder="Enter home or street address"
              placeholderTextColor="#D2D6DB"
              style={styles.inputText}
            />
          </View>
        </View>

        <View style={styles.block}>
          <SectionTitle>Preferred Start Date</SectionTitle>
          <View style={styles.row}>
            <TimeBox label="From" value="9:00 AM" />
            <TimeBox label="To" value="12:00 PM" />
          </View>
        </View>

        <View style={styles.block}>
          <SectionTitle>Care Duration</SectionTitle>
          <View style={styles.wrap}>
            {DURATIONS.map((d) => (
              <Chip key={d} label={d} active={duration === d} onPress={() => setDuration(d)} />
            ))}
          </View>
        </View>

        <View style={styles.block}>
          <SectionTitle>Frequency</SectionTitle>
          <View style={styles.wrap}>
            {FREQUENCIES.map((f) => (
              <Chip key={f} label={f} active={freq === f} onPress={() => setFreq(f)} />
            ))}
          </View>
        </View>

        <View style={styles.block}>
          <SectionTitle>Shift Timing Preference</SectionTitle>
          <View style={styles.wrap}>
            {SHIFTS.map((s) => (
              <Chip key={s.id} label={s.id} sub={s.range} active={shift === s.id} onPress={() => setShift(s.id)} />
            ))}
          </View>
        </View>

        <View style={styles.row}>
          <View style={{ flex: 1, gap: 8 }}>
            <SectionTitle>Start At</SectionTitle>
            <TimeBox value="9:00 AM" />
          </View>
          <View style={{ flex: 1, gap: 8 }}>
            <SectionTitle>Ends At</SectionTitle>
            <TimeBox value="12:00 PM" />
          </View>
        </View>
      </ScrollView>
      <FeeFooter
        fee="₦15,000"
        cta="Continue"
        disabled={!address.trim()}
        onPress={() => router.toNursePatientDetails({ professionalId: professionalId ?? "", address, duration, frequency: freq, shift })}
      />
    </Screen>
  );
}

function TimeBox({ label, value }: { label?: string; value: string }) {
  return (
    <View style={[styles.time, { flex: 1 }]}>
      {label ? (
        <Text weight="medium" style={styles.timeLabel}>
          {label}
        </Text>
      ) : null}
      <Text weight="regular" style={styles.timeValue}>
        {value}
      </Text>
      <Ionicons name="time-outline" size={18} color="#4D5761" />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingTop: 20, paddingBottom: 12 },
  title: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#161A1D" },
  content: { paddingTop: 12, gap: 24, paddingBottom: 24 },
  block: { gap: 12 },
  row: { flexDirection: "row", gap: 12 },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  input: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    height: 56,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 16,
  },
  inputText: { flex: 1, fontSize: 16, letterSpacing: -0.8, fontFamily: "Inter-Regular", color: "#4D5761" },
  time: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
    backgroundColor: "white",
  },
  timeLabel: { fontSize: 14, lineHeight: 16.8, color: "#1F2A37" },
  timeValue: { flex: 1, fontSize: 14, lineHeight: 16.8, color: "#4D5761", textAlign: "right" },
});
