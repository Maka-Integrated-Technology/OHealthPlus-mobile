import Avatar, { AvatarFallback } from "@/components/Avatar";
import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import DetailHeader from "@/components/DetailHeader";
import { FormInputField } from "@/components/forms";
import Screen from "@/components/Screen";
import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import {
  useGetMe,
  useProfilePhotoUrl,
  useUpdateProfile,
  useUploadProfilePhoto,
} from "@/features/auth/hooks/useAuth";
import { splitFullName } from "@/features/auth/validationSchema";
import {
  PersonalInfoValues,
  personalInfoSchema,
} from "@/features/profile/validationSchema";
import { getApiErrorMessage } from "@/utils/apiError";
import { getNameInitials } from "@/utils/avatar";
import { toFormikValidate } from "@/utils/formikZod";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { StatusBar } from "expo-status-bar";
import { Formik } from "formik";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export default function PersonalInformationScreen() {
  const { data: user, isLoading, isError, refetch } = useGetMe();
  const { mutateAsync: updateProfile, isPending } = useUpdateProfile();
  const { mutateAsync: uploadPhoto, isPending: isUploading } =
    useUploadProfilePhoto();
  const photoUrl = useProfilePhotoUrl();
  const insets = useSafeAreaInsets();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const fullName = [user?.first_name, user?.last_name]
    .filter(Boolean)
    .join(" ")
    .trim();

  const initialValues: PersonalInfoValues = {
    full_name: fullName,
    email: user?.email ?? "",
  };

  if (isLoading) {
    return (
      <Screen>
        <DetailHeader title="Personal Information" />
        <View style={styles.center}>
          <ActivityIndicator color={Colors.primary} />
        </View>
      </Screen>
    );
  }

  if (isError && !user) {
    return (
      <Screen>
        <DetailHeader title="Personal Information" />
        <View style={styles.center}>
          <Text weight="regular" style={styles.errorText}>
            Failed to load profile.
          </Text>
          <Text
            weight="medium"
            style={styles.retryText}
            onPress={() => refetch()}
          >
            Tap to retry
          </Text>
        </View>
      </Screen>
    );
  }

  const handleEditPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        "Photo access needed",
        "Please allow photo library access to update your profile photo.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      mediaTypes: ["images"],
      quality: 0.6,
    });

    if (result.canceled) return;

    const asset = result.assets[0];
    if (!asset?.uri) {
      Alert.alert("Photo update failed", "Please choose another image.");
      return;
    }

    // The server accepts JPEG, PNG or WebP as a multipart file, up to 5 MB.
    const mimeType = asset.mimeType ?? "image/jpeg";
    if (!["image/jpeg", "image/png", "image/webp"].includes(mimeType)) {
      Alert.alert(
        "Unsupported image",
        "Please choose a JPEG, PNG or WebP image.",
      );
      return;
    }

    if (asset.fileSize && asset.fileSize > MAX_PHOTO_BYTES) {
      Alert.alert("Image too large", "Please choose an image under 5 MB.");
      return;
    }

    try {
      setPhotoPreview(asset.uri);
      await uploadPhoto({ uri: asset.uri, mimeType });
      Alert.alert("Photo updated", "Your profile photo has been saved.");
    } catch (err) {
      setPhotoPreview(null);
      Alert.alert(
        "Couldn't save photo",
        getApiErrorMessage(
          err,
          "We couldn't update your profile photo. Please try again.",
        ),
      );
    }
  };

  const profileImage = photoPreview ?? photoUrl;

  return (
    <Screen style={{ paddingHorizontal: 0 }}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Fixed: blue band running up behind the status bar */}
        <View
          style={[
            styles.band,
            { marginTop: -insets.top, paddingTop: insets.top + 12 },
          ]}
        >
          <View style={styles.bandHeader}>
            <BackButton style={{ marginBottom: 0 }} />
            <Text weight="semibold" style={styles.bandTitle}>
              Personal Information
            </Text>
          </View>
        </View>

        {/* Fixed: profile photo overlapping the band */}
        <View style={styles.photoSection}>
          <View style={styles.avatarWrapper}>
            <Avatar
              imageUrl={profileImage}
              size="5xl"
              rounded="2xl"
              accessibilityLabel={fullName}
            >
              <AvatarFallback size="5xl" rounded="2xl">
                {getNameInitials(fullName)}
              </AvatarFallback>
            </Avatar>
            <Pressable
              style={styles.editPhotoBadge}
              onPress={handleEditPhoto}
              disabled={isUploading}
              accessibilityRole="button"
              accessibilityLabel="Edit profile photo"
            >
              {isUploading ? (
                <ActivityIndicator size="small" color="#161A1D" />
              ) : (
                <Ionicons name="create-outline" size={20} color="#161A1D" />
              )}
            </Pressable>
          </View>
        </View>

        <Formik<PersonalInfoValues>
          initialValues={initialValues}
          enableReinitialize
          validate={toFormikValidate(personalInfoSchema)}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              const parts = splitFullName(values.full_name);
              if (!parts) {
                Alert.alert(
                  "Update name",
                  "Please enter your first and last name.",
                );
                return;
              }
              await updateProfile({
                first_name: parts.first_name,
                last_name: parts.last_name,
              });
              Alert.alert(
                "Profile updated",
                "Your personal information has been saved.",
              );
            } catch (err) {
              Alert.alert(
                "Couldn't save",
                getApiErrorMessage(
                  err,
                  "We couldn't reach the server. Please try again.",
                ),
              );
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ handleSubmit, isSubmitting }) => (
            <ScrollView
              style={styles.flex}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.form}>
                <FormInputField
                  name="full_name"
                  label="Full Name"
                  icon="name"
                  placeholder="Full Name"
                  autoCapitalize="words"
                  placeholderTextColor="#9DA4AE"
                />

                <FormInputField
                  name="email"
                  label="Email Address"
                  icon="email"
                  placeholder="Email Address"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={false}
                  placeholderTextColor="#9DA4AE"
                />
              </View>

              <View style={styles.buttonWrapper}>
                <Button
                  onPress={() => handleSubmit()}
                  isLoading={isPending || isSubmitting}
                  loadingText="Saving…"
                  size="lg"
                >
                  Save Changes
                </Button>
              </View>
            </ScrollView>
          )}
        </Formik>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  errorText: {
    fontSize: 14,
    color: Colors.neutral,
    textAlign: "center",
  },
  retryText: {
    fontSize: 14,
    color: Colors.primary,
  },
  band: {
    height: 196,
    backgroundColor: Colors.primary,
    paddingHorizontal: 16,
  },
  bandHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingTop: 8,
  },
  bandTitle: {
    fontSize: 18,
    lineHeight: 19.8,
    letterSpacing: -0.8,
    color: "white",
  },
  photoSection: {
    alignItems: "center",
    marginTop: -60,
    marginBottom: 16,
  },
  avatarWrapper: {
    position: "relative",
  },
  editPhotoBadge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    borderTopLeftRadius: 16,
    borderBottomRightRadius: 24,
    backgroundColor: "#EFEFEF",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: 16,
    gap: 16,
  },
  form: {
    gap: 24,
  },
  buttonWrapper: {
    marginTop: 8,
  },
});
