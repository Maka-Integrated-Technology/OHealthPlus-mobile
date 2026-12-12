import Avatar, { AvatarFallback } from "@/components/Avatar";
import { getNameInitials } from "@/utils/avatar";
import Button from "@/components/Button";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import rating_icon from "@/features/appointments/assets/icons/rating_icon.png";
import verification_icon from "@/features/appointments/assets/icons/verification_icon.png";
import { Image, StyleSheet, View } from "react-native";
import type { ApiProfessional } from "../types";
import { formatNaira } from "../utils/formatters";

interface AvailableProfessionalCardProps {
  professional: ApiProfessional;
  isSelected?: boolean;
  onSelect?: () => void;
}

export default function AvailableProfessionalCard({
  professional,
  isSelected = false,
  onSelect,
}: AvailableProfessionalCardProps) {
  const router = useAppRouter();

  const handleViewProfile = () => {
    router.toProfessionalProfile({ professionalId: professional.id });
  };

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <View style={styles.professionalImage}>
          <Avatar
            imageUrl={professional.image}
            size="4xl"
            rounded="lg"
            style={{ width: "100%", height: "100%" }}
            accessibilityLabel={professional.name}
          >
            <AvatarFallback size="4xl" rounded="lg" style={{ width: "100%", height: "100%" }}>
              {getNameInitials(professional.name)}
            </AvatarFallback>
          </Avatar>
          <View style={styles.verificationBadge}>
            <Image source={verification_icon} style={{ height: 20, width: 20 }} />
          </View>
        </View>

        <View style={{ flex: 1, gap: 8, justifyContent: "center" }}>
          <View style={{ gap: 6 }}>
            <Text weight="semibold" style={styles.name} numberOfLines={1}>
              {professional.name}
            </Text>
            <Text weight="regular" style={styles.role}>
              {professional.speciality}
            </Text>
          </View>
          <View style={styles.ratingContainer}>
            <View style={styles.ratingBox}>
              <Image source={rating_icon} style={{ width: 14, height: 14 }} />
              <Text weight="medium" style={styles.rating}>
                {Number(professional.rating).toFixed(1)}
              </Text>
            </View>
            <Text weight="regular" style={styles.reviews}>
              ({professional.total_reviews} reviews)
            </Text>
            <View style={{ flex: 1 }} />
            <Text weight="semibold" style={styles.consultationFee}>
              {formatNaira(professional.consultation_fee)}/hr
            </Text>
          </View>
        </View>
      </View>

      <Button onPress={handleViewProfile} style={styles.viewProfileButton}>
        View Profile
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  professionalImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  verificationBadge: {
    position: "absolute",
    top: -10,
    right: -4,
    zIndex: 22,
    padding: 4,
    backgroundColor: Colors.lightBeige,
    borderRadius: 999,
  },
  name: {
    fontSize: 16,
    lineHeight: 17.6,
    letterSpacing: -0.8,
    color: Colors.black200,
    marginBottom: 8,
  },
  role: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#1570EF",
  },
  rating: {
    fontSize: 12,
    lineHeight: 14.4,
    color: Colors.black200,
  },
  reviews: {
    fontSize: 12,
    lineHeight: 14.4,
    letterSpacing: -0.2,
    color: Colors.neutral,
  },
  consultationFee: {
    fontSize: 12,
    lineHeight: 14.4,
    color: "#D92D20",
  },
  container: {
    gap: 10,
    borderWidth: 1,
    backgroundColor: "#FAFAFA",
    borderColor: Colors.homeneutral,
    padding: 14,
    borderRadius: 16,
  },
  containerSelected: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: Colors.lightYellow,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  viewProfileButton: {
    width: "100%",
    borderRadius: 12,
    paddingVertical: 14,
  },
});
