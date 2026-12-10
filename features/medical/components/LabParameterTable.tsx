import { Text } from "@/components/Text";
import { StyleSheet, View } from "react-native";
import type { LabParameter } from "../types";

interface LabParameterTableProps {
  parameters: LabParameter[];
}

export function LabParameterTable({ parameters }: LabParameterTableProps) {
  return (
    <View>
      <View style={styles.headerRow}>
        <Text weight="medium" style={[styles.headerCell, styles.hParam]}>
          TEST PARAMETER
        </Text>
        <Text weight="medium" style={[styles.headerCell, styles.hResult]}>
          RESULT
        </Text>
        <Text weight="medium" style={[styles.headerCell, styles.hRange]}>
          REFERENCE RANGE
        </Text>
      </View>

      {parameters.map((param, idx) => (
        <View
          key={`${param.parameter}-${idx}`}
          style={[styles.row, idx === parameters.length - 1 && styles.lastRow]}
        >
          <Text weight="regular" style={[styles.cell, styles.colParam]}>
            {param.parameter}
          </Text>
          <View style={[styles.colResult, styles.resultCell]}>
            <Text weight="regular" style={styles.resultValue}>
              {param.result}
            </Text>
            {param.status !== "normal" && (
              <Text
                weight="medium"
                style={[
                  styles.statusPill,
                  param.status === "high" ? styles.high : styles.low,
                ]}
              >
                {param.status.toUpperCase()}
              </Text>
            )}
          </View>
          <Text weight="regular" style={[styles.resultValue, styles.colRange]}>
            {param.reference_range}
          </Text>
        </View>
      ))}
    </View>
  );
}

// Figma "Frame 2147225842": header bar (14/500 #111927 @80%, bottom hairline), rows are
// #F9FAFB r16 pills 48 high with name, "value unit" + HIGH/LOW chip, and reference range.
const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 49,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(35,35,33,0.2)",
  },
  headerCell: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "rgba(17,25,39,0.8)",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
    padding: 8,
    marginBottom: 8,
    borderRadius: 16,
    backgroundColor: "#F9FAFB",
  },
  lastRow: {
    marginBottom: 0,
  },
  cell: {
    fontSize: 14,
    lineHeight: 17.6,
    color: "#21100B",
  },
  // Header columns (Figma widths 117 / 50 / 94, space-between; range wraps onto two lines).
  hParam: { width: 128, textAlign: "left" },
  hResult: { width: 60, textAlign: "center" },
  hRange: { width: 94, textAlign: "right" },
  colParam: {
    flex: 1,
  },
  colResult: {
    width: 118,
  },
  colRange: {
    width: 44,
    textAlign: "right",
  },
  resultCell: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  resultValue: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#21100B",
  },
  statusPill: {
    fontSize: 12,
    lineHeight: 14.4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 24,
    overflow: "hidden",
  },
  high: {
    color: "#D92D20",
    backgroundColor: "#FEE4E2",
  },
  low: {
    color: "#DC6803",
    backgroundColor: "#FEF0C7",
  },
});
