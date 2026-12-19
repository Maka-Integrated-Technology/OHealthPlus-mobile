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
import type { BottomTabBarProps } from "expo-router/tabs";
import React, { useEffect } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Text from "./Text";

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

  return (
    <View
      style={[
        styles.tabBarContainer,
        { paddingBottom: Math.max(insets.bottom, 12) },
      ]}
    >
      <View style={styles.tabBar}>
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
                <Text.Text style={[styles.tabLabel, styles.tabLabelActive]}>
                  {getLabel()}
                </Text.Text>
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
    backgroundColor: "white",
    borderTopWidth: 1,
    borderTopColor: Colors.homeneutral,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: Colors.lightBlue2,
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.lightBlue,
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
    fontFamily: "Inter-Medium",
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

// import { AppointmentsIcon, HomeIcon, MessagesIcon, ProfileIcon, SparkIcon } from '@/components/TabIcons';
// import Colors from '@/constants/Colors';
// import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
// import { LinearGradient } from 'expo-linear-gradient';
// import { Pressable, StyleSheet, View } from "react-native";
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { Text } from './Text';

// const iconMap = {
//     index: HomeIcon,
//     appointments: AppointmentsIcon,
//     messages: MessagesIcon,
//     profile: ProfileIcon,
//     tests: SparkIcon
// };

// type IconName = keyof typeof iconMap;

// const TAB_BAR_RADIUS = 24;
// const TAB_BAR_PADDING = 5;

// export function CustomTabBar({
//     state,
//     navigation,
// }: BottomTabBarProps) {

//     const insets = useSafeAreaInsets();

//     return (
//         <View style={[styles.tabBarContainer, { bottom: Math.max(insets.bottom, 8) }]}>

//             <LinearGradient
//                 colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.85)']}
//                 locations={[0, 0.4]}
//                 style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 180, borderColor: 'red' }}
//                 pointerEvents="none"
//             />

//             {/* <View style={{ backgroundColor: 'red', borderColor: 'red', borderWidth: 4 }}> */}
//             <View style={styles.tabBar}>
//                     {state.routes.map((route, index) => {
//                         const isFocused = state.index === index;
//                         const Icon = iconMap[route.name as IconName];

//                         const onPress = () => {
//                             const event = navigation.emit({
//                                 type: "tabPress",
//                                 target: route.key,
//                                 canPreventDefault: true,
//                             });

//                             if (!isFocused && !event.defaultPrevented) {
//                                 navigation.navigate(route.name);
//                             }
//                         };

//                         // Get icon based on route name

//                         // Get label
//                         const getLabel = () => {
//                             switch (route.name) {
//                                 case "index":
//                                     return "Home";
//                                 case "appointments":
//                                     return "Appointments";
//                                 case "messages":
//                                     return "AI Assistant";
//                                 case "profile":
//                                     return "Profile";
//                                 case "tests":
//                                     return "Tests"
//                                 default:
//                                     return "";
//                             }
//                         };

//                         return (
//                             <Pressable
//                                 key={route.key}
//                                 // style={({ pressed }) => [styles.tabItem, isFocused && [styles.tabItemActive], pressed && { transform: [{ scale: 0.97 }], opacity: 0.8 }]}
//                                 style={({ pressed }) => [
//                                     styles.tabItem,
//                                     isFocused && styles.tabItemActive,
//                                     (pressed || isFocused) && { transform: [{ scale: 0.97 }] }
//                                 ]}
//                                 onPress={onPress}

//                             >

//                                 <Icon
//                                     size={32}
//                                     color={isFocused ? "#ffff" : Colors.primary}
//                                 />

//                                 <Text
//                                     style={[
//                                         styles.tabLabel,
//                                         isFocused && styles.tabLabelActive,
//                                     ]}
//                                 >
//                                     {getLabel()}
//                                 </Text>
//                             </Pressable>
//                         );
//                     })}
//                 </View>
//             {/* </View> */}

//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     tabBarContainer: {
//         width: '100%',
//         paddingHorizontal: 8,
//         position: 'absolute',

//     },

//     tabBar: {
//         flexDirection: "row",
//         backgroundColor: "#fff",
//         justifyContent: "space-between",
//         // justifyContent: "space-evenly",
//         alignItems: "center",
//         borderTopWidth: 2,
//         borderLeftWidth: 2,
//         borderRightWidth: 2,
//         borderBottomWidth: 2,
//         borderColor: Colors.homeneutral,
//         height: 90,
//         borderRadius: TAB_BAR_RADIUS,
//         paddingVertical: TAB_BAR_PADDING,
//         paddingHorizontal: TAB_BAR_PADDING,
//         width: "100%",

//         shadowColor: "#fff",
//         shadowOffset: { width: 0, height: 1 },
//         shadowOpacity: 0.08,
//         shadowRadius: 2,
//         elevation: 8, // Android
//     },
//     tabItem: {
//         alignItems: "center",
//         justifyContent: "center",
//         height: '100%',
//         flex: 0.2,
//     },
//     tabLabel: {
//         fontSize: 12,
//         marginTop: 4,
//         textAlign: 'center',
//         display: 'none'
//     },
//     tabLabelActive: {
//         color: "#ffff",
//         display: 'flex'
//     },

//     iconContainer: {
//         width: "100%",
//         // height: "100%",
//         padding: 4,
//         borderRadius: 2,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     tabItemActive: {
//         // width: '20%',
//         backgroundColor: Colors.primary,
//         borderRadius: TAB_BAR_RADIUS - TAB_BAR_PADDING,
//         flex: 0.3,
//     }
// });
