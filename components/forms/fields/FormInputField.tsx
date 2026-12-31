import Eye from "@/assets/icons/figma/eye.svg";
import EyeSlash from "@/assets/icons/figma/eye-slash.svg";
import { FormFieldWrapper } from "@/components/forms/FormFieldWrapper";
import Colors from "@/constants/Colors";
import { authAssets } from "@/features/auth/assets";
import { Ionicons } from "@expo/vector-icons";
import { useField } from "formik";
import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  StyleProp,
} from "react-native";

const authIcons = {
  email: authAssets.icons.emailIcon,
  password: authAssets.icons.passwordIdon,
  name: authAssets.icons.nameIcon,
};

type FormInputFieldProps = Omit<
  TextInputProps,
  "value" | "onChangeText" | "onBlur"
> & {
  /** Formik field name — must match a key in the form's initialValues */
  name: string;
  label?: string;
  required?: boolean;
  helperText?: string;
  icon?: "email" | "password" | "name";
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: ViewStyle;
  fieldStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  /** Optional override — Formik's handler is always called first */
  onChangeText?: (text: string) => void;
  /** Optional override — Formik's touched handler is always called first */
  onBlur?: TextInputProps["onBlur"];
};

/**
 * Formik-integrated input field (absorbs the old components/InputField.tsx —
 * the audit's duplicate input system). The visual input lives here now, so
 * the previous bug where the spread `onBlur` cancelled the internal
 * focus-state reset (leaving the focus border stuck after blur) is fixed.
 */
export function FormInputField({
  name,
  label,
  required,
  helperText,
  icon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  fieldStyle,
  labelStyle,
  onChangeText,
  onBlur,
  ...props
}: FormInputFieldProps) {
  const [field, meta, helpers] = useField<string>(name);
  const [isFocused, setIsFocused] = useState(false);

  const visibleError = meta.touched ? meta.error : undefined;

  return (
    <FormFieldWrapper
      label={label}
      required={required}
      error={visibleError}
      touched={meta.touched}
      helperText={helperText}
      style={fieldStyle}
      labelStyle={labelStyle}
    >
      <View
        style={[
          styles.inputContainer,
          containerStyle,
          isFocused && styles.inputFocused,
        ]}
      >
        {icon && (
          <Image
            source={authIcons[icon]}
            style={{ width: 24, height: 24 }}
            resizeMode="contain"
          />
        )}
        <TextInput
          placeholderTextColor="#9DA4AE"
          {...props}
          style={[styles.input, props.style]}
          value={field.value ?? ""}
          onChangeText={(text: string) => {
            helpers.setValue(text);
            onChangeText?.(text);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            helpers.setTouched(true);
            onBlur?.(event);
          }}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
        />
        {rightIcon && (
          <TouchableOpacity
            onPress={onRightIconPress}
            disabled={!onRightIconPress}
            accessibilityRole="button"
          >
            {rightIcon === "eye-off-outline" ? (
              <EyeSlash width={24} height={24} color="#4D5761" />
            ) : rightIcon === "eye-outline" ? (
              <Eye width={24} height={24} color="#4D5761" />
            ) : (
              <Ionicons name={rightIcon} size={24} color="#4D5761" />
            )}
          </TouchableOpacity>
        )}
      </View>
    </FormFieldWrapper>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.neutral50,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 56,
    gap: 12,
    borderWidth: 0.5,
    borderColor: Colors.neutral200,
  },
  inputFocused: {
    borderColor: Colors.primary,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    height: "100%",
    color: "#4D5761",
    fontSize: 16,
    lineHeight: 19.2,
    letterSpacing: -0.8,
    fontFamily: "Inter-Regular",
  },
});
