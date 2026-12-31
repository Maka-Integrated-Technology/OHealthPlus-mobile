import AppointmentsFilled from "@/assets/icons/figma/tab-appointments-active.svg";
import AppointmentsOutline from "@/assets/icons/figma/tab-appointments.svg";
import AssistantFilled from "@/assets/icons/figma/tab-assistant-active.svg";
import AssistantOutline from "@/assets/icons/figma/tab-assistant.svg";
import HomeFilled from "@/assets/icons/figma/tab-home-active.svg";
import HomeOutline from "@/assets/icons/figma/tab-home.svg";
import MedsFilled from "@/assets/icons/figma/tab-meds-active.svg";
import MedsOutline from "@/assets/icons/figma/tab-meds.svg";
import ProfileFilled from "@/assets/icons/figma/tab-profile-active.svg";
import ProfileOutline from "@/assets/icons/figma/tab-profile.svg";
import Colors from "@/constants/Colors";
import { useAppColors } from "@/hooks/useAppColors";
import type { BottomTabBarProps } from "expo-router/tabs";
import React, { useEffect } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "./Text";

// Figma nav icons: outline (#2C3131) when inactive, filled white when active.
const iconMap = {
  index: { outline: HomeOutline, filled: HomeFilled },
  appointments: { outline: AppointmentsOutline, filled: AppointmentsFilled },
  messages: { outline: AssistantOutline, filled: AssistantFilled },
  labs: { outline: MedsOutline, filled: MedsFilled },
  profile: { outline: ProfileOutline, filled: ProfileFilled },
};

type IconName = keyof typeof iconMap;

function AnimatedTabItem({
  isFocused,
  children,
}: {
  isFocused: boolean;
  children: React.ReactNode;
}) {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  useEffect(() => {
    if (isFocused) {
      // WhatsApp-like: quick pop up then settle
      scale.value = withSpring(1.05, { damping: 10, stiffness: 300 }, () => {
        scale.value = withSpring(1, { damping: 12, stiffness: 200 });
      });

      translateY.value = withSpring(-3, { damping: 10, stiffness: 300 }, () => {
        translateY.value = withSpring(0, { damping: 12, stiffness: 200 });
      });
    }
  }, [isFocused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { translateY: translateY.value }],
  }));

  return <Animated.View style={animatedStyle}>{children}</Animated.View>;
}

export function CustomTabBar({
  state,
  emitter,
  navigateToTab,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const colors = useAppColors();

  return (
    <View
      style={[
        styles.tabBarContainer,
        {
          paddingBottom: Math.max(insets.bottom, 12),
          backgroundColor: colors.bg.surface,
          borderTopColor: colors.border.subtle,
        },
      ]}
    >
      <View style={[styles.tabBar, { borderColor: colors.border.subtle, backgroundColor: colors.bg.inset }]}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const icons = iconMap[route.name as IconName];
          const Icon = isFocused ? icons.filled : icons.outline;

          const onPress = () => {
            const event = emitter.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const getLabel = () => {
            switch (route.name) {
              case "index":
                return "Home";
              case "appointments":
                return "Appointments";
              case "messages":
                return "AI Assistant";
              case "labs":
                return "Tests & Meds";
              case "profile":
                return "Profile";
              default:
                return "";
            }
          };

          return (
            <Pressable
              key={route.key}
              style={({ pressed }) => [
                styles.tabItem,
                isFocused && styles.tabItemActive,
                (pressed || isFocused) && { transform: [{ scale: 0.97 }] },
              ]}
              onPress={onPress}
            >
              <AnimatedTabItem isFocused={isFocused}>
                <Icon
                  width={24}
                  height={24}
                  color={isFocused ? "#fff" : "#2C3131"}
                />
              </AnimatedTabItem>

              {isFocused && (
                <Text weight="medium" style={[styles.tabLabel, styles.tabLabelActive]}>
                  {getLabel()}
                </Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Figma "Buttom nav bar": full-width white strip with a #F5F8FF pill.
  tabBarContainer: {
    width: "100%",
    paddingHorizontal: 12,
    paddingTop: 8,
    position: "absolute",
    bottom: 0,
    borderTopWidth: 1,
  },
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    height: 72,
    borderRadius: 100,
    paddingHorizontal: 16,
    width: "100%",
  },
  tabItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  tabLabel: {
    fontSize: 12,
    lineHeight: 14.4,
    textAlign: "center",
  },
  tabLabelActive: {
    color: "#fff",
  },
  tabItemActive: {
    backgroundColor: Colors.primary,
    borderRadius: 100,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
});

