import Colors from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { authAssets } from "@/features/auth/assets";
import {
  ActivityIndicator,
  Image,
  ImageSourcePropType,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from "react-native";
import { Text } from "./Text";

interface CustomButtonProps {
  children: React.ReactNode;
  onPress: () => void;
  type?:
    | "primary"
    | "secondary"
    | "clear"
    | "applePay"
    | "googlePay"
    | "destructive"
    | "textDestructive";
  style?: StyleProp<ViewStyle>;
  /** "lg" = Figma large CTA (52px high, radius 16). Default keeps the compact button. */
  size?: "default" | "lg";
  icon?: ImageSourcePropType;
  /** Figma arrow-narrow-right glyphs: before and/or after the label. */
  arrowLeft?: boolean;
  arrowRight?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  /**
   * Optional label to show while isLoading is true. If provided, replaces the
   * default activity indicator with a label that gets re-enabled if the
   * label needs to convey progress ("Saving...", etc).
   */
  loadingText?: string;
}

export default function Button({
  children,
  onPress,
  type = "primary",
  style,
  size = "default",
  icon,
  arrowLeft = false,
  arrowRight = false,
  disabled = false,
  isLoading = false,
  loadingText,
}: CustomButtonProps) {
  const isButtonDisabled = disabled || isLoading;

  const getTextStyle = () => {
    if (type === "applePay") return styles.applePayButtonText;
    if (type === "googlePay") return styles.googlePayButtonText;
    if (type === "clear") return styles.clearButtonText;
    if (type === "destructive") return styles.destructiveButtonText;
    if (type === "textDestructive") return styles.textDestructiveButtonText;
    if (type === "primary") return styles.primaryButtonText;
    return styles.secondaryButtonText;
  };

  const getSpinnerColor = () => {
    if (
      type === "primary" ||
      type === "destructive" ||
      type === "applePay"
    ) {
      return "white";
    }
    if (type === "googlePay") return "#1A1A1A";
    if (type === "textDestructive") return Colors.red500;
    if (type === "clear") return "black";
    return Colors.primary;
  };
  // (getSpinnerColor doubles as the arrow colour: white on filled buttons.)

  return (
    <Pressable
      onPress={onPress}
      disabled={isButtonDisabled}
      style={({ pressed }) => [
        styles.button,
        type !== "applePay" &&
          type !== "googlePay" &&
          type !== "destructive" &&
          type !== "textDestructive" &&
          styles[type],
        type === "textDestructive" && styles.textDestructive,
        type === "applePay" && styles.applePay,
        type === "googlePay" && styles.googlePay,
        type === "destructive" && styles.destructive,
        size === "lg" && styles.buttonLg,
        style,
        pressed &&
          !isButtonDisabled && { transform: [{ scale: 0.97 }], opacity: 0.8 },
        isButtonDisabled && styles.buttonDisabled,
      ]}
    >
      <View style={styles.content}>
        {isLoading ? (
          loadingText !== undefined ? (
            <Text weight="medium" style={[styles.text, getTextStyle()]}>
              {loadingText}
            </Text>
          ) : (
            <ActivityIndicator color={getSpinnerColor()} />
          )
        ) : (
          <>
            {icon && <Image source={icon} style={styles.icon} />}
            {arrowLeft && (
              <Ionicons name="arrow-forward" size={20} color={getSpinnerColor()} />
            )}
            <Text weight="medium" style={[styles.text, getTextStyle()]}>
              {children}
            </Text>
            {arrowRight && (
              <Ionicons name="arrow-forward" size={20} color={getSpinnerColor()} />
            )}
          </>
        )}
      </View>
    </Pressable>
  );
}

// GoogleButton wrapper - icon pre-imported
export function GoogleButton({
  onPress,
  style,
}: {
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Button
      type="clear"
      onPress={onPress}
      style={[
        {
          backgroundColor: "#F9FAFB",
          borderColor: "#E5E7EB",
          borderWidth: 0.5,
          borderRadius: 16,
          minHeight: 52,
          paddingVertical: 14,
        },
        style,
      ]}
      icon={authAssets.icons.google}
    >
      Continue with Google
    </Button>
  );
}

export function AppleButton({
  onPress,
  style,
}: {
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Button
      type="clear"
      onPress={onPress}
      style={[
        {
          backgroundColor: "#F9FAFB",
          borderColor: "#E5E7EB",
          borderWidth: 0.5,
          borderRadius: 16,
          minHeight: 52,
          paddingVertical: 14,
        },
        style,
      ]}
      icon={authAssets.icons.apple}
    >
      Continue with Apple
    </Button>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  buttonLg: {
    minHeight: 52,
    paddingVertical: 16,
    justifyContent: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  primary: {
    backgroundColor: Colors.primary,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  secondary: {
    backgroundColor: Colors.secondaryLight,
    borderColor: Colors.secondary,
    borderWidth: 1,
  },
  clear: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "black",
    borderRadius: 20,
  },
  text: {
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.2,
    textAlign: "center",
  },
  buttonText: {
    color: "white",
  },
  clearButtonText: {
    color: "#161A1D",
  },
  primaryButtonText: {
    color: "white",
  },
  secondaryButtonText: {
    color: Colors.primary,
  },
  applePay: {
    backgroundColor: "#000000",
    borderWidth: 1,
    borderColor: "#000000",
  },
  googlePay: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: Colors.homeneutral,
  },
  applePayButtonText: {
    color: "white",
  },
  googlePayButtonText: {
    color: "#1A1A1A",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  destructive: {
    backgroundColor: Colors.red500,
    borderWidth: 1,
    borderColor: Colors.red500,
  },
  destructiveButtonText: {
    color: "white",
  },
  textDestructive: {
    backgroundColor: "transparent",
    borderWidth: 0,
    borderColor: "transparent",
  },
  textDestructiveButtonText: {
    color: Colors.red500,
  },
});
