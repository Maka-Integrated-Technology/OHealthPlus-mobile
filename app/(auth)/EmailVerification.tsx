import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import { ROUTES } from "@/constants/routes";
import {
  useForgotPassword,
  useResendVerification,
  useVerifySignup,
} from "@/features/auth/hooks/useAuth";
import { otpCodeSchema } from "@/features/auth/validationSchema";
import { getApiErrorMessage } from "@/utils/apiError";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  type TextInputInstance,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/**
 * CODE_LENGTH must match the regex in otpCodeSchema: /^\d{6}$/
 */
const CODE_LENGTH = 6;

type Mode = "signup" | "reset";

export default function VerificationScreen() {
  const router = useAppRouter();
  const { email, mode: rawMode } = useLocalSearchParams<{
    email: string;
    mode?: string;
  }>();

  // Default to "signup" if the mode param is missing/invalid
  const mode: Mode = rawMode === "reset" ? "reset" : "signup";

  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [error, setError] = useState("");
  const [focused, setFocused] = useState<number | null>(null);
  const [resendTimer, setResendTimer] = useState(120);
  const inputs = useRef<(TextInputInstance | null)[]>([]);

  const { mutateAsync: verifySignup, isPending: isVerifying } =
    useVerifySignup();
  const { mutateAsync: resendVerification } = useResendVerification();
  const { mutateAsync: forgotPassword } = useForgotPassword();

  // Countdown timer for resend
  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/[^0-9]/g, "").slice(-1);
    const updated = [...code];
    updated[index] = digit;
    setCode(updated);
    setError("");
    if (digit && index < CODE_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
    if (!digit && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const fullCode = code.join("");
    const result = otpCodeSchema.safeParse({ code: fullCode });
    if (!result.success) {
      setError(
        result.error.issues[0]?.message ?? "Please enter the complete 6-digit code"
      );
      return;
    }
    setError("");

    try {
      if (mode === "reset") {
        // For password reset: the OTP is the reset token.
        // Pass it directly to the NewPassword screen.
        router.toNewPassword({ token: fullCode, email: email ?? "" });
      } else {
        // For signup: verify email ownership then go to the app.
        await verifySignup({ email: email ?? "", code: fullCode });
        router.toHome();
      }
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    setError("");
    try {
      if (mode === "reset") {
        // Re-trigger the forgot-password email
        await forgotPassword({ email: email ?? "" });
      } else {
        // Re-send the signup verification email
        await resendVerification(email ?? "");
      }
      setResendTimer(120);
      setCode(Array(CODE_LENGTH).fill(""));
      inputs.current[0]?.focus();
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  };

  const maskedEmail = email
    ? email.replace(
        /(.{2})(.*)(@.*)/,
        (_, a, b, c) => a + "*".repeat(Math.min(b.length, 4)) + c
      )
    : "";

  return (
    <SafeAreaView style={styles.flex}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
        <BackButton onPress={() => router.back()} />

        <View style={styles.header}>
          <Text weight="semibold" style={styles.title}>
            Enter Verification Code
          </Text>
          <Text style={styles.subtitle}>
            Enter the verification code sent via email to your mail.
          </Text>
        </View>

        <View style={styles.codeRow}>
          {code.map((digit, i) => (
            <TextInput
              key={i}
              ref={(el) => {
                inputs.current[i] = el;
              }}
              placeholder="-"
              placeholderTextColor="#A1A1AA"
              onFocus={() => setFocused(i)}
              onBlur={() => setFocused((f) => (f === i ? null : f))}
              style={[
                styles.codeBox,
                focused === i ? styles.codeBoxFocused : null,
                error ? styles.codeBoxError : null,
              ]}
              value={digit}
              onChangeText={(text) => handleChange(text, i)}
              onKeyPress={(e) => handleKeyPress(e, i)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Button
          onPress={handleVerify}
          isLoading={isVerifying}
          loadingText="Verifying…"
          style={styles.button}
          size="lg"
          arrowRight
        >
          Verify
        </Button>

        <View style={styles.resendRow}>
          <Text style={styles.resendLabel}>No Code Received?</Text>
          <TouchableOpacity onPress={handleResend} disabled={resendTimer > 0}>
            <Text
              style={[
                styles.resendText,
                resendTimer > 0 && styles.resendDisabled,
              ]}
            >
              {resendTimer > 0 ? `${resendTimer}s` : "Resend Code"}
            </Text>
          </TouchableOpacity>
        </View>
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
  codeRow: {
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    marginBottom: 16,
    marginTop: 11,
  },
  codeBox: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: Colors.neutral200,
    backgroundColor: Colors.neutral50,
    textAlign: "center",
    textAlignVertical: "center",
    fontFamily: "Inter-SemiBold",
    fontSize: 20,
    color: "#1A1A1A",
    lineHeight: 24,
    letterSpacing: -0.8,
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  codeBoxFocused: {
    borderColor: Colors.primary,
    borderWidth: 1,
  },
  codeBoxError: {
    borderColor: Colors.red500,
  },
  errorText: { fontSize: 14, lineHeight: 16.8, letterSpacing: -0.5, color: Colors.red500, marginBottom: 8 },
  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    marginTop: 16,
  },
  resendLabel: {
    fontFamily: "Inter-Regular",
    fontSize: 14,
    color: "#6C737F",
    lineHeight: 16.8,
    letterSpacing: -0.5,
    textAlign: "center",
  },
  resendText: {
    fontFamily: "Inter-Regular",
    fontSize: 14,
    color: Colors.primary,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    textAlign: "center",
  },
  resendDisabled: { color: "#6C737F" },
  button: {},
});
