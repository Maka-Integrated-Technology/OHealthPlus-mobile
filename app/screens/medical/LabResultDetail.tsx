import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import {
  LabParameterTable,
  ShareMethod,
  ShareResultSheet,
} from "@/features/medical/components";
import { useLabResult } from "@/features/medical/hooks/useMedical";
import { formatLongDate } from "@/features/medical/utils/formatters";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import Svg, { Circle, Path, Polyline } from "react-native-svg";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

const SHARE_LABELS: Record<ShareMethod, string> = {
  copy: "Link copied",
  whatsapp: "Shared via WhatsApp",
  email: "Shared via Email",
  message: "Shared via Message",
};

export default function LabResultDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { data, isLoading } = useLabResult(id ?? "");
  const [shareOpen, setShareOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(true);

  const handleShare = (method: ShareMethod) => {
    setShareOpen(false);
    // Simulated — a real implementation would build a share link / payload.
    Alert.alert("Share Lab Result", SHARE_LABELS[method]);
  };

  return (
    <Screen>
      <View style={styles.header}>
        <BackButton />
        <Text weight="semibold" style={styles.headerTitle} numberOfLines={1}>
          {data?.name ?? "Lab Result"}
        </Text>
        <TouchableOpacity
          style={styles.shareButton}
          onPress={() => setShareOpen(true)}
          disabled={!data}
          hitSlop={8}
        >
          <Ionicons name="share-social-outline" size={22} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <View style={styles.loader}>
          <ActivityIndicator color={Colors.primary} />
        </View>
      ) : !data ? (
        <View style={styles.loader}>
          <Text weight="regular" style={styles.emptyText}>
            This lab result is unavailable.
          </Text>
        </View>
      ) : (
        <>
          <ScrollView
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {toastVisible ? (
              <View style={styles.toast}>
                <View style={styles.toastMessage}>
                  <TickCircle />
                  <Text weight="medium" style={styles.toastText}>
                    Download Successful
                  </Text>
                </View>
                <TouchableOpacity hitSlop={8} onPress={() => setToastVisible(false)}>
                  <CloseX />
                </TouchableOpacity>
              </View>
            ) : null}

            <View style={styles.sheet}>
              {/* Lab header */}
              <View style={styles.labBlock}>
                <View style={styles.labHeader}>
                  {/* Placeholder: Figma shows the lab's own logo (36x36) */}
                  <View style={styles.labLogo}>
                    <Ionicons name="flask-outline" size={22} color={Colors.primary} />
                  </View>
                  <View style={{ flex: 1, gap: 8 }}>
                    <Text weight="medium" style={styles.labName}>
                      {data.lab_name.toUpperCase()}
                    </Text>
                  </View>
                </View>
                <View style={styles.refRow}>
                  <Text weight="regular" style={styles.refText}>
                    Ref ID: {data.reference_no}
                  </Text>
                  <Text weight="regular" style={[styles.refText, { textAlign: "right" }]}>
                    Generated: {formatLongDate(data.generated_at)}
                  </Text>
                </View>
              </View>

              {/* Patient information */}
              <View style={styles.patientCard}>
                <Text weight="medium" style={styles.sectionTitle}>
                  PATIENT INFORMATION
                </Text>
                <InfoRow label="PATIENT NAME:" value={data.patient_name} />
                <InfoRow label="PATIENT ID:" value={data.patient_id} />
                <InfoRow label="ORDERING PHYSICIAN:" value={data.ordering_physician} />
              </View>

              {/* Parameters */}
              <View style={styles.tableCard}>
                <LabParameterTable parameters={data.parameters} />
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Button size="lg" onPress={() => Alert.alert("View Full Report", "Coming soon")}>
              View Full Report
            </Button>
          </View>
        </>
      )}

      <ShareResultSheet
        visible={shareOpen}
        onClose={() => setShareOpen(false)}
        onShare={handleShare}
      />
    </Screen>
  );
}

// Figma "tick-circle" (bold, 24px, #039855) and "close" (14px cross) — drawn, not exported.
function TickCircle() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={10} fill="#039855" />
      <Polyline
        points="7.8,12.3 10.7,15.2 16.3,9.4"
        stroke="#D1FADF"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function CloseX() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M7 7L17 17M17 7L7 17" stroke="#039855" strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text weight="regular" style={styles.infoLabel}>
        {label}
      </Text>
      <Text weight="regular" style={styles.infoValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 8,
    gap: 12,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    lineHeight: 19.8,
    letterSpacing: -0.8,
    color: "#161A1D",
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAFAFA",
  },
  loader: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 14,
    color: Colors.neutral,
  },
  content: {
    paddingTop: 12,
    paddingBottom: 24,
    gap: 24,
  },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    backgroundColor: "#D1FADF",
    borderRadius: 8,
    padding: 16,
  },
  toastMessage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  toastText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#039855",
  },
  sheet: {
    backgroundColor: "#FAFAFA",
    borderRadius: 24,
    paddingTop: 16,
    paddingHorizontal: 8,
    paddingBottom: 8,
    gap: 24,
  },
  labBlock: {
    gap: 12,
  },
  labHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  labLogo: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#D1E0FF",
    alignItems: "center",
    justifyContent: "center",
  },
  labName: {
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.8,
    color: "#1A1A1A",
  },
  refRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  refText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#6C737F",
  },
  patientCard: {
    paddingVertical: 16,
    gap: 12,
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1A1A1A",
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
  },
  infoLabel: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#4D5761",
  },
  infoValue: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1A1A1A",
    textAlign: "right",
  },
  tableCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 8,
  },
  footer: {
    paddingVertical: 16,
  },
});
