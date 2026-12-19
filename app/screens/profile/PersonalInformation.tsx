import Avatar, { AvatarFallback } from "@/components/Avatar";
import Button from "@/components/Button";
import { BackButton } from "@/components/BackButton";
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
import {
  PersonalInfoValues,
  personalInfoSchema,
} from "@/features/profile/validationSchema";
import { getApiErrorMessage } from "@/utils/apiError";
import { getNameInitials } from "@/utils/avatar";
import { toFormikValidate } from "@/utils/formikZod";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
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

export default function PersonalInformationScreen() {
  const { data: user, isLoading, isError, refetch } = useGetMe();
  const { mutateAsync: updateProfile, isPending } = useUpdateProfile();
  const { mutateAsync: uploadPhoto } = useUploadProfilePhoto();
  const photoUrl = useProfilePhotoUrl();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const initialValues: PersonalInfoValues = {
    first_name: user?.first_name ?? "",
    last_name: user?.last_name ?? "",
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

  if (isError) {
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
        "Please allow photo library access to update your profile photo."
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
      Alert.alert("Unsupported image", "Please choose a JPEG, PNG or WebP image.");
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
          "We couldn't update your profile photo. Please try again."
        )
      );
    }
  };

  const profileImage = photoPreview ?? photoUrl;

  return (
    <Screen style={{ paddingHorizontal: 0 }}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Figma: blue 196px band with a white title and the avatar overlapping it */}
        <View style={styles.band}>
          <View style={styles.bandHeader}>
            <BackButton style={{ marginBottom: 0 }} />
            <Text weight="semibold" style={styles.bandTitle}>
              Personal Information
            </Text>
          </View>
        </View>

        <Formik<PersonalInfoValues>
          initialValues={initialValues}
          enableReinitialize
          validate={toFormikValidate(personalInfoSchema)}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              await updateProfile({
                first_name: values.first_name.trim(),
                last_name: values.last_name.trim(),
              });
              Alert.alert(
                "Profile updated",
                "Your personal information has been saved."
              );
            } catch (err) {
              Alert.alert(
                "Couldn't save",
                getApiErrorMessage(
                  err,
                  "We couldn't reach the server. Please try again."
                )
              );
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ handleSubmit, isSubmitting }) => (
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Profile photo */}
              <View style={styles.photoSection}>
                <View style={styles.avatarWrapper}>
                  <Avatar
                    imageUrl={profileImage}
                    size="5xl"
                    rounded="2xl"
                    accessibilityLabel={`${user?.first_name ?? ""} ${
                      user?.last_name ?? ""
                    }`.trim()}
                  >
                    <AvatarFallback size="5xl" rounded="2xl">
                      {getNameInitials(
                        [user?.first_name, user?.last_name]
                          .filter(Boolean)
                          .join(" ")
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <Pressable
                    style={styles.editPhotoBadge}
                    onPress={handleEditPhoto}
                    disabled={isPending}
                    accessibilityRole="button"
                    accessibilityLabel="Edit profile photo"
                  >
                    {isPending ? (
                      <ActivityIndicator size="small" color="#161A1D" />
                    ) : (
                      <Ionicons name="create-outline" size={20} color="#161A1D" />
                    )}
                  </Pressable>
                </View>
              </View>

              {/* Form */}
              <View style={styles.form}>
                <FormInputField
                  name="first_name"
                  label="First Name"
                  icon="name"
                  placeholder="First Name"
                  autoCapitalize="words"
                  autoComplete="given-name"
                  textContentType="givenName"
                  placeholderTextColor="#9DA4AE"
                />

                <FormInputField
                  name="last_name"
                  label="Last Name"
                  icon="name"
                  placeholder="Last Name"
                  autoCapitalize="words"
                  autoComplete="family-name"
                  textContentType="familyName"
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

              {/* Save button */}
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
    paddingTop: 12,
  },
  bandHeader: { flexDirection: "row", alignItems: "center", gap: 12, paddingTop: 8 },
  bandTitle: { fontSize: 18, lineHeight: 19.8, letterSpacing: -0.8, color: "white" },
  scrollContent: {
    paddingTop: 0,
    paddingBottom: 40,
    paddingHorizontal: 16,
    gap: 16,
  },
  photoSection: {
    alignItems: "center",
    marginTop: -80,
    marginBottom: 8,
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
  photoHint: {
    fontSize: 13,
    color: Colors.neutral400,
  },
  form: {
    gap: 24,
  },
  buttonWrapper: {
    marginTop: 8,
    gap: 8,
  },
  unavailableNote: {
    fontSize: 13,
    lineHeight: 18,
    color: Colors.neutral400,
    textAlign: "center",
  },
});
