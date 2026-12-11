import BrandMarkSvg from "@/assets/icons/figma/brand-mark.svg";
import { View } from "react-native";
import { Text } from "./Text";

/** Figma "Main Logo": heart-with-plus mark (30px, exact vector geometry from Figma) + "OHealth+" wordmark (Inter 18 semibold). */
export function BrandMark({ size = 30 }: { size?: number }) {
  return <BrandMarkSvg width={size} height={size} />;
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
