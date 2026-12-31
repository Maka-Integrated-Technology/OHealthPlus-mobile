import Avatar, { AvatarFallback } from "@/components/Avatar";
import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import { getInitials } from "@/utils/avatar";
import { useRef, useState, type ReactNode } from "react";
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  useWindowDimensions,
  View,
  type LayoutChangeEvent,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const BLUE_HEIGHT = 135;
const SMALL_AVATAR = 52;
const SIDE = 16;
const GAP = 12;

type Size = { width: number; height: number };

type Props = {
  firstName?: string;
  lastName?: string;
  email?: string;
  photoUrl?: React.ComponentProps<typeof Avatar>["imageUrl"];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  children: ReactNode;
};

export default function CollapsingProfileHeader({
  firstName,
  lastName,
  email,
  photoUrl,
  isLoading,
  isError,
  onRetry,
  children,
}: Props) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scrollY = useRef(new Animated.Value(0)).current;

  const [avatar, setAvatar] = useState(130);
  const [name, setName] = useState<Size>({ width: 0, height: 20 });
  const [mail, setMail] = useState<Size>({ width: 0, height: 17 });
  const [viewport, setViewport] = useState(0);

  const fullName = `${firstName ?? ""} ${lastName ?? ""}`.trim();

  // Expanded positions
  const nameTop = BLUE_HEIGHT + avatar / 2 + GAP;
  const mailTop = nameTop + name.height + 8;
  const expandedHeight = mailTop + mail.height + GAP;

  // Collapsed positions
  const collapsedHeight = Math.min(insets.top + SMALL_AVATAR + 24, BLUE_HEIGHT);
  const rowCenter = collapsedHeight - 12 - SMALL_AVATAR / 2;
  const textLeft = SIDE + SMALL_AVATAR + GAP;
  const smallNameTop = rowCenter - (name.height + 4 + mail.height) / 2;
  const smallMailTop = smallNameTop + name.height + 4;

  const distance = expandedHeight - collapsedHeight;

  const animate = (from: number, to: number) =>
    scrollY.interpolate({
      inputRange: [0, distance],
      outputRange: [from, to],
      extrapolate: "clamp",
    });

  const measure = (set: (size: Size) => void) => (e: LayoutChangeEvent) => {
    const { width: w, height: h } = e.nativeEvent.layout;
    set({ width: w, height: h });
  };

  // Text colour can't run on the native driver, so cross-fade dark and white copies.
  const renderLine = (
    value: string,
    weight: "semibold" | "regular",
    textStyle: object,
    top: number,
    smallTop: number,
    size: Size,
    onLayout: (e: LayoutChangeEvent) => void,
  ) => (
    <Animated.View
      style={[
        styles.line,
        {
          top,
          transform: [
            { translateX: animate(0, textLeft - (width - size.width) / 2) },
            { translateY: animate(0, smallTop - top) },
          ],
        },
      ]}
    >
      <View onLayout={onLayout} style={{ maxWidth: width - textLeft - SIDE }}>
        <Animated.View style={{ opacity: animate(1, 0) }}>
          <Text weight={weight} style={textStyle} numberOfLines={1}>
            {value}
          </Text>
        </Animated.View>
        <Animated.View
          style={[StyleSheet.absoluteFill, { opacity: animate(0, 1) }]}
        >
          <Text
            weight={weight}
            style={[textStyle, styles.white]}
            numberOfLines={1}
          >
            {value}
          </Text>
        </Animated.View>
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true },
        )}
        // Never rest half-collapsed
        snapToOffsets={[0, distance]}
        snapToEnd={false}
        onLayout={(e) => setViewport(e.nativeEvent.layout.height)}
        contentContainerStyle={{
          paddingTop: expandedHeight,
          minHeight: viewport + distance,
        }}
      >
        {children}
      </Animated.ScrollView>

      <View
        style={[styles.header, { height: expandedHeight }]}
        pointerEvents={isError ? "box-none" : "none"}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            styles.whitePanel,
            {
              height: expandedHeight,
              transform: [{ translateY: animate(0, -distance) }],
            },
          ]}
        />
        <Animated.View
          pointerEvents="none"
          style={[
            styles.blue,
            {
              transform: [
                { translateY: animate(0, collapsedHeight - BLUE_HEIGHT) },
              ],
            },
          ]}
        />

        <Animated.View
          onLayout={(e) => setAvatar(e.nativeEvent.layout.width)}
          style={[
            styles.avatar,
            {
              top: BLUE_HEIGHT - avatar / 2,
              left: (width - avatar) / 2,
              transform: [
                { translateX: animate(0, SIDE + SMALL_AVATAR / 2 - width / 2) },
                { translateY: animate(0, rowCenter - BLUE_HEIGHT) },
                { scale: animate(1, SMALL_AVATAR / avatar) },
              ],
            },
          ]}
        >
          <Avatar
            imageUrl={photoUrl}
            size="5xl"
            rounded="3xl"
            accessibilityLabel={fullName || "Profile"}
          >
            <AvatarFallback size="5xl" rounded="3xl">
              {getInitials(firstName, lastName)}
            </AvatarFallback>
          </Avatar>
        </Animated.View>

        {isLoading ? (
          <View style={[styles.line, { top: nameTop }]}>
            <ActivityIndicator color={Colors.primary} />
          </View>
        ) : isError ? (
          <View style={[styles.line, { top: nameTop }]}>
            <Text weight="medium" style={styles.retry} onPress={onRetry}>
              Failed to load profile. Tap to retry.
            </Text>
          </View>
        ) : (
          <>
            {renderLine(
              fullName || "—",
              "semibold",
              styles.name,
              nameTop,
              smallNameTop,
              name,
              measure(setName),
            )}
            {renderLine(
              email ?? "",
              "regular",
              styles.email,
              mailTop,
              smallMailTop,
              mail,
              measure(setMail),
            )}
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { position: "absolute", top: 0, left: 0, right: 0 },
  whitePanel: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
  },
  blue: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: BLUE_HEIGHT,
    backgroundColor: Colors.primary,
  },
  avatar: {
    position: "absolute",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  line: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    // Keeps text above the avatar's elevation on Android
    elevation: 5,
  },
  name: {
    fontSize: 18,
    lineHeight: 20,
    letterSpacing: -0.8,
    color: "#1A1A1A",
  },
  email: {
    fontSize: 14,
    lineHeight: 17,
    letterSpacing: -0.5,
    color: "#4D5761",
  },
  white: { color: "white" },
  retry: { fontSize: 13, color: Colors.primary, textAlign: "center" },
});
