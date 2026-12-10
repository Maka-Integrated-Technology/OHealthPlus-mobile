import Colors from "@/constants/Colors";
import Svg, { Polyline } from "react-native-svg";
import { useState } from "react";
import {
  LayoutAnimation,
  Platform,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  UIManager,
  View,
  ViewStyle,
} from "react-native";
import { Text } from "./Text";

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// Figma "Input dropdown" glyphs (19x19 box): chevron 10x5 stroke #6C737F, check 13x9 stroke #155EEF, both 1.6 wide.
function Chevron({ up }: { up: boolean }) {
  return (
    <Svg width={19} height={19} viewBox="0 0 19 19" fill="none">
      <Polyline
        points={up ? "4.5,11.7 9.5,6.9 14.5,11.7" : "4.5,7.3 9.5,12.1 14.5,7.3"}
        stroke="#6C737F"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function Check() {
  return (
    <Svg width={19} height={19} viewBox="0 0 19 19" fill="none">
      <Polyline
        points="3.2,9.8 7.1,13.6 15.8,5.4"
        stroke="#155EEF"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
}

interface SelectProps<T extends string = string> {
  value: T | null;
  onChange: (value: T) => void;
  options: SelectOption<T>[];
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Inline-expanding select. Pressing the field reveals the option list directly
 * beneath it (matching the OHealth medical-records designs), with a check on the
 * selected option. Styled to align with {@link InputField}.
 */
export function Select<T extends string = string>({
  value,
  onChange,
  options,
  placeholder = "Select",
  error,
  disabled,
  containerStyle,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);

  const selected = options.find((o) => o.value === value);

  const toggle = () => {
    if (disabled) return;
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen((prev) => !prev);
  };

  const handleSelect = (option: SelectOption<T>) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onChange(option.value);
    setOpen(false);
  };

  return (
    <View style={containerStyle}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={toggle}
        disabled={disabled}
        style={[
          styles.field,
          error && styles.fieldError,
          open && styles.fieldOpen,
        ]}
      >
        <Text
          weight="regular"
          style={[styles.valueText, !selected && styles.placeholderText]}
        >
          {selected ? selected.label : placeholder}
        </Text>
        <Chevron up={open} />
      </TouchableOpacity>

      {open && (
        <View style={styles.options}>
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <TouchableOpacity
                key={option.value}
                activeOpacity={0.7}
                onPress={() => handleSelect(option)}
                style={[styles.optionRow, isSelected && { backgroundColor: "#FCFCFD" }]}
              >
                <Text
                  weight="regular"
                  style={[
                    styles.optionText,
                    isSelected && styles.optionTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
                {isSelected && <Check />}
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

// Figma "Input dropdown" (add allergy / general information): 43px field, 7.7 radius,
// white fill, #D2D6DB border (open: #84ADFF), Open Sans 15.4/23.1 #111927 (Open Sans is
// not bundled, Inter is used), menu with #EFF4FF border + soft shadow, 43px items,
// selected item #FCFCFD with a blue check.
const styles = StyleSheet.create({
  field: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 7.7,
    paddingHorizontal: 13.5,
    paddingVertical: 9.6,
    minHeight: 43,
    gap: 7.7,
    borderWidth: 0.96,
    borderColor: "#D2D6DB",
    shadowColor: "#101828",
    shadowOffset: { width: 0, height: 0.96 },
    shadowOpacity: 0.05,
    shadowRadius: 1.9,
  },
  fieldOpen: {
    borderColor: "#84ADFF",
  },
  fieldError: {
    borderColor: Colors.red500,
  },
  valueText: {
    flex: 1,
    fontSize: 15.4,
    lineHeight: 23.1,
    color: "#111927",
  },
  placeholderText: {
    color: "#6C737F",
  },
  options: {
    marginTop: 4,
    paddingVertical: 3.85,
    backgroundColor: "#FFFFFF",
    borderRadius: 7.7,
    borderWidth: 0.96,
    borderColor: "#EFF4FF",
    shadowColor: "#101828",
    shadowOffset: { width: 0, height: 11.5 },
    shadowOpacity: 0.08,
    shadowRadius: 15.4,
    elevation: 6,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 13.5,
    paddingVertical: 9.6,
    minHeight: 43,
  },
  optionText: {
    fontSize: 15.4,
    lineHeight: 23.1,
    color: "#111927",
  },
  optionTextSelected: {
    color: "#111927",
  },
});
