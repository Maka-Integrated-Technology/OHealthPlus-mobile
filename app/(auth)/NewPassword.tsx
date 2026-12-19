import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import { FormInputField } from "@/components/forms";
import { Text } from "@/components/Text";
import Colors from "@/constants/Colors";
import { ROUTES } from "@/constants/routes";
import { useResetPassword } from "@/features/auth/hooks/useAuth";
import {
  NewPasswordValues,
  newPasswordSchema,
} from "@/features/auth/validationSchema";
import { getApiErrorCode, getApiErrorMessage } from "@/utils/apiError";
import { toFormikValidate } from "@/utils/formikZod";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Formik } from "formik";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const initialValues: NewPasswordValues = {
  code: "",
  password: "",
  confirmPassword: "",
};

export default function NewPasswordScreen() {
  const router = useRouter();
  // The recovery email's link carries only the challenge handle; the 6-digit
  // code is typed from the same email.
  const { challengeId } = useLocalSearchParams<{ challengeId?: string }>();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const { mutateAsync: resetPassword } = useResetPassword();

  return (
    <SafeAreaView style={styles.flex}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <BackButton onPress={() => router.back()} />

          <View style={styles.header}>
            <Text weight="semibold" style={styles.title}>
              New Password
            </Text>
            <Text style={styles.subtitle}>
              Enter your new password to successfully reset it.
            </Text>
          </View>

          <Formik
            initialValues={initialValues}
            validate={toFormikValidate(newPasswordSchema)}
            onSubmit={async (values, { setSubmitting }) => {
              setServerError(null);
              try {
                if (!challengeId) {
                  setServerError(
                    "This reset link is incomplete. Please open the link from your email again.",
                  );
                  return;
                }
                await resetPassword({
                  challenge_id: challengeId,
                  code: values.code,
                  newPassword: values.password,
                });
                router.push(ROUTES.PASSWORD_SUCCESS);
              } catch (err) {
                const errorCode = getApiErrorCode(err);
                if (errorCode === "AUTH_CHALLENGE_CODE_INVALID") {
                  setServerError(
                    "That code is incorrect. Check your email and try again.",
                  );
                } else if (
                  errorCode &&
                  [
                    "AUTH_CHALLENGE_INVALID",
                    "AUTH_CHALLENGE_EXPIRED",
                    "AUTH_CHALLENGE_CONSUMED",
                    "AUTH_CHALLENGE_SUPERSEDED",
                    "AUTH_CHALLENGE_ATTEMPTS_EXHAUSTED",
                  ].includes(errorCode)
                ) {
                  setServerError(
                    "This reset link is no longer valid. Please request a new one.",
                  );
                } else {
                  setServerError(getApiErrorMessage(err));
                }
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ handleSubmit, isSubmitting }) => (
              <View style={styles.form}>
                <FormInputField
                  name="code"
                  placeholder="6-digit code from your email"
                  keyboardType="number-pad"
                  maxLength={6}
                  autoComplete="one-time-code"
                  placeholderTextColor="#9DA4AE"
                />

                <FormInputField
                  name="password"
                  icon="password"
                  placeholder="Enter password"
                  secureTextEntry={!showPassword}
                  placeholderTextColor="#9DA4AE"
                  rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
                  onRightIconPress={() => setShowPassword((v) => !v)}
                />

                <FormInputField
                  name="confirmPassword"
                  icon="password"
                  placeholder="Re-enter password"
                  secureTextEntry={!showConfirm}
                  placeholderTextColor="#9DA4AE"
                  rightIcon={showConfirm ? "eye-off-outline" : "eye-outline"}
                  onRightIconPress={() => setShowConfirm((v) => !v)}
                />

                {serverError ? (
                  <Text style={styles.errorText}>{serverError}</Text>
                ) : null}

                <Button
                  onPress={() => handleSubmit()}
                  isLoading={isSubmitting}
                  loadingText="Resetting…"
                  size="lg"
                  arrowRight
                >
                  Reset Password
                </Button>
              </View>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.white },
  container: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 40,
  },
  header: { marginBlock: 12 },
  title: {
    fontSize: 26,
    fontWeight: "600",
    color: Colors.black100,
    marginBottom: 8,
    letterSpacing: -0.8,
    lineHeight: 28.6,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "400",
    color: Colors.black80,
    lineHeight: 16.8,
    letterSpacing: -0.5,
  },
  form: { gap: 12, marginTop: 11 },
  errorText: { fontSize: 13, color: Colors.red500, marginTop: -4 },
});
