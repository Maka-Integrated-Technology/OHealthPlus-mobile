import { sheetColumn } from "@/constants/layout";
import { Text } from "@/components/Text";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { ActivityIndicator, Modal, Platform, StyleSheet, TouchableOpacity, View } from "react-native";

interface Props {
  visible: boolean;
  amount: number;
  onClose: () => void;
  /** Called after the (mock) transfer confirmation finishes. */
  onConfirmed: () => void;
}

const MONO = Platform.select({ ios: "Menlo", default: "monospace" });
const START_SECONDS = 29 * 60 + 46;

/** Figma "bank transfer" sheet. Account details and confirmation are MOCK data. */
export default function BankTransferSheet({ visible, amount, onClose, onConfirmed }: Props) {
  const [left, setLeft] = useState(START_SECONDS);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!visible) {
      setLeft(START_SECONDS);
      setConfirming(false);
      return;
    }
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [visible]);

  useEffect(() => {
    if (!confirming) return;
    const id = setTimeout(onConfirmed, 1800);
    return () => clearTimeout(id);
  }, [confirming, onConfirmed]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <TouchableOpacity style={{ flex: 1 }} onPress={onClose} />
        <View style={styles.sheet}>
          <Text weight="semibold" style={styles.title}>
            Payment Information
          </Text>
          <View style={styles.body}>
            <Text weight="regular" style={styles.transfer}>
              Transfer{" "}
              <Text weight="bold" style={styles.transfer}>
                ₦{amount.toLocaleString("en-NG")}
              </Text>{" "}
              to:
            </Text>
            <View style={styles.card}>
              <Text weight="bold" style={[styles.account, { fontFamily: MONO }]}>
                0123 4567 89
              </Text>
              <Text weight="regular" style={styles.bank}>
                OHealth Bank
              </Text>
            </View>
            <View style={styles.expiry}>
              <Ionicons name="time-outline" size={16} color="#EF6820" />
              <Text weight="semibold" style={styles.expiryText}>
                Account expires in {mm}:{ss}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.cta}
            disabled={confirming}
            onPress={() => setConfirming(true)}
            activeOpacity={0.8}
          >
            {confirming && <ActivityIndicator size="small" color="white" />}
            <Text weight="bold" style={styles.ctaText}>
              {confirming ? "Confirming transfer..." : "I have sent the money"}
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
  body: { alignItems: "center", gap: 11 },
  transfer: { fontSize: 14, lineHeight: 20, color: "#1F2A37" },
  card: { width: "100%", backgroundColor: "#F5F8FF", borderRadius: 16, padding: 16, alignItems: "center" },
  account: { fontSize: 20, lineHeight: 28, letterSpacing: 2, color: "#1F2A37", paddingTop: 8 },
  bank: { fontSize: 12, lineHeight: 16, color: "#1F2A37", paddingTop: 4 },
  expiry: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FEF6EE",
    borderRadius: 100,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  expiryText: { fontSize: 12, lineHeight: 16, color: "#EF6820" },
  cta: {
    height: 45,
    borderRadius: 12,
    backgroundColor: "#2970FF",
    flexDirection: "row",
    gap: 8,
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
