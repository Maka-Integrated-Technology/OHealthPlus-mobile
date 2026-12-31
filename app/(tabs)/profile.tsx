import ChevronRight from "@/assets/icons/figma/chevron-right.svg";
import RowFile from "@/assets/icons/figma/row-file.svg";
import RowHelp from "@/assets/icons/figma/row-help.svg";
import RowLanguage from "@/assets/icons/figma/row-language.svg";
import RowLock from "@/assets/icons/figma/row-lock.svg";
import RowLogout from "@/assets/icons/figma/row-logout.svg";
import RowNotification from "@/assets/icons/figma/row-notification.svg";
import RowPerson from "@/assets/icons/figma/row-person.svg";
import RowStar from "@/assets/icons/figma/row-star.svg";
import RowTrash from "@/assets/icons/figma/row-trash.svg";
import CollapsingProfileHeader from "@/components/CollapasingProfileHeader";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import {
  useGetMe,
  useLogout,
  useProfilePhotoUrl,
} from "@/features/auth/hooks/useAuth";
import type { ComponentType } from "react";
import { Alert, StyleSheet, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import type { SvgProps } from "react-native-svg";

type MenuItem = {
  id: string;
  label: string;
  Icon: ComponentType<SvgProps>;
  onPress?: () => void;
  disabled?: boolean;
  badge?: string;
  destructive?: boolean;
};

export default function ProfileScreen() {
  const router = useAppRouter();
  const { mutateAsync: logout, isPending: isLoggingOut } = useLogout();
  const { data: user, isLoading, isError, refetch } = useGetMe();
  const photoUrl = useProfilePhotoUrl();

  const handleLogout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log out",
        style: "destructive",
        onPress: async () => {
          try {
            await logout();
          } catch {
            // Even if the server call fails, local storage is cleared by
            // useLogout's onSettled — so navigation is always safe.
          } finally {
            router.toSignIn();
          }
        },
      },
    ]);
  };

  // Figma groups: [personal, subscriptions, medical] [notifications, language]
  // [privacy, terms, help] [log out, delete]. "Change Password" is not in the
  // design but is a working feature, so it stays in the second group.
  const menuGroups: MenuItem[][] = [
    [
      {
        id: "personal",
        label: "Personal Information",
        Icon: RowPerson,
        onPress: () => router.toPersonalInformation(),
      },
      {
        id: "subscriptions",
        label: "Subscriptions",
        Icon: RowStar,
        onPress: () => router.toSubscription(),
      },
      {
        id: "medical",
        label: "Medical Records",
        Icon: RowPerson,
        onPress: () => router.toMedicalRecords(),
      },
    ],
    [
      {
        id: "notifications",
        label: "Notifications",
        Icon: RowNotification,
        onPress: () => router.toNotifications(),
      },
      {
        id: "change-password",
        label: "Change Password",
        Icon: RowLock,
        onPress: () => router.toChangePassword(),
      },
      {
        id: "language",
        label: "Language",
        Icon: RowLanguage,
        onPress: () => router.toLanguage(),
      },
    ],
    [
      {
        id: "privacy",
        label: "Privacy Policy",
        Icon: RowLock,
        onPress: () => router.toPrivacyPolicy(),
      },
      {
        id: "terms",
        label: "Terms & Conditions",
        Icon: RowFile,
        onPress: () => router.toTermsAndConditions(),
      },
      {
        id: "help",
        label: "Help & Support",
        Icon: RowHelp,
        onPress: () => router.toHelp(),
      },
    ],
    [
      {
        id: "logout",
        label: isLoggingOut ? "Logging out…" : "Log out",
        Icon: RowLogout,
        onPress: handleLogout,
        destructive: true,
      },
      {
        id: "delete",
        label: "Delete Account",
        Icon: RowTrash,
        destructive: true,
      },
    ],
  ];

  const renderMenuItem = (item: MenuItem) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.menuRow,
        item.disabled && styles.menuRowDisabled,
        item.destructive && styles.menuRowDestructive,
      ]}
      onPress={item.onPress}
      activeOpacity={item.disabled ? 1 : 0.7}
      disabled={!item.onPress && !item.destructive}
    >
      <item.Icon
        width={20}
        height={20}
        color={
          item.disabled
            ? Colors.neutral300
            : item.destructive
              ? Colors.red500
              : "#4D5761"
        }
      />
      <Text
        weight="regular"
        style={[
          styles.menuLabel,
          item.disabled && styles.menuLabelDisabled,
          item.destructive && styles.menuLabelDestructive,
        ]}
      >
        {item.label}
      </Text>
      <View style={styles.menuRight}>
        {item.badge ? (
          <Text weight="regular" style={styles.comingSoon}>
            {item.badge}
          </Text>
        ) : (
          <ChevronRight
            width={8}
            height={14}
            color={item.destructive ? Colors.red500 : Colors.neutral300}
          />
        )}
      </View>
    </TouchableOpacity>
  );

  // Figma: the blue header (135px) runs under the status bar.
  // return (
  //   <SafeAreaView
  //     edges={["left", "right"]}
  //     style={{ flex: 1, backgroundColor: "white" }}
  //   >
  //     <ScrollView
  //       contentInsetAdjustmentBehavior="never"
  //       style={styles.scroll}
  //       contentContainerStyle={styles.scrollContent}
  //       showsVerticalScrollIndicator={false}
  //     >
  //       {/* Blue header */}
  //       <View style={styles.blueHeader} />

  //       {/* Avatar overlapping header. */}
  //       <View style={styles.avatarWrapper}>
  //         <Avatar
  //           imageUrl={photoUrl}
  //           size="5xl"
  //           rounded="3xl"
  //           accessibilityLabel={
  //             user ? `${user.first_name} ${user.last_name}`.trim() : "Profile"
  //           }
  //         >
  //           <AvatarFallback size="5xl" rounded="3xl">
  //             {getInitials(user?.first_name, user?.last_name)}
  //           </AvatarFallback>
  //         </Avatar>
  //       </View>

  //       <View style={{ paddingHorizontal: 16, gap: 16 }}>
  //         {/* Name + email */}
  //         <View style={styles.userInfo}>
  //           {isLoading ? (
  //             <ActivityIndicator color={Colors.primary} />
  //           ) : isError ? (
  //             <>
  //               <Text weight="semibold" style={styles.userName}>
  //                 —
  //               </Text>
  //               <Text
  //                 weight="medium"
  //                 style={styles.retryText}
  //                 onPress={() => refetch()}
  //               >
  //                 Failed to load profile. Tap to retry.
  //               </Text>
  //             </>
  //           ) : (
  //             <>
  //               <Text weight="semibold" style={styles.userName}>
  //                 {user ? `${user.first_name} ${user.last_name}`.trim() : "—"}
  //               </Text>
  //               <Text weight="regular" style={styles.userEmail}>
  //                 {user?.email ?? ""}
  //               </Text>
  //             </>
  //           )}
  //         </View>

  //         {menuGroups.map((group, i) => (
  //           <View key={i} style={styles.menuGroup}>
  //             {group.map(renderMenuItem)}
  //           </View>
  //         ))}

  //         <View style={{ height: 100 }} />
  //       </View>
  //     </ScrollView>
  //   </SafeAreaView>
  // );
  return (
    <SafeAreaView
      edges={["left", "right"]}
      style={{ flex: 1, backgroundColor: "white" }}
    >
      <CollapsingProfileHeader
        firstName={user?.first_name}
        lastName={user?.last_name}
        email={user?.email}
        photoUrl={photoUrl}
        isLoading={isLoading}
        isError={isError}
        onRetry={() => refetch()}
      >
        <Animated.View
          style={{ paddingHorizontal: 16, paddingTop: 8, gap: 16 }}
          entering={FadeIn.duration(200)}
        >
          {menuGroups.map((group, i) => (
            <View key={i} style={styles.menuGroup}>
              {group.map(renderMenuItem)}
            </View>
          ))}
          <View style={{ height: 100 }} />
        </Animated.View>
      </CollapsingProfileHeader>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  blueHeader: {
    height: 135,
    backgroundColor: Colors.primary,
    width: "100%",
  },
  avatarWrapper: {
    alignSelf: "center",
    marginTop: -65,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    zIndex: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 30,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 0,
    gap: 12,
  },
  userInfo: {
    alignItems: "center",
    gap: 8,
    marginTop: 4,
  },
  userName: {
    fontSize: 18,
    lineHeight: 19.8,
    letterSpacing: -0.8,
    color: "#1A1A1A",
  },
  userEmail: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#4D5761",
  },
  retryText: {
    fontSize: 13,
    color: Colors.primary,
    textAlign: "center",
  },
  menuGroup: {
    gap: 8,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: Colors.homeneutral,
    borderRadius: 16,
    height: 52,
    paddingHorizontal: 16,
    gap: 12,
  },
  menuRowDisabled: {
    opacity: 0.6,
  },
  menuRowDestructive: {
    backgroundColor: "#FEF3F2",
    borderWidth: 0,
  },
  menuLabel: {
    flex: 1,
    fontFamily: "Inter-Medium",
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: "#4D5761",
  },
  menuLabelDisabled: {
    color: Colors.neutral300,
  },
  menuLabelDestructive: {
    color: Colors.red500,
  },
  menuRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  comingSoon: {
    fontSize: 13,
    color: Colors.neutral400,
  },
});
