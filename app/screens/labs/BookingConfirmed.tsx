import Button from "@/features/labs/components/LabButton";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import { labsData } from "@/features/labs/constants/labs";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { Platform, StyleSheet, View } from "react-native";

export default function BookingConfirmed() {
  const router = useAppRouter();
  const { labId, bookingId } = useLocalSearchParams<{
    labId?: string;
    bookingId?: string;
  }>();
  const lab = labsData.find((l) => l.id === labId) ?? labsData[0];

  return (
    <Screen>
      <View style={styles.content}>
        <View style={styles.introGroup}>
          <View style={styles.iconCircle}>
            <Ionicons name="checkmark" size={48} color={Colors.primary} />
          </View>
          <Text weight="bold" style={styles.title}>
            Booking Confirmed!
          </Text>
          <Text weight="regular" style={styles.description}>
            Your appointment at {lab.name} has been successfully booked.
          </Text>
        </View>

        <View style={styles.idCard}>
          <Text weight="regular" style={styles.idLabel}>
            Booking ID
          </Text>
          <Text weight="bold" style={styles.idValue}>
            #{bookingId ?? "LAB-9482-XY"}
          </Text>
        </View>

        <View style={styles.actions}>
          <Button onPress={() => router.toHome()} style={{ backgroundColor: "#2970FF", borderColor: "#2970FF", borderRadius: 12 }}>
            Back to Home
          </Button>
          <Button type="clear" onPress={() => router.toMyTests()} style={styles.viewBookingButton}>
            View Booking
          </Button>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 40,
  },
  introGroup: {
    alignItems: "center",
    gap: 18,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.lightBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    lineHeight: 24,
    color: Colors.black100,
    textAlign: "center",
  },
  description: {
    fontSize: 14,
    lineHeight: 24,
    color: Colors.lightGray2,
    textAlign: "center",
  },
  idCard: {
    backgroundColor: "#FCFCFD",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 16,
    paddingVertical: 11,
    paddingHorizontal: 17,
    width: "100%",
  },
  idLabel: {
    fontSize: 14,
    lineHeight: 20,
    color: "#64748B",
  },
  idValue: {
    fontSize: 18,
    lineHeight: 28,
    letterSpacing: 0.9,
    fontFamily: Platform.select({ ios: "Menlo", default: "monospace" }),
    color: "#0F172A",
    marginTop: 4,
  },
  actions: {
    width: "100%",
    gap: 12,
  },
  viewBookingButton: {
    borderColor: Colors.neutral200,
    borderWidth: 1,
    borderRadius: 12,
  },
});
