import Svg, { Path } from "react-native-svg";
import { View } from "react-native";
import { Text } from "./Text";

/** Figma "Main Logo": heart-with-plus mark (30px) + "OHealth+" wordmark (Inter 18 semibold). Drawn, not exported. */
export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 30 30" fill="none">
      <Path
        d="M15 26.5C14.4 26.5 13.8 26.3 13.3 25.9C8 21.5 3 17.4 3 11.7C3 7.9 6 5 9.7 5C11.9 5 13.9 6.1 15 7.8C16.1 6.1 18.1 5 20.3 5C24 5 27 7.9 27 11.7C27 17.4 22 21.5 16.7 25.9C16.2 26.3 15.6 26.5 15 26.5Z"
        fill="#155EEF"
      />
      <Path d="M15 10.5V18M11.2 14.2H18.8" stroke="#EFF4FF" strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  );
}

export default function BrandLogo() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
      <BrandMark />
      <Text weight="semibold" style={{ fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "#1A1A1A" }}>
        OHealth+
      </Text>
    </View>
  );
}
