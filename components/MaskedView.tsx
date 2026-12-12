import RNMaskedView from "@react-native-masked-view/masked-view";
import type { ComponentType, ReactElement } from "react";
import type { ViewProps } from "react-native";

type MaskedViewProps = ViewProps & {
  maskElement: ReactElement;
  androidRenderingMode?: "software" | "hardware";
};

// @react-native-masked-view/masked-view@0.3.2 (latest) types the component as a
// class extending React Native's legacy `NativeMethods` constructor, which no
// longer type-checks against React Native 0.88. The runtime is unaffected.
const MaskedView = RNMaskedView as unknown as ComponentType<MaskedViewProps>;

export default MaskedView;
