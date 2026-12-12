import DetailHeader from "@/components/DetailHeader";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { Ionicons } from "@expo/vector-icons";
import { Linking, ScrollView, StyleSheet, View } from "react-native";

const TOPICS: { label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { label: "Getting Started", icon: "help-circle-outline" },
  { label: "Appointments", icon: "calendar-outline" },
  { label: "Account & Billing", icon: "card-outline" },
  { label: "Privacy & Security", icon: "lock-closed-outline" },
];

export default function Help() {
  return (
    <Screen>
      <DetailHeader title="Help & Support" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={{ gap: 14 }}>
          <Text weight="medium" style={styles.heading}>
            Help & Support Topics
          </Text>
          <View style={{ gap: 8 }}>
            {TOPICS.map((t) => (
              <View key={t.label} style={styles.row}>
                <Ionicons name={t.icon} size={20} color="#4D5761" />
                <Text weight="medium" style={styles.rowText}>
                  {t.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ gap: 14 }}>
          <View style={{ gap: 8 }}>
            <Text weight="medium" style={styles.heading}>
              Need more help?
            </Text>
            <Text weight="regular" style={styles.body}>
              We're here for you. Send us a message and our support team will respond within 24 hours.
            </Text>
          </View>
          <Contact
            icon="mail-outline"
            tint="#D1E0FF"
            iconColor="#155EEF"
            title="Email Support"
            sub="support@OHealth+.com"
            onPress={() => Linking.openURL("mailto:support@ohealth.com")}
          />
          <Contact
            icon="call-outline"
            tint="#D1FADF"
            iconColor="#039855"
            title="Phone Support"
            sub="1-800-HEALTH (Mon-fri, 9am-7pm)"
          />
        </View>
      </ScrollView>
    </Screen>
  );
}

function Contact({
  icon,
  tint,
  iconColor,
  title,
  sub,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  tint: string;
  iconColor: string;
  title: string;
  sub: string;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.contact}>
      <View style={[styles.tile, { backgroundColor: tint }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <View style={{ gap: 4 }}>
        <Text weight="medium" style={styles.contactTitle}>
          {title}
        </Text>
        <Text weight="regular" style={styles.contactSub}>
          {sub}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 12, gap: 48, paddingBottom: 40 },
  heading: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#4D5761" },
  body: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#4D5761" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    height: 52,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  rowText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#4D5761" },
  contact: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: "#FAFAFA",
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
  },
  tile: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  contactTitle: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#1B1B1D" },
  contactSub: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#7E7E7E" },
});
