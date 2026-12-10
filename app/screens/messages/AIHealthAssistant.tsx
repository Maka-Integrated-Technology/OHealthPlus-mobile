import DetailHeader from "@/components/DetailHeader";
import Button from "@/components/Button";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import { useChatHistory, useSendChatMessage } from "@/features/messages/hooks/useChat";
import type { ChatMessage } from "@/features/messages/types";
import { FREE_AI_MESSAGES, HAS_ACTIVE_SUBSCRIPTION } from "@/features/subscription/access";
import { getApiErrorMessage } from "@/utils/apiError";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  images?: string[];
};

type ViewState = "intro" | "chat";

/**
 * Figma shows a guided triage (concern -> duration -> severity -> outcome).
 * The backend only offers free-form chat, so the triage is scripted on the
 * client (MOCK: no triage API) and everything else still goes to the backend.
 */
type TriageStep = "concern" | "duration" | "severity" | "result";
type Triage = {
  step: TriageStep;
  concern?: string;
  duration?: string;
  severity?: "Mild" | "Moderate" | "Severe";
};

const DURATIONS = ["Today", "A few days", "More than a week"];
const SEVERITIES = ["Mild", "Moderate", "Severe"] as const;

const PROMPT_CARDS = [
  { id: "1", emoji: "🤦", label: "I'm not feeling well", action: "triage" as const },
  { id: "2", emoji: "📓", label: "I have a health concern" },
  { id: "3", emoji: "👨‍⚕️", label: "I want to talk to a doctor", action: "doctor" as const },
  { id: "4", emoji: "❓", label: "I don't know what's wrong" },
];

/** Convert a backend ChatMessage to the local Message shape. */
function toMessage(msg: ChatMessage): Message {
  return {
    id: msg.id,
    role: msg.sender === "user" ? "user" : "assistant",
    text: msg.content,
  };
}

function AiAvatar({ size = 25 }: { size?: number }) {
  return (
    <LinearGradient
      colors={["#063595", "#254991"]}
      style={{ width: size, height: size, borderRadius: size / 2, alignItems: "center", justifyContent: "center" }}
    >
      <Ionicons name="heart" size={size * 0.52} color="#D1E0FF" />
    </LinearGradient>
  );
}

export default function AIHealthAssistantScreen() {
  const router = useAppRouter();
  const [viewState, setViewState] = useState<ViewState>("intro");
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [chatId, setChatId] = useState<string | undefined>(undefined);
  const [hydrated, setHydrated] = useState(false);
  const [triage, setTriage] = useState<Triage | null>(null);
  const sentCount = useRef(0);
  const [attachments, setAttachments] = useState<string[]>([]);
  const scrollRef = useRef<ScrollViewInstance>(null);

  const { data: history, isLoading: historyLoading } = useChatHistory();
  const { mutateAsync: sendMessage, isPending: isSending } = useSendChatMessage();

  // Hydrate messages from chat history once loaded.
  useEffect(() => {
    if (hydrated || !history) return;
    const apiMessages = (history.messages ?? [])
      .slice()
      .sort(
        (a, b) =>
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      )
      .map(toMessage);

    if (apiMessages.length > 0) {
      setMessages(apiMessages);
      setViewState("chat");
    }
    // Pick the most recent chat id to continue the conversation.
    const recentChat = (history.chats ?? [])
      .slice()
      .sort(
        (a, b) =>
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
      )[0];
    if (recentChat) setChatId(recentChat.id);
    setHydrated(true);
  }, [history, hydrated]);

  const scrollToBottom = () =>
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);

  const pushAi = (text: string) =>
    setMessages((prev) => [...prev, { id: `a${Date.now()}${prev.length}`, role: "assistant", text }]);

  const startTriage = () => {
    setViewState("chat");
    setMessages((prev) => [
      ...prev,
      { id: `u${Date.now()}`, role: "user", text: "I'm not feeling well" },
      { id: `a${Date.now()}`, role: "assistant", text: "Hi, I'm here to help.\nTell me what's been going on." },
    ]);
    setTriage({ step: "concern" });
    scrollToBottom();
  };

  const chooseDuration = (d: string) => {
    setMessages((prev) => [...prev, { id: `u${Date.now()}`, role: "user", text: d }]);
    pushAi("How would you describe how you're feeling?");
    setTriage((t) => ({ ...(t as Triage), step: "severity", duration: d }));
    scrollToBottom();
  };

  const chooseSeverity = (sev: (typeof SEVERITIES)[number]) => {
    setMessages((prev) => [...prev, { id: `u${Date.now()}`, role: "user", text: sev }]);
    if (sev === "Severe") {
      pushAi("I may not be the best help for this.");
      pushAi("If this feels urgent or severe, please seek immediate medical care or contact local emergency services.");
    } else if (sev === "Moderate") {
      pushAi("Based on what you've shared, here's what I understand so far:");
    } else {
      pushAi("Based on what you've shared, here's what I understand so far:");
      pushAi("You may benefit from speaking with a General Doctor.");
      pushAi("They can help assess your symptoms and guide next steps.");
    }
    setTriage((t) => ({ ...(t as Triage), step: "result", severity: sev }));
    scrollToBottom();
  };

  const pickImages = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: true,
      quality: 0.7,
    });
    if (!res.canceled) setAttachments((a) => [...a, ...res.assets.map((x) => x.uri)]);
  };

  const handleSend = async (text: string) => {
    const trimmed = text.trim();
    if ((!trimmed && attachments.length === 0) || isSending) return;

    // Free-limit gate -> AI paywall (MOCK limit, see features/subscription/access).
    if (!HAS_ACTIVE_SUBSCRIPTION && sentCount.current >= FREE_AI_MESSAGES) {
      router.toAIPaywall();
      return;
    }
    sentCount.current += 1;

    const userMsg: Message = {
      id: `u${Date.now()}`,
      role: "user",
      text: trimmed,
      images: attachments.length ? attachments : undefined,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setAttachments([]);
    setViewState("chat");
    scrollToBottom();

    // Scripted triage: first typed answer is the concern.
    if (triage?.step === "concern") {
      pushAi("Thanks for sharing. \nI'll ask a few questions to better understand your concern.");
      pushAi("How long have you been experiencing this?");
      setTriage({ step: "duration", concern: trimmed });
      scrollToBottom();
      return;
    }

    try {
      const res = await sendMessage({ chatId, content: trimmed });
      if (res.chatId) setChatId(res.chatId);
      const aiMsg: Message = {
        id: `a${Date.now()}`,
        role: "assistant",
        text: res.ai,
      };
      setMessages((prev) => [...prev, aiMsg]);
      scrollToBottom();
    } catch (err) {
      Alert.alert("Error", getApiErrorMessage(err));
    }
  };

  const canSend = useMemo(
    () => (inputText.trim().length > 0 || attachments.length > 0) && !isSending,
    [inputText, attachments, isSending],
  );

  const showDurationChips = triage?.step === "duration";
  const showSeverityChips = triage?.step === "severity";
  const showResult = triage?.step === "result";

  return (
    <Screen>
      <DetailHeader title={viewState === "intro" ? "AI Health Assistant" : "Health Assistant"} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        {viewState === "intro" ? (
          <View style={styles.introWrap}>
            <View style={styles.introTop}>
              <View style={styles.heroRing}>
                <LinearGradient colors={["#063595", "#254991"]} style={styles.heroCore}>
                  <Ionicons name="pulse" size={64} color="#D1E0FF" />
                </LinearGradient>
              </View>
              <Text weight="semibold" style={styles.introHeading}>
                How can I help you today?
              </Text>
              <Text weight="regular" style={styles.introDescription}>
                I can help you understand your symptoms and guide you to the right care.
              </Text>
            </View>

            <View style={styles.promptGrid}>
              {PROMPT_CARDS.map((card) => (
                <TouchableOpacity
                  key={card.id}
                  style={styles.promptCard}
                  onPress={() => {
                    if (card.action === "doctor") {
                      router.toBookAppointments();
                      return;
                    }
                    if (card.action === "triage") {
                      startTriage();
                      return;
                    }
                    handleSend(card.label);
                  }}
                  disabled={isSending}
                  activeOpacity={0.75}
                >
                  <Text style={styles.promptEmoji}>{card.emoji}</Text>
                  <Text weight="regular" style={styles.promptLabel}>
                    {card.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <ScrollView
            ref={scrollRef}
            contentContainerStyle={styles.chatContent}
            keyboardShouldPersistTaps="handled"
          >
            {messages.map((msg) => (
              <View
                key={msg.id}
                style={[
                  styles.messageRow,
                  msg.role === "user" ? styles.messageRowUser : styles.messageRowAssistant,
                ]}
              >
                {msg.role === "assistant" && <AiAvatar />}
                <View style={styles.bubbleWrapper}>
                  {msg.images && (
                    <View style={styles.thumbRow}>
                      {msg.images.map((uri) => (
                        <Image key={uri} source={{ uri }} style={styles.thumb} />
                      ))}
                    </View>
                  )}
                  {msg.text ? (
                    <View
                      style={[
                        styles.bubble,
                        msg.role === "user" ? styles.bubbleUser : styles.bubbleAssistant,
                      ]}
                    >
                      <Text
                        weight="regular"
                        style={[
                          styles.bubbleText,
                          msg.role === "user" ? styles.bubbleTextUser : styles.bubbleTextAssistant,
                        ]}
                      >
                        {msg.text}
                      </Text>
                      {msg.role === "assistant" && (
                        <Pressable style={styles.speakerRow}>
                          <Ionicons name="volume-medium-outline" size={16} color={Colors.neutral400} />
                        </Pressable>
                      )}
                    </View>
                  ) : null}
                </View>
              </View>
            ))}
            {isSending && (
              <View style={[styles.messageRow, styles.messageRowAssistant]}>
                <AiAvatar />
                <View style={[styles.bubble, styles.bubbleAssistant]}>
                  <ActivityIndicator size="small" color={Colors.primary} />
                </View>
              </View>
            )}

            {showResult && triage?.severity === "Moderate" && (
              <>
                <View style={styles.summaryCard}>
                  <SummaryRow icon="medkit-outline" label="Concern" value={triage.concern ?? ""} />
                  <View style={{ flexDirection: "row", gap: 16 }}>
                    <View style={{ flex: 1 }}>
                      <SummaryRow icon="calendar-outline" label="Duration" value={triage.duration ?? ""} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <SummaryRow icon="thermometer-outline" label="Severity" value="Moderate" />
                    </View>
                  </View>
                </View>
                <Button size="lg" arrowRight onPress={() => router.toBookAppointments()}>
                  Yes, continue
                </Button>
                <Button
                  size="lg"
                  type="secondary"
                  arrowRight
                  onPress={() => {
                    setTriage({ step: "concern" });
                    pushAi("Tell me what's been going on.");
                  }}
                >
                  Edit details
                </Button>
              </>
            )}
            {showResult && triage?.severity !== "Moderate" && (
              <Button size="lg" arrowRight onPress={() => router.toBookAppointments()}>
                Book consultation
              </Button>
            )}
          </ScrollView>
        )}

        {(showDurationChips || showSeverityChips) && (
          <View style={styles.chipRow}>
            {(showDurationChips ? DURATIONS : SEVERITIES).map((c) => (
              <TouchableOpacity
                key={c}
                style={styles.chip}
                activeOpacity={0.75}
                onPress={() => (showDurationChips ? chooseDuration(c) : chooseSeverity(c as (typeof SEVERITIES)[number]))}
              >
                <Text weight="regular" style={styles.chipText}>
                  {c}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {attachments.length > 0 && (
          <View style={styles.attachRow}>
            {attachments.map((uri) => (
              <View key={uri}>
                <Image source={{ uri }} style={styles.thumb} />
                <Pressable
                  style={styles.remove}
                  onPress={() => setAttachments((a) => a.filter((x) => x !== uri))}
                  hitSlop={6}
                >
                  <Ionicons name="remove" size={10} color="white" />
                </Pressable>
              </View>
            ))}
          </View>
        )}

        {/* Composer */}
        <View style={styles.composer}>
          <View style={styles.inputWrapper}>
            <TouchableOpacity onPress={pickImages}>
              <Ionicons name="add" size={24} color={Colors.neutral400} />
            </TouchableOpacity>
            <TextInput
              style={styles.input}
              placeholder="Type your concern…"
              placeholderTextColor="#6C737F"
              value={inputText}
              onChangeText={setInputText}
              multiline
              editable={!isSending}
              onFocus={() => {
                if (viewState === "intro") return;
                scrollToBottom();
              }}
            />
            <TouchableOpacity>
              <Ionicons name="mic-outline" size={22} color={Colors.neutral400} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={[styles.sendButton, !canSend && styles.sendButtonDisabled]}
            disabled={!canSend}
            onPress={() => handleSend(inputText)}
          >
            <Ionicons name="paper-plane" size={22} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function SummaryRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text weight="regular" style={styles.summaryLabel}>
        {label}
      </Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        <Ionicons name={icon} size={22} color="#4D5761" />
        <Text weight="regular" style={styles.summaryValue} numberOfLines={2}>
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },

  // Intro
  introWrap: { flex: 1, justifyContent: "space-between", paddingBottom: 12 },
  introTop: { alignItems: "center", gap: 12, paddingTop: 24 },
  heroRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#D1E0FF",
    borderWidth: 1,
    borderColor: "#B2CCFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  heroCore: { width: 150, height: 150, borderRadius: 75, alignItems: "center", justifyContent: "center" },
  introHeading: { fontSize: 20, lineHeight: 20, letterSpacing: -0.8, color: "#171717", textAlign: "center" },
  introDescription: {
    fontSize: 16,
    lineHeight: 19.2,
    letterSpacing: -0.8,
    color: "#404040",
    textAlign: "center",
    paddingHorizontal: 24,
  },
  promptGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, width: "100%" },
  promptCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#F5F8FF",
    borderWidth: 1,
    borderColor: "#EFF4FF",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    height: 62,
    width: "48%",
    flexGrow: 1,
  },
  promptEmoji: { fontSize: 24 },
  promptLabel: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#1A1A1A", flex: 1 },

  // Chat
  chatContent: { paddingTop: 16, paddingBottom: 12, gap: 12 },
  messageRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  messageRowUser: { justifyContent: "flex-end" },
  messageRowAssistant: { justifyContent: "flex-start" },
  bubbleWrapper: { maxWidth: "78%", gap: 8, alignItems: "flex-end" },
  bubble: { paddingHorizontal: 16, paddingVertical: 12 },
  bubbleUser: {
    backgroundColor: Colors.primary,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 0,
  },
  bubbleAssistant: {
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#F3F4F6",
    borderTopLeftRadius: 0,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderBottomLeftRadius: 16,
    gap: 6,
  },
  bubbleText: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8 },
  bubbleTextUser: { color: "#FFFFFF" },
  bubbleTextAssistant: { color: "#1A1A1A" },
  speakerRow: { flexDirection: "row", alignItems: "center" },
  thumbRow: { flexDirection: "row", gap: 8, justifyContent: "flex-end" },
  thumb: { width: 60, height: 60, borderRadius: 8, borderWidth: 1, borderColor: "#E5E7EB" },
  attachRow: { flexDirection: "row", gap: 12, paddingVertical: 8 },
  remove: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  chipRow: { flexDirection: "row", gap: 8, paddingBottom: 12 },
  chip: {
    height: 41,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#F3F4F6",
    justifyContent: "center",
  },
  chipText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#1A1A1A" },
  summaryCard: { backgroundColor: "#FCFCFC", borderRadius: 16, padding: 16, gap: 16 },
  summaryLabel: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8, color: "#4D5761" },
  summaryValue: { fontSize: 16, lineHeight: 19.2, letterSpacing: -0.8, color: "#1A1A1A", flex: 1 },

  // Composer
  composer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 18,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    backgroundColor: "white",
  },
  inputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    borderWidth: 0.5,
    borderColor: "#D2D6DB",
    borderRadius: 16,
    minHeight: 56,
    paddingHorizontal: 16,
    gap: 8,
  },
  input: {
    flex: 1,
    fontFamily: "Inter-Regular",
    fontSize: 16,
    letterSpacing: -0.8,
    color: Colors.black100,
    maxHeight: 80,
    paddingVertical: 0,
  },
  sendButton: {
    width: 56,
    height: 56,
    borderRadius: 80,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonDisabled: { opacity: 0.5 },
});
