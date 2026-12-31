import Button from "@/components/Button";
import type { ComponentProps } from "react";

/**
 * Lab flow button (Figma): #155EEF primary, 12px radius, ~42px high,
 * disabled = solid #B2CCFF with white text (no opacity fade).
 *
 * `disabled` is passed through as the real prop so Pressable blocks the
 * press and accessibility users see the disabled state (the previous
 * version swallowed the press inside onPress, hiding the state).
 */
export default function LabButton({
  type = "primary",
  disabled,
  style,
  ...props
}: ComponentProps<typeof Button>) {
  const primary = type === "primary";
  return (
    <Button
      type={type}
      disabled={disabled}
      style={[
        { borderRadius: 12 },
        primary && {
          backgroundColor: disabled ? "#B2CCFF" : "#155EEF",
          borderColor: disabled ? "#B2CCFF" : "#155EEF",
          opacity: 1,
        },
        style,
      ]}
      {...props}
    />
  );
}
