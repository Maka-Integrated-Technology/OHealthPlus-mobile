import { Text } from "@/components/Text";
import { ROUTES } from "@/constants/routes";
import { hasToken } from "@/utils/secureStorage";
import Constants from "expo-constants";
import { Href, Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import Svg, { Path } from "react-native-svg";

const SPLASH_MS = 1200;

/**
 * Entry point: checks SecureStore for a saved access token and routes
 * returning users directly to the tabs, new/logged-out users to onboarding.
 * Shows the Figma splash (72px blue tile with the heart-plus mark and
 * "Version x.y") for a short hold while the async check runs.
 */
export default function Index() {
  const [destination, setDestination] = useState<string | null>(null);
  const [held, setHeld] = useState(true);

  useEffect(() => {
    hasToken().then((authenticated) => {
      setDestination(authenticated ? ROUTES.HOME : ROUTES.ONBOARDING);
    });
    const t = setTimeout(() => setHeld(false), SPLASH_MS);
    return () => clearTimeout(t);
  }, []);

  if (destination && !held) return <Redirect href={destination as Href} />;

  const version = (Constants.expoConfig?.version ?? "1.0.0").split(".").slice(0, 2).join(".");

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" }}>
      {/* Tile: #155EEF, r16, darker lip (#3864AB inner shadow) */}
      <View
        style={{
          width: 72,
          height: 72,
          borderRadius: 16,
          backgroundColor: "#155EEF",
          borderBottomWidth: 3.5,
          borderBottomColor: "#3864AB",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Svg width={45} height={45} viewBox="0 0 30 30" fill="none">
          <Path
            d="M15 26.5C14.4 26.5 13.8 26.3 13.3 25.9C8 21.5 3 17.4 3 11.7C3 7.9 6 5 9.7 5C11.9 5 13.9 6.1 15 7.8C16.1 6.1 18.1 5 20.3 5C24 5 27 7.9 27 11.7C27 17.4 22 21.5 16.7 25.9C16.2 26.3 15.6 26.5 15 26.5Z"
            fill="white"
          />
          <Path d="M15 10.5V18M11.2 14.2H18.8" stroke="#155EEF" strokeWidth={2} strokeLinecap="round" />
        </Svg>
      </View>
      <Text
        weight="regular"
        style={{ position: "absolute", bottom: 56, fontSize: 12, lineHeight: 16.8, letterSpacing: -0.5, color: "#98A2B3" }}
      >
        Version {version}
      </Text>
    </View>
  );
}
