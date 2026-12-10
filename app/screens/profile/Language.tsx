import { sheetColumn } from "@/constants/layout";
import DetailHeader from "@/components/DetailHeader";
import Button from "@/components/Button";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, Modal, ScrollView, StyleSheet, View } from "react-native";
import { BlurView } from "expo-blur";
import successIcon from "@/features/appointments/assets/icons/Illustration.png";

// UI-only: the app has no i18n layer yet, so selecting a language shows the
// confirmation/success states from Figma without translating the app.
const LANGUAGES = [
  { id: "en", name: "English", native: "English" },
  { id: "es", name: "Español", native: "Spanish" },
  { id: "fr", name: "Français", native: "French" },
  { id: "ar", name: "عربي", native: "Arabic" },
];

export default function Language() {
  const router = useAppRouter();
  const [current, setCurrent] = useState("en");
  const [pending, setPending] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const pendingLang = LANGUAGES.find((l) => l.id === pending);

  if (done) {
    return (
      <Screen>
        <View style={styles.successWrap}>
          <Image source={successIcon} style={{ width: 100, height: 100 }} resizeMode="contain" />
          <Text weight="semibold" style={styles.successTitle}>
            Langue mise à jour
          </Text>
          <Text weight="regular" style={styles.successSub}>
            Votre préférence linguistique a été modifiée avec succès pour le Français
          </Text>
        </View>
        <View style={{ gap: 12, paddingBottom: 16 }}>
          <Button size="lg" onPress={() => router.toHome()}>
            Retour à l'accueil
          </Button>
          <Button
            size="lg"
            type="secondary"
            onPress={() => {
              setCurrent("en");
              setDone(false);
            }}
          >
            Rétablir l'anglais (Undo)
          </Button>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <DetailHeader title="Language" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <Text weight="regular" style={styles.bannerText}>
            Your language preference will be applied across the entire app instantly.
          </Text>
        </View>

        <View style={styles.options}>
          {LANGUAGES.map((l, i) => {
            const active = l.id === current;
            return (
              <Pressable
                key={l.id}
                onPress={() => l.id !== current && setPending(l.id)}
                style={[styles.option, i < LANGUAGES.length - 1 && styles.optionBorder]}
              >
                <View style={[styles.radio, active && styles.radioActive]}>
                  {active && <Ionicons name="checkmark" size={14} color="white" />}
                </View>
                <View style={{ gap: 4 }}>
                  <Text weight="medium" style={styles.optTitle}>
                    {l.name}
                  </Text>
                  <Text weight="regular" style={styles.optSub}>
                    {l.native}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.footer}>
          <Text weight="medium" style={styles.optTitle}>
            Need another language?
          </Text>
          <Text weight="regular" style={styles.footText}>
            We're constantly adding new languages to make OHealth+ more accessible.
          </Text>
          <Text weight="medium" style={styles.link}>
            Report a language ↗
          </Text>
        </View>
      </ScrollView>

      <Modal visible={!!pending} transparent animationType="slide" onRequestClose={() => setPending(null)}>
        <View style={styles.overlay}>
          <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setPending(null)}>
            <View />
          </Pressable>
          <View style={styles.sheet}>
            <Text weight="semibold" style={styles.sheetTitle}>
              Change language?
            </Text>
            <Text weight="regular" style={styles.sheetText}>
              Switch language to {pendingLang?.name}? The app will update immediately.
            </Text>
            <View style={{ gap: 12 }}>
              <Button
                size="lg"
                onPress={() => {
                  if (pending) setCurrent(pending);
                  setPending(null);
                  setDone(true);
                }}
              >
                Confirm
              </Button>
              <Button size="lg" type="secondary" onPress={() => setPending(null)}>
                Cancel
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 24, paddingBottom: 40 },
  banner: { backgroundColor: "#EFF4FF", borderRadius: 16, padding: 16 },
  bannerText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#4D5761" },
  options: { gap: 24, paddingVertical: 12 },
  option: { flexDirection: "row", alignItems: "center", gap: 12, paddingBottom: 14 },
  optionBorder: { borderBottomWidth: 1, borderBottomColor: "#E5E7EB" },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#D0D5DD",
    alignItems: "center",
    justifyContent: "center",
  },
  radioActive: { backgroundColor: "#155EEF", borderColor: "#155EEF" },
  optTitle: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#1A1A1A" },
  optSub: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8, color: "#6C737F" },
  footer: { backgroundColor: "#FAFAFA", borderRadius: 16, padding: 16, gap: 16, marginTop: 0 },
  footText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#4D5761" },
  link: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#004EEB" },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  sheet: {
    ...sheetColumn,
    backgroundColor: "white",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 16,
    paddingTop: 28,
    paddingBottom: 28,
    gap: 20,
  },
  sheetTitle: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#161A1D", textAlign: "center" },
  sheetText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#4D5761", textAlign: "center" },
  successWrap: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16, paddingHorizontal: 8 },
  successTitle: { fontSize: 26, lineHeight: 28.6, letterSpacing: -0.8, color: "#161A1D", textAlign: "center" },
  successSub: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8, color: "#71717A", textAlign: "center" },
});
