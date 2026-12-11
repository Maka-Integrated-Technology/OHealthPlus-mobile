import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from "react-native";

const FIELDS = [
  "Patient name",
  "Age",
  "Gender",
  "Primary Condition",
  "Mobility Status",
  "Emergency Contact",
  "Special Instructions (Optional)",
] as const;

/** Figma "Patient details". The file picker is a visual placeholder (no upload API). */
export default function NursePatientDetails() {
  const router = useAppRouter();
  const params = useLocalSearchParams<Record<string, string>>();
  const [values, setValues] = useState<Record<string, string>>({});
  const required = FIELDS.slice(0, 6);
  const valid = required.every((f) => (values[f] ?? "").trim().length > 0);

  return (
    <Screen>
      <View style={styles.header}>
        <BackButton style={{ marginBottom: 0 }} />
        <Text weight="semibold" style={styles.title}>
          Patient details
        </Text>
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.upload}>
            <Text weight="medium" style={styles.uploadTitle}>
              Upload Medical Document (Optional)
            </Text>
            <Text weight="regular" style={styles.hint}>
              Doctor prescriptions, medical reports, hospital discharge summaries
            </Text>
            <Text weight="regular" style={[styles.hint, { textAlign: "center" }]}>
              Drag your file here or select a file. Accepted file types: .docx, .pdf, .png, .jpg
            </Text>
            <View style={styles.select}>
              <Text weight="medium" style={styles.selectText}>
                Select File
              </Text>
            </View>
          </View>

          <Text weight="semibold" style={styles.details}>
            Details
          </Text>
          {FIELDS.map((f) => (
            <View key={f} style={{ gap: 8 }}>
              <Text weight="medium" style={styles.label}>
                {f}
              </Text>
              <TextInput
                value={values[f] ?? ""}
                onChangeText={(t) => setValues((v) => ({ ...v, [f]: t }))}
                style={[styles.input, f.startsWith("Special") && { height: 90, textAlignVertical: "top", paddingTop: 12 }]}
                multiline={f.startsWith("Special")}
                keyboardType={f === "Age" ? "number-pad" : f === "Emergency Contact" ? "phone-pad" : "default"}
              />
            </View>
          ))}
        </ScrollView>
        <View style={{ paddingBottom: 12 }}>
          <Button
            size="lg"
            disabled={!valid}
            onPress={() => router.toNurseConfirm({ ...params, condition: values["Primary Condition"], patient: values["Patient name"] } as Record<string, string>)}
          >
            Submit Details
          </Button>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingTop: 20, paddingBottom: 12 },
  title: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#161A1D" },
  content: { paddingTop: 12, gap: 16, paddingBottom: 24 },
  upload: { backgroundColor: "#F9FAFB", borderRadius: 6, padding: 12, gap: 8, alignItems: "center" },
  uploadTitle: { fontSize: 16, lineHeight: 17.6, color: "#111927" },
  hint: { fontSize: 12, lineHeight: 14.4, color: "#6C737F" },
  select: { height: 40, paddingHorizontal: 20, borderRadius: 8, backgroundColor: "#155EEF", justifyContent: "center", marginTop: 4 },
  selectText: { color: "white", fontSize: 14, lineHeight: 14 },
  details: { fontSize: 16, lineHeight: 17.6, color: "#111927" },
  label: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.4, color: "#4D5761" },
  input: {
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "white",
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#4D5761",
    fontFamily: "Inter-Regular",
  },
});
