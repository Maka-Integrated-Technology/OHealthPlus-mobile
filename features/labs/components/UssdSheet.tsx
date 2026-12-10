import { sheetColumn } from "@/constants/layout";
import { Text } from "@/components/Text";
import { Ionicons } from "@expo/vector-icons";
import { Linking, Modal, Platform, StyleSheet, TouchableOpacity, View } from "react-native";

interface Props {
  visible: boolean;
  onClose: () => void;
  onPaid: () => void;
}

const MONO = Platform.select({ ios: "Menlo", default: "monospace" });
const USSD_CODE = "*880*105#"; // MOCK code from Figma

/** Figma "ussd" sheet. */
export default function UssdSheet({ visible, onClose, onPaid }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <TouchableOpacity style={{ flex: 1 }} onPress={onClose} />
        <View style={styles.sheet}>
          <Text weight="semibold" style={styles.title}>
            Payment Information
          </Text>
          <View style={styles.card}>
            <Text weight="regular" style={styles.dial}>
              Dial the code below to pay:
            </Text>
            <Text weight="bold" style={[styles.code, { fontFamily: MONO }]}>
              {USSD_CODE}
            </Text>
            <TouchableOpacity
              style={styles.tap}
              activeOpacity={0.8}
              onPress={() => Linking.openURL(`tel:${encodeURIComponent(USSD_CODE)}`)}
            >
              <Ionicons name="call-outline" size={16} color="white" />
              <Text weight="semibold" style={styles.tapText}>
                Tap to Dial
              </Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.cta} onPress={onPaid} activeOpacity={0.8}>
            <Text weight="bold" style={styles.ctaText}>
              I have sent the payment
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(51,51,51,0.35)", justifyContent: "flex-end" },
  sheet: {
    ...sheetColumn,
    backgroundColor: "white",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 36,
    gap: 20,
  },
  title: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#1F2A37" },
  card: { backgroundColor: "#F5F8FF", borderRadius: 16, padding: 16, alignItems: "center", gap: 8 },
  dial: { fontSize: 14, lineHeight: 20, color: "#4D5761" },
  code: { fontSize: 24, lineHeight: 32, letterSpacing: 2.4, color: "#1F2A37" },
  tap: {
    height: 40,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: "#2970FF",
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  tapText: { color: "white", fontSize: 14, lineHeight: 20 },
  cta: {
    height: 45,
    borderRadius: 12,
    backgroundColor: "#2970FF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#2B7FFF",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  ctaText: { color: "white", fontSize: 14, lineHeight: 24 },
});
