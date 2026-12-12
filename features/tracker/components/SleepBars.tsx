import { Text } from "@/components/Text";
import { StyleSheet, View } from "react-native";
import { SLEEP_BARS, SLEEP_DAYS } from "../mock";

export default function SleepBars() {
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text weight="semibold" style={styles.title}>
          Sleep Duration
        </Text>
        <Text weight="medium" style={styles.sub}>
          Last 7 days • Jan 1 - 7
        </Text>
      </View>
      <View style={styles.chart}>
        <View style={styles.yAxis}>
          {[100, 80, 60, 40, 20].map((t) => (
            <Text key={t} weight="regular" style={styles.axis}>
              {t}
            </Text>
          ))}
        </View>
        <View style={styles.bars}>
          {SLEEP_BARS.map((h, i) => (
            <View key={i} style={{ alignItems: "center", gap: 6 }}>
              <View style={{ height: 110, justifyContent: "flex-end" }}>
                <View style={[styles.bar, { height: h }]} />
              </View>
              <Text weight="regular" style={styles.axis}>
                {SLEEP_DAYS[i]}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  header: { gap: 2 },
  title: { fontSize: 13, lineHeight: 19.5, color: "#1F2A37" },
  sub: { fontSize: 10, lineHeight: 19.5, color: "#6C737F" },
  chart: { flexDirection: "row", gap: 8 },
  yAxis: { height: 110, justifyContent: "space-between" },
  axis: { fontSize: 9.9, lineHeight: 14.9, color: "#6C737F" },
  bars: { flex: 1, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" },
  bar: { width: 28, backgroundColor: "#84ADFF", borderRadius: 4.4 },
});
