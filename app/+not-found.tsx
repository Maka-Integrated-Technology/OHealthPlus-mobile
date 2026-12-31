import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import { ROUTES } from "@/constants/routes";
import { Ionicons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";

/** Designed 404 — replaces the Expo template screen. */
export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <Screen style={styles.screen}>
      <BackButton style={styles.back} />
      <View style={styles.iconWrap}>
        <Ionicons name="help-circle-outline" size={44} color={Colors.primary} />
      </View>
      <Text weight="semibold" variant="h2" style={styles.title}>
        Page not found
      </Text>
      <Text color={Colors.neutral600} style={styles.body}>
        The screen you&apos;re looking for doesn&apos;t exist or may have moved.
      </Text>
      <Button
        size="lg"
        style={styles.button}
        onPress={() => router.replace(ROUTES.HOME as Href)}
      >
        Back to Home
      </Button>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { alignItems: "center", justifyContent: "center", gap: 12 },
  back: { position: "absolute", top: 24, left: 16 },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.lightBlue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  title: { textAlign: "center" },
  body: { textAlign: "center", maxWidth: 260 },
  button: { marginTop: 16, minWidth: 200 },
});
