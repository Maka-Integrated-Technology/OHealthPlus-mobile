import Button from "@/components/Button";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import successIcon from "@/features/appointments/assets/icons/Illustration.png";
import { Image, StyleSheet, View } from "react-native";

/** Figma nurse booking "Success" (Appointment Confirmed). */
export default function NurseSuccess() {
  const router = useAppRouter();
  return (
    <Screen>
      <View style={styles.center}>
        <Image source={successIcon} style={{ width: 100, height: 100 }} resizeMode="contain" />
        <Text weight="semibold" style={styles.title}>
          Appointment Confirmed
        </Text>
        <Text weight="regular" style={styles.sub}>
          You have booked the services of Dr Ngozi Adeyemi
        </Text>
      </View>
      <View style={{ paddingBottom: 16 }}>
        <Button size="lg" onPress={() => router.toHome()}>
          Back to Dashboard
        </Button>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16, paddingHorizontal: 8 },
  title: { fontSize: 26, lineHeight: 28.6, letterSpacing: -0.8, color: "#161A1D", textAlign: "center" },
  sub: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8, color: "#71717A", textAlign: "center" },
});
