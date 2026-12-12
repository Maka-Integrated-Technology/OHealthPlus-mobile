import { TextStyle, ViewStyle } from "react-native";

// Figma medical form inputs (add allergy / general information): label Inter 13.47/19.2 500 #384250,
// 43px field, radius 7.7, #D2D6DB 0.96 border, text 15.4/23.1 (Open Sans in Figma; Inter here).
export const medicalLabel: TextStyle = {
  fontSize: 13.47,
  lineHeight: 19.2,
  letterSpacing: 0,
  color: "#384250",
};

export const medicalInputContainer: ViewStyle = {
  backgroundColor: "#FFFFFF",
  borderRadius: 7.7,
  borderWidth: 0.96,
  borderColor: "#D2D6DB",
  minHeight: 43,
  paddingVertical: 9.6,
  paddingHorizontal: 13.5,
  gap: 7.7,
};

export const medicalInputText: TextStyle = {
  fontSize: 15.4,
  lineHeight: 23.1,
  letterSpacing: 0,
  color: "#111927",
};
