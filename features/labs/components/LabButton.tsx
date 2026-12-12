import Button from "@/components/Button";
import type { ComponentProps } from "react";

/**
 * Lab flow button (Figma): #2970FF primary, 12px radius, ~42px high,
 * disabled = solid #B2CCFF with white text (no opacity fade).
 */
export default function LabButton({
  type = "primary",
  disabled,
  style,
  onPress,
  ...props
}: ComponentProps<typeof Button>) {
  const primary = type === "primary";
  return (
    <Button
      type={type}
      // Not passed as `disabled`: Button fades disabled buttons with opacity.
      onPress={() => {
        if (!disabled) onPress();
      }}
      style={[
        { borderRadius: 12 },
        primary && {
          backgroundColor: disabled ? "#B2CCFF" : "#2970FF",
          borderColor: disabled ? "#B2CCFF" : "#2970FF",
          opacity: 1,
        },
        style,
      ]}
      {...props}
    />
  );
}
