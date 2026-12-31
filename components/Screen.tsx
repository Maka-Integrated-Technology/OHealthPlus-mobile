import { useAppColors } from "@/hooks/useAppColors";
import Animated, { FadeIn } from "react-native-reanimated";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Screen({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: any;
}) {
  const colors = useAppColors();
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg.screen }, style]}>
      {/* Subtle mount animation for every screen's content. */}
      <Animated.View style={styles.content} entering={FadeIn.duration(200)}>
        {children}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  content: {
    flex: 1,
  },
});
