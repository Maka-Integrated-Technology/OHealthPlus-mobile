import { sheetColumn } from "@/constants/layout";
import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { Modal, StyleSheet, TouchableOpacity, View } from "react-native";

export type ShareMethod = "copy" | "whatsapp" | "email" | "message";

interface ShareResultSheetProps {
  visible: boolean;
  onClose: () => void;
  onShare: (method: ShareMethod) => void;
}

const OPTIONS: {
  method: ShareMethod;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  { method: "copy", label: "Copy link", icon: "link-outline" },
  { method: "whatsapp", label: "WhatsApp", icon: "logo-whatsapp" },
  { method: "email", label: "Email", icon: "mail-outline" },
  { method: "message", label: "Message", icon: "chatbubble-outline" },
];

export function ShareResultSheet({
  visible,
  onClose,
  onShare,
}: ShareResultSheetProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose}>
        <TouchableOpacity activeOpacity={1} style={styles.sheet}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose} hitSlop={8}>
            <Ionicons name="close" size={20} color={Colors.neutral} />
          </TouchableOpacity>

          <View style={styles.iconWrapper}>
            <Ionicons name="share-social-outline" size={24} color={Colors.primary} />
          </View>

          <Text weight="semibold" style={styles.title}>
            Share Lab Result
          </Text>
          <Text weight="regular" style={styles.subtitle}>
            Share your lab report with trusted healthcare providers.
          </Text>

          <View style={styles.options}>
            {OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.method}
                style={styles.option}
                activeOpacity={0.7}
                onPress={() => onShare(option.method)}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name={option.icon} size={22} color={Colors.primary} />
                </View>
                <Text weight="regular" style={styles.optionLabel}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  sheet: {
    ...sheetColumn,
    backgroundColor: "white",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 36,
    alignItems: "center",
    gap: 8,
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    padding: 4,
  },
  iconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#D1E0FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    lineHeight: 19.8,
    letterSpacing: -0.8,
    color: "#161A1D",
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#4D5761",
    textAlign: "center",
  },
  options: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 20,
  },
  option: {
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#D1E0FF",
    alignItems: "center",
    justifyContent: "center",
  },
  optionLabel: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1F2A37",
  },
});
