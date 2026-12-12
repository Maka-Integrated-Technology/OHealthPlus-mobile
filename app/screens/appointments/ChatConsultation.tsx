import { sheetColumn } from "@/constants/layout";
import Avatar, { AvatarFallback } from "@/components/Avatar";
import Button from "@/components/Button";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import { getNameInitials } from "@/utils/avatar";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { FlatList, Modal, StyleSheet, TextInput, View } from "react-native";

type Msg = { id: string; from: "me" | "doctor"; text: string };

// MOCK: there is no chat-consultation backend yet; messages are local state
// seeded with the conversation from the Figma frame.
const SEED: Msg[] = [
  { id: "1", from: "me", text: "I'm not feeling well" },
  { id: "2", from: "doctor", text: "Hi, I'm here to help.\nCan you tell me more about what you're experiencing?" },
  { id: "3", from: "me", text: "I just got my test results" },
  { id: "4", from: "doctor", text: "How long have you been experiencing symptoms?" },
];

export default function ChatConsultation() {
  const router = useAppRouter();
  const { appointmentId, doctorName } = useLocalSearchParams<{ appointmentId?: string; doctorName?: string }>();
  const name = doctorName ?? "Dr. Ngozi Adeyemi";
  const [messages, setMessages] = useState<Msg[]>(SEED);
  const [text, setText] = useState("");
  const [endSheet, setEndSheet] = useState(false);
  const listRef = useRef<FlatList<Msg>>(null);

  const send = () => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { id: String(Date.now()), from: "me", text: text.trim() }]);
    setText("");
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 50);
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Avatar size="md" rounded="md" accessibilityLabel={name}>
          <AvatarFallback size="md" rounded="md">
            {getNameInitials(name)}
          </AvatarFallback>
        </Avatar>
        <View style={{ flex: 1, gap: 2 }}>
          <Text weight="medium" style={styles.name}>
            {name}
          </Text>
          <Text weight="regular" style={styles.role}>
            General Doctor
          </Text>
        </View>
        <Pressable style={styles.end} onPress={() => setEndSheet(true)}>
          <Ionicons name="call" size={20} color="white" style={{ transform: [{ rotate: "135deg" }] }} />
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.from === "me" ? styles.mine : styles.theirs]}>
            <Text weight="regular" style={[styles.msg, item.from === "me" && { color: "white" }]}>
              {item.text}
            </Text>
          </View>
        )}
      />

      <View style={styles.inputBox}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type your concern…"
          placeholderTextColor="#6C737F"
          style={styles.input}
          onSubmitEditing={send}
        />
        <Pressable style={styles.send} onPress={send}>
          <Ionicons name="arrow-up" size={22} color="white" />
        </Pressable>
      </View>

      <Modal visible={endSheet} transparent animationType="slide" onRequestClose={() => setEndSheet(false)}>
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text weight="semibold" style={styles.sheetTitle}>
              End consultation?
            </Text>
            <View style={{ gap: 12 }}>
              <Button
                type="destructive"
                size="lg"
                onPress={() => {
                  setEndSheet(false);
                  router.toConsultationCompleted({ doctorName: name, appointmentId });
                }}
              >
                End chat
              </Button>
              <Button type="secondary" size="lg" onPress={() => setEndSheet(false)}>
                Continue
              </Button>
            </View>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  name: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#1A1A1A" },
  role: { fontSize: 12, lineHeight: 14.4, letterSpacing: -0.2, color: "#4D5761" },
  end: { width: 40, height: 40, borderRadius: 80, backgroundColor: "#F04438", alignItems: "center", justifyContent: "center" },
  list: { paddingVertical: 16, gap: 12 },
  bubble: { maxWidth: "80%", padding: 14 },
  mine: { alignSelf: "flex-end", backgroundColor: "#155EEF", borderTopLeftRadius: 16, borderTopRightRadius: 16, borderBottomLeftRadius: 16, borderBottomRightRadius: 0 },
  theirs: { alignSelf: "flex-start", backgroundColor: "#FAFAFA", borderWidth: 1, borderColor: "#F3F4F6", borderTopLeftRadius: 0, borderTopRightRadius: 16, borderBottomRightRadius: 16, borderBottomLeftRadius: 16 },
  msg: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8, color: "#1A1A1A" },
  inputBox: { flexDirection: "row", alignItems: "center", gap: 12, paddingTop: 18, paddingBottom: 16, borderTopWidth: 1, borderTopColor: "#F3F4F6" },
  input: {
    flex: 1,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#F9FAFB",
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: "Inter-Regular",
  },
  send: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#155EEF", alignItems: "center", justifyContent: "center" },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  sheet: {
    ...sheetColumn, backgroundColor: "white", borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 16, paddingVertical: 28, gap: 20 },
  sheetTitle: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#161A1D", textAlign: "center" },
});
