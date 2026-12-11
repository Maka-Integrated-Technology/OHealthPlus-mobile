import { useAppRouter } from "@/config/route";
import ArrowLeft from "@/assets/icons/figma/arrow-left.svg";
import React from "react";
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from "react-native";

interface BackButtonProps extends Omit<PressableProps, "style"> {
  style?: StyleProp<ViewStyle>;
}

export function BackButton({ style, onPress, ...props }: BackButtonProps) {
  const router = useAppRouter();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.toSignIn();
    }
  };

  return (
    <Pressable
      {...props}
      style={[styles.backButton, style]}
      onPress={onPress ?? handleBack}
    >
      <ArrowLeft width={16} height={16} color="#161A1D" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#155EEF",
    alignItems: "center",
    justifyContent: "center",
    // marginBottom: 8,
    backgroundColor: "#FAFAFA",
  },
});
