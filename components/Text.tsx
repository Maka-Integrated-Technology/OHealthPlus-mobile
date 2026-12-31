import { typography, TextVariant } from "@/constants/typography";
import React from "react";
import { Text as RNText, TextProps } from "react-native";

interface Props extends TextProps {
  weight?: "semibold" | "bold" | "regular" | "medium";
  color?: string;
  /**
   * Typographic variant from the scale (constants/typography.ts).
   * Optional so existing call sites with explicit styles keep working;
   * new screens should prefer a variant over raw fontSize/lineHeight.
   */
  variant?: TextVariant;
}

const fontFamilies = {
  regular: "Inter-Regular",
  medium: "Inter-Medium",
  semibold: "Inter-SemiBold",
  bold: "Inter-Bold",
} as const;

export const Text = ({
  children,
  style,
  weight = "regular",
  variant,
  ...props
}: Props) => {
  return (
    <RNText
      style={[variant ? typography[variant] : undefined, style, { fontFamily: fontFamilies[weight] }]}
      {...props}
    >
      {children}
    </RNText>
  );
};
