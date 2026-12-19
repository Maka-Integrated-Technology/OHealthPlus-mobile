import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import { FormInputField } from "@/components/forms";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import { useForgotPassword } from "@/features/auth/hooks/useAuth";
import {
  ForgotPasswordValues,
  forgotPasswordSchema,
} from "@/features/auth/validationSchema";
import { getApiErrorMessage } from "@/utils/apiError";
import { toFormikValidate } from "@/utils/formikZod";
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

const initialValues: ForgotPasswordValues = { email: "" };

export default function ForgotPasswordScreen() {
  const router = useAppRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const { mutateAsync: forgotPassword } = useForgotPassword();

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
              Forgot Password?
            </Text>
            <Text style={styles.subtitle}>
              Enter the email address linked to your OHealth+ account.
            </Text>
          </View>

          {sentTo ? (
            <View style={styles.form}>
              <Text style={styles.subtitle}>
                If an account exists for {sentTo}, we have emailed a reset link
                and a 6-digit code. Open the link on this device to choose a new
                password.
              </Text>
              <Button onPress={() => router.toSignIn()} size="lg" arrowRight>
                Back to Sign In
              </Button>
            </View>
          ) : null}

          {sentTo ? null : (
            <Formik
              initialValues={initialValues}
              validate={toFormikValidate(forgotPasswordSchema)}
              onSubmit={async (values, { setSubmitting }) => {
                setServerError(null);
                try {
                  // The server answers the same for known and unknown emails and
                  // returns no handle: it is only delivered in the emailed link.
                  await forgotPassword({ email: values.email.trim() });
                  setSentTo(values.email.trim());
                } catch (err) {
                  setServerError(getApiErrorMessage(err));
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ handleSubmit, isSubmitting }) => (
                <View style={styles.form}>
                  <FormInputField
                    name="email"
                    icon="email"
                    placeholder="Email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    placeholderTextColor="#9DA4AE"
                  />

                  {serverError ? (
                    <Text style={styles.errorText}>{serverError}</Text>
                  ) : null}

                  <Button
                    onPress={() => handleSubmit()}
                    isLoading={isSubmitting}
                    loadingText="Sending…"
                    size="lg"
                    arrowRight
                  >
                    Send Reset Link
                  </Button>
                </View>
              )}
            </Formik>
          )}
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
  form: { gap: 16, marginTop: 11 },
  errorText: { fontSize: 13, color: Colors.red500, marginTop: -4 },
});
