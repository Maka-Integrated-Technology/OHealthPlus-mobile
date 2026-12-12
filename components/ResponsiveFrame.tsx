import { FRAME_BACKGROUND, MAX_CONTENT_WIDTH } from "@/constants/layout";
import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

/**
 * Centres the whole app in a column no wider than `MAX_CONTENT_WIDTH`.
 * On phones the column is as wide as the screen, so this is a no-op there.
 */
export function ResponsiveFrame({ children }: { children: ReactNode }) {
  return (
    <View style={styles.backdrop}>
      <View style={styles.column}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: "center",
    backgroundColor: FRAME_BACKGROUND,
  },
  column: {
    flex: 1,
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    backgroundColor: "white",
    overflow: "hidden",
  },
});
