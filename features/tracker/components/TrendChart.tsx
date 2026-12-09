import { Text } from "@/components/Text";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Svg, { Circle, Line, Path } from "react-native-svg";
import { METRICS, type Metric } from "../mock";

const H = 150;
const PAD_L = 36;

export default function TrendChart({
  metric,
  labels,
  data,
  width,
}: {
  metric: Metric;
  labels: string[];
  data: number[];
  width: number;
}) {
  const m = METRICS.find((x) => x.id === metric)!;
  const [active, setActive] = useState(2);
  const plotW = width - PAD_L - 8;
  const step = plotW / (data.length - 1);
  const pts = data.map((v, i) => ({ x: PAD_L + i * step, y: H - (v / m.max) * H + 4 }));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const sel = pts[active];
  const tip =
    metric === "steps" ? `value: ${data[active]}` : `${data[active]}${m.unit.trim() === "hrs" ? " hrs" : m.unit}`;

  return (
    <View style={{ width, height: H + 36 }}>
      <Svg width={width} height={H + 12}>
        {m.ticks.map((t) => {
          const y = H - (t / m.max) * H + 4;
          return <Line key={t} x1={PAD_L} x2={width - 8} y1={y} y2={y} stroke="#F1F5F9" strokeWidth={1} />;
        })}
        <Path d={path} stroke={m.color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {pts.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={i === active ? 5 : 3} fill={i === active ? "white" : m.color} stroke={m.color} strokeWidth={2} />
        ))}
      </Svg>
      {m.ticks.map((t) => (
        <Text
          key={t}
          weight="regular"
          style={[styles.yLabel, { top: H - (t / m.max) * H - 2 }]}
        >
          {t}
        </Text>
      ))}
      <View style={[styles.xRow, { marginLeft: PAD_L - 14, width: plotW + 28 }]}>
        {labels.map((l, i) => (
          <Pressable key={i} onPress={() => setActive(i)} style={{ width: 28, alignItems: "center" }}>
            <Text weight="regular" style={styles.xLabel}>
              {l}
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={[styles.tooltip, { left: Math.min(Math.max(sel.x - 41, 0), width - 83), top: Math.max(sel.y - 64, 0) }]}>
        <Text weight="semibold" style={styles.tipDay}>
          {labels[active]}
        </Text>
        <Text weight="semibold" style={[styles.tipVal, { color: "#32D583" }]}>
          {tip}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  yLabel: { position: "absolute", left: 0, width: PAD_L - 6, textAlign: "right", fontSize: 9.9, lineHeight: 12, color: "#94A3B8" },
  xRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
  xLabel: { fontSize: 9.9, lineHeight: 12, color: "#94A3B8" },
  tooltip: {
    position: "absolute",
    width: 83,
    height: 52,
    borderRadius: 10,
    backgroundColor: "white",
    padding: 8,
    justifyContent: "center",
    shadowColor: "#777777",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  tipDay: { fontSize: 11, lineHeight: 16.5, color: "#155EEF" },
  tipVal: { fontSize: 11, lineHeight: 16.5 },
});
