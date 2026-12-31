import { BackButton } from "@/components/BackButton";
import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { sheetColumn } from "@/constants/layout";
import SleepBars from "@/features/tracker/components/SleepBars";
import TrendChart from "@/features/tracker/components/TrendChart";
import {
  INSIGHTS,
  METRICS,
  MONTH_LABELS,
  TREND_DATA,
  WEEK_LABELS,
  type Metric,
} from "@/features/tracker/mock";
import { useContentWidth } from "@/hooks/useContentWidth";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

type Conn = "none" | "searching" | "available" | "connecting" | "connected";

/** Figma "health tracker". MOCK: device connection and all readings are simulated. */
export default function HealthTracker() {
  const width = useContentWidth();
  const [conn, setConn] = useState<Conn>("none");
  const [sheet, setSheet] = useState(false);
  const [range, setRange] = useState<"week" | "month">("week");
  const [metric, setMetric] = useState<Metric>("steps");
  const connected = conn === "connected";

  // Simulated device discovery / pairing.
  useEffect(() => {
    if (conn === "searching") {
      const t = setTimeout(() => setConn("available"), 1500);
      return () => clearTimeout(t);
    }
    if (conn === "connecting") {
      const t = setTimeout(() => setConn("connected"), 1800);
      return () => clearTimeout(t);
    }
  }, [conn]);

  const m = METRICS.find((x) => x.id === metric)!;

  return (
    <Screen style={{ paddingHorizontal: 0 }}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: 17, gap: 8 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <BackButton style={{ marginBottom: 8 }} />
            <Text weight="bold" style={styles.title}>
              Health Tracker
            </Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <View style={{ flex: 1, gap: 8 }}>
              <Text weight="medium" style={styles.sub}>
                Stay on top of your health with real‑time insights from your
                connected devices.
              </Text>
            </View>
            {connected && (
              <View style={styles.pill}>
                <Ionicons name="bluetooth" size={12} color="#32D583" />
                <Text weight="medium" style={styles.pillText}>
                  Samsung health
                </Text>
              </View>
            )}
          </View>
          <Text weight="medium" style={styles.date}>
            Today - July 13th, 2026
          </Text>
        </View>

        <View style={{ paddingHorizontal: 17, gap: 8 }}>
          <View
            style={[
              styles.score,
              { backgroundColor: connected ? "#155EEF" : "#84ADFF" },
            ]}
          >
            <View style={{ gap: 6 }}>
              {connected && (
                <View style={styles.chip}>
                  <Text weight="medium" style={styles.chipText}>
                    Excellent
                  </Text>
                </View>
              )}
              <Text weight="bold" style={styles.scoreTitle}>
                Your Health Score
              </Text>
              {connected && (
                <Text weight="semibold" style={styles.delta}>
                  +6% from yesterday
                </Text>
              )}
            </View>
            <View style={styles.ring}>
              <Text weight="bold" style={styles.ringNum}>
                {connected ? 80 : 0}
              </Text>
              <Text weight="semibold" style={styles.ringOf}>
                /100
              </Text>
            </View>
          </View>
          {!connected && (
            <Pressable style={styles.connectBar} onPress={() => setSheet(true)}>
              <Ionicons name="bluetooth" size={16} color="#155EEF" />
              <Text weight="medium" style={styles.connectText}>
                Connect device to track your health real time
              </Text>
              <Ionicons name="chevron-forward" size={14} color="#4D5761" />
            </Pressable>
          )}
        </View>

        {connected && (
          <>
            <View style={styles.section}>
              <Text weight="semibold" style={styles.h2}>
                Daily Activity
              </Text>
              <View style={styles.grid}>
                <Stat
                  emoji="👣"
                  label="Steps"
                  value="8,742"
                  sub="Goal: 10,000"
                  badge="87%"
                />
                <Stat
                  emoji="🚶"
                  label="Distance"
                  value="6.1 km"
                  sub="↑ +0.4 km today"
                  subColor="#32D583"
                />
                <Stat
                  emoji="🔥"
                  label="Calories"
                  value="634 kcal"
                  sub="↑ Above average"
                  subColor="#32D583"
                />
                <Stat
                  emoji="❤️"
                  label="Heart Rate"
                  value="72 BPM"
                  sub="Normal"
                  subColor="#32D583"
                  pill
                />
              </View>
            </View>

            <View style={styles.section}>
              <Text weight="semibold" style={styles.h2}>
                Sleep Analysis
              </Text>
              <View style={styles.sleepCard}>
                <View style={{ flex: 1, gap: 6 }}>
                  <View style={styles.moon}>
                    <Ionicons name="moon" size={16} color="#155EEF" />
                  </View>
                  <Text weight="regular" style={styles.last}>
                    Last night
                  </Text>
                  <Text weight="bold" style={styles.sleepVal}>
                    7h 48m
                  </Text>
                  <Text weight="medium" style={styles.sleepLabel}>
                    Sleep Duration
                  </Text>
                </View>
                <View style={styles.quality}>
                  <Text weight="medium" style={styles.qLabel}>
                    Sleep Quality
                  </Text>
                  <Text weight="bold" style={styles.qNum}>
                    80
                  </Text>
                  <Text weight="semibold" style={styles.qOf}>
                    /100
                  </Text>
                </View>
              </View>
              <SleepBars />
            </View>

            <View style={styles.section}>
              <Text weight="semibold" style={styles.h2}>
                Health Insights
              </Text>
              {INSIGHTS.map((i) => (
                <View
                  key={i.text}
                  style={[styles.insight, { backgroundColor: i.bg }]}
                >
                  <Text style={{ fontSize: 20, lineHeight: 28 }}>
                    {i.emoji}
                  </Text>
                  <Text weight="medium" style={styles.insightText}>
                    {i.text}
                  </Text>
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text weight="semibold" style={styles.trendTitle}>
                  Weekly Trends
                </Text>
                <View style={styles.toggle}>
                  {(["week", "month"] as const).map((r) => (
                    <Pressable
                      key={r}
                      onPress={() => setRange(r)}
                      style={[
                        styles.toggleItem,
                        range === r && styles.toggleActive,
                      ]}
                    >
                      <Text
                        weight="semibold"
                        style={[
                          styles.toggleText,
                          range === r && { color: "#0F172A" },
                        ]}
                      >
                        {r === "week" ? "Week" : "Month"}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8 }}
              >
                {METRICS.map((x) => {
                  const active = x.id === metric;
                  return (
                    <Pressable
                      key={x.id}
                      onPress={() => setMetric(x.id)}
                      style={[
                        styles.metric,
                        active && {
                          backgroundColor: x.color,
                          borderColor: x.color,
                        },
                      ]}
                    >
                      <Text
                        weight="semibold"
                        style={[
                          styles.metricText,
                          active && { color: "white" },
                        ]}
                      >
                        {x.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
              <TrendChart
                key={`${range}-${metric}`}
                metric={metric}
                labels={range === "week" ? WEEK_LABELS : MONTH_LABELS}
                data={TREND_DATA[range][metric]}
                width={width - 34}
              />
            </View>
          </>
        )}
      </ScrollView>

      <Modal
        visible={sheet}
        transparent
        animationType="slide"
        onRequestClose={() => setSheet(false)}
      >
        <View style={styles.overlay}>
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => setSheet(false)}
          />
          <View style={styles.sheet}>
            <View style={styles.handle} />
            <Text weight="bold" style={styles.sheetTitle}>
              Connect Device
            </Text>
            <View style={styles.deviceRow}>
              <View>
                <Text weight="medium" style={styles.connLabel}>
                  Connected Device:
                </Text>
                <Text weight="medium" style={styles.connValue}>
                  {connected ? "Samsung health" : "No device"}
                </Text>
              </View>
              {connected ? (
                <Pressable
                  onPress={() => {
                    setConn("none");
                  }}
                >
                  <Text weight="medium" style={styles.disconnect}>
                    Disconnect
                  </Text>
                </Pressable>
              ) : (
                <Pressable
                  style={styles.add}
                  onPress={() => setConn("searching")}
                >
                  <Text weight="medium" style={styles.addText}>
                    Add
                  </Text>
                </Pressable>
              )}
            </View>
            {conn === "searching" && (
              <Text weight="medium" style={styles.hint}>
                Searching for available devices…
              </Text>
            )}
            {(conn === "available" || conn === "connecting" || connected) && (
              <>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text weight="medium" style={styles.hint}>
                    Available devices
                  </Text>
                  <Ionicons name="refresh" size={14} color="#9DA4AE" />
                </View>
                <Pressable
                  style={styles.device}
                  disabled={conn !== "available"}
                  onPress={() => setConn("connecting")}
                >
                  <Ionicons
                    name="phone-portrait-outline"
                    size={20}
                    color="#1F2A37"
                  />
                  <View style={{ flex: 1 }}>
                    <Text weight="medium" style={styles.connValue}>
                      Samsung health
                    </Text>
                    {conn === "connecting" && (
                      <Text weight="regular" style={styles.connecting}>
                        Connecting...
                      </Text>
                    )}
                  </View>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

function Stat({
  emoji,
  label,
  value,
  sub,
  subColor = "#4D5761",
  badge,
  pill,
}: {
  emoji: string;
  label: string;
  value: string;
  sub: string;
  subColor?: string;
  badge?: string;
  pill?: boolean;
}) {
  return (
    <View style={styles.stat}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 18, lineHeight: 25 }}>{emoji}</Text>
        {badge && (
          <Text weight="semibold" style={{ fontSize: 8.1, color: "#32D583" }}>
            {badge}
          </Text>
        )}
      </View>
      <Text weight="medium" style={styles.statLabel}>
        {label}
      </Text>
      <Text weight="bold" style={styles.statValue}>
        {value}
      </Text>
      {pill ? (
        <View style={styles.normal}>
          <Text weight="regular" style={{ fontSize: 9, color: subColor }}>
            {sub}
          </Text>
        </View>
      ) : (
        <Text
          weight="regular"
          style={{ fontSize: 9, lineHeight: 14.8, color: subColor }}
        >
          {sub}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 12, paddingBottom: 120, gap: 24 },
  title: { fontSize: 20, lineHeight: 24, color: "#1F2A37" },
  sub: { fontSize: 13, lineHeight: 17.9, color: "#64748B" },
  date: { fontSize: 13, lineHeight: 25, color: "#64748B" },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(209,250,223,0.48)",
    borderRadius: 20,
    paddingHorizontal: 8,
    height: 21,
  },
  pillText: { fontSize: 11, lineHeight: 13.3, color: "#32D583" },
  score: {
    borderRadius: 12,
    paddingVertical: 19,
    paddingHorizontal: 24,
    height: 138,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  chip: {
    alignSelf: "flex-start",
    backgroundColor: "#155EEF",
    borderRadius: 100,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  chipText: { fontSize: 8.9, lineHeight: 13.4, color: "rgba(255,255,255,0.9)" },
  scoreTitle: { fontSize: 18, lineHeight: 25, color: "rgba(255,255,255,0.95)" },
  delta: { fontSize: 12, lineHeight: 18, color: "rgba(255,255,255,0.8)" },
  ring: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 8,
    borderColor: "rgba(255,255,255,0.35)",
    alignItems: "center",
    justifyContent: "center",
  },
  ringNum: { fontSize: 24, lineHeight: 25, color: "rgba(255,255,255,0.9)" },
  ringOf: { fontSize: 12, lineHeight: 18, color: "rgba(255,255,255,0.9)" },
  connectBar: {
    height: 32,
    borderRadius: 23,
    backgroundColor: "#F3F4F6",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 9,
  },
  connectText: { flex: 1, fontSize: 12.9, lineHeight: 15.6, color: "#4D5761" },
  section: { paddingHorizontal: 17, gap: 12 },
  h2: { fontSize: 16, lineHeight: 24, color: "#1F2A37" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  stat: {
    width: "47.5%",
    flexGrow: 1,
    height: 118,
    borderRadius: 12,
    backgroundColor: "white",
    padding: 14.4,
    gap: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  statLabel: { fontSize: 10, lineHeight: 16.2, color: "#4D5761" },
  statValue: { fontSize: 18, lineHeight: 22, color: "#1F2A37" },
  normal: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(209,250,223,0.5)",
    borderRadius: 20,
    paddingHorizontal: 8,
    height: 15,
    justifyContent: "center",
  },
  sleepCard: {
    flexDirection: "row",
    backgroundColor: "#EFF4FF",
    borderRadius: 12,
    paddingVertical: 16,
    paddingLeft: 24,
    paddingRight: 14,
    gap: 12,
    alignItems: "center",
  },
  moon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  last: { fontSize: 11, lineHeight: 16.5, color: "#4D5761" },
  sleepVal: { fontSize: 22, lineHeight: 26.6, color: "#0F172A" },
  sleepLabel: { fontSize: 12, lineHeight: 19.5, color: "#4D5761" },
  quality: {
    width: 83,
    height: 84,
    borderRadius: 9.6,
    backgroundColor: "#84ADFF",
    alignItems: "center",
    justifyContent: "center",
  },
  qLabel: { fontSize: 8, lineHeight: 15.6, color: "white" },
  qNum: { fontSize: 12.3, lineHeight: 12.8, color: "white" },
  qOf: { fontSize: 6.1, lineHeight: 9.2, color: "#EFF4FF" },
  insight: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    borderRadius: 12,
    padding: 16,
    minHeight: 68,
  },
  insightText: { flex: 1, fontSize: 12, lineHeight: 17.9, color: "#1F2A37" },
  trendTitle: { fontSize: 16, lineHeight: 22.5, color: "#0F172A" },
  toggle: {
    flexDirection: "row",
    backgroundColor: "#F1F5F9",
    borderRadius: 24,
    padding: 2,
  },
  toggleItem: {
    width: 50,
    height: 25,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  toggleActive: {
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  toggleText: { fontSize: 11, lineHeight: 16.5, color: "#64748B" },
  metric: {
    height: 31,
    paddingHorizontal: 9,
    borderRadius: 100,
    borderWidth: 0.8,
    borderColor: "#E2E8F0",
    justifyContent: "center",
  },
  metricText: { fontSize: 11, lineHeight: 16.5, color: "#64748B" },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.22)",
    justifyContent: "flex-end",
  },
  sheet: {
    ...sheetColumn,
    backgroundColor: "white",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 40,
    gap: 16,
    minHeight: 330,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -3 },
  },
  handle: {
    alignSelf: "center",
    width: 67,
    height: 7,
    borderRadius: 25,
    backgroundColor: "#EEEEEE",
  },
  sheetTitle: { fontSize: 20, lineHeight: 24, color: "#1F2A37" },
  deviceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  connLabel: { fontSize: 12, lineHeight: 24, color: "#6C737F" },
  connValue: { fontSize: 14, lineHeight: 16.9, color: "#1F2A37" },
  add: {
    backgroundColor: "#155EEF",
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 27,
    justifyContent: "center",
  },
  addText: { color: "white", fontSize: 12.3, lineHeight: 14.9 },
  disconnect: { fontSize: 10.2, lineHeight: 12.4, color: "#F04438" },
  hint: { fontSize: 13, lineHeight: 15.7, color: "#9DA4AE" },
  device: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
  },
  connecting: { fontSize: 10, lineHeight: 12.1, color: "#6C737F" },
});
