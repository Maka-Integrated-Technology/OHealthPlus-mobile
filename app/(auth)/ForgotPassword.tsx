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
  const { mutateAsync: forgotPassword } = useForgotPassword();

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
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

          <Formik
            initialValues={initialValues}
            validate={toFormikValidate(forgotPasswordSchema)}
            onSubmit={async (values, { setSubmitting }) => {
              setServerError(null);
              try {
                await forgotPassword({ email: values.email });
                router.toEmailVerification({
                  email: values.email,
                  mode: "reset",
                });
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
                  loadingText="Sending Code…"
                  size="lg"
                  arrowRight
                >
                  Send Code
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
  // flex: { flex: 1 },
  // container: {
  //   flexGrow: 1,
  //   // paddingHorizontal: 16,
  //   paddingTop: 12,
  //   paddingBottom: 40,
  // },
  container: { flex: 1, backgroundColor: Colors.white },
  scrollContent: { padding: 16 },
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
