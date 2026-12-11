import Avatar, { AvatarFallback } from "@/components/Avatar";
import { Text } from "@/components/Text";
import { useGetMe } from "@/features/auth/hooks/useAuth";
import { getInitials } from "@/utils/avatar";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

/** "Hello, <name> / Welcome back" row with a cart badge (shopping/subscription screens). */
export default function GreetingHeader({ cartCount = 0 }: { cartCount?: number }) {
  const { data: user } = useGetMe();
  const name = user ? `${user.first_name} ${user.last_name}` : "there";
  return (
    <View style={styles.row}>
      <Avatar imageUrl={user?.image} size="md" rounded="full" accessibilityLabel={name}>
        <AvatarFallback size="md" rounded="full">
          {getInitials(user?.first_name, user?.last_name)}
        </AvatarFallback>
      </Avatar>
      <View style={{ flex: 1, gap: 4 }}>
        <Text weight="semibold" style={styles.hello}>
          Hello, {name}
        </Text>
        <Text weight="regular" style={styles.welcome}>
          Welcome back
        </Text>
      </View>
      <View style={styles.cart}>
        <Ionicons name="cart-outline" size={24} color="#161A1D" />
        {cartCount > 0 && (
          <View style={styles.badge}>
            <Text weight="medium" style={styles.badgeText}>
              {cartCount}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  hello: { fontSize: 16, lineHeight: 17.6, letterSpacing: -0.8, color: "#161A1D" },
  welcome: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: "#4D5761" },
  cart: { width: 38, height: 38, alignItems: "center", justifyContent: "center" },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 8,
    backgroundColor: "#2D6CFF",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "white", fontSize: 12, lineHeight: 16 },
});
