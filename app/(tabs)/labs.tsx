import Pressable from "@/components/Pressable";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet, View } from "react-native";

export default function TestsAndMeds() {
  const router = useAppRouter();

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.intro}>
          <Text weight="bold" style={styles.title}>
            Your Health, Made Simpler
          </Text>
          <Text weight="medium" style={styles.description}>
            Access trusted laboratory services and pharmacy delivery, all in
            one place.
          </Text>
        </View>

        <Pressable
          onPress={() => router.toLabEnableLocation({ next: "laboratory" })}
        >
          <LinearGradient
            colors={["#4668AB", "#5087F5"]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.card}
          >
            <View style={[styles.circleBig, { backgroundColor: "rgba(132,173,255,0.2)" }]} />
            <View style={[styles.circleSmall, { backgroundColor: "rgba(132,173,255,0.2)" }]} />
            <View style={styles.cardIcon}>
              <Ionicons name="flask-outline" size={20} color="#fff" />
            </View>
            <Text weight="bold" style={styles.cardTitle}>
              Laboratory
            </Text>
            <Text weight="regular" style={styles.cardDescription}>
              Book medical tests, schedule home sample collection, and
              receive accurate results from trusted diagnostic partners.
            </Text>
          </LinearGradient>
        </Pressable>

        <Pressable
          onPress={() => router.toFindPharmacy()}
        >
          <LinearGradient
            colors={["#009966", "#00BBA7"]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.card}
          >
            <View style={[styles.circleBig, { backgroundColor: "rgba(255,255,255,0.1)" }]} />
            <View style={[styles.circleSmall, { backgroundColor: "rgba(255,255,255,0.1)" }]} />
            <View style={styles.cardIcon}>
              <MaterialCommunityIcons name="pill" size={20} color="#fff" />
            </View>
            <Text weight="bold" style={styles.cardTitle}>
              Pharmacy
            </Text>
            <Text weight="regular" style={[styles.cardDescription, { color: "#D0FAE5" }]}>
              Browse medications, redeem prescriptions, refill treatments,
              and get your medicines delivered safely to your doorstep.
            </Text>
          </LinearGradient>
        </Pressable>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: 16,
    paddingBottom: 140,
    gap: 31,
  },
  intro: {
    gap: 10,
    maxWidth: 295,
  },
  title: {
    fontSize: 20,
    lineHeight: 24,
    color: "#1F2A37",
  },
  description: {
    fontSize: 13,
    lineHeight: 19.5,
    color: "#020202",
  },
  card: {
    borderRadius: 10,
    paddingTop: 16,
    paddingRight: 16,
    paddingBottom: 20,
    paddingLeft: 20,
    minHeight: 177,
    overflow: "hidden",
  },
  circleBig: {
    position: "absolute",
    top: -26,
    right: -10,
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  circleSmall: {
    position: "absolute",
    top: 6,
    right: 56,
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 18,
    lineHeight: 28,
    color: "#fff",
    paddingTop: 12,
  },
  cardDescription: {
    fontSize: 12,
    lineHeight: 19.5,
    fontFamily: "Inter-Medium",
    color: "rgba(255,255,255,0.8)",
    paddingTop: 2,
  },
});
