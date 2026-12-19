import { BackButton } from "@/components/BackButton";
import Button from "@/components/Button";
import { Text } from "@/components/Text";
import { useAppRouter } from "@/config/route";
import Colors from "@/constants/Colors";
import {
  useResendLogin,
  useResendVerification,
  useVerifyLogin,
  useVerifyMfaLogin,
  useVerifySignup,
} from "@/features/auth/hooks/useAuth";
import { otpCodeSchema } from "@/features/auth/validationSchema";
import {
  getApiErrorCode,
  getApiErrorMessage,
  getRetryAfterSeconds,
} from "@/utils/apiError";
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

/** Used when the server does not say how long to wait before a resend. */
const DEFAULT_RESEND_SECONDS = 60;

/**
 * signup — verify the email after creating an account
 * login  — verify the emailed code after the password was accepted
 * mfa    — authenticator-app code, when the account has MFA enabled
 */
type Mode = "signup" | "login" | "mfa";

/** Codes that mean this challenge can never succeed: the person must start over. */
const RESTART_CODES = new Set([
  "AUTH_CHALLENGE_INVALID",
  "AUTH_CHALLENGE_EXPIRED",
  "AUTH_CHALLENGE_CONSUMED",
  "AUTH_CHALLENGE_ATTEMPTS_EXHAUSTED",
]);

function parseMode(raw: string | undefined): Mode {
  return raw === "login" || raw === "mfa" ? raw : "signup";
}

export default function VerificationScreen() {
  const router = useAppRouter();
  const {
    email,
    mode: rawMode,
    challengeId,
    resendAfterSeconds,
  } = useLocalSearchParams<{
    email: string;
    mode?: string;
    challengeId?: string;
    resendAfterSeconds?: string;
  }>();

  // Local state: an MFA step replaces a login step on this same screen, and a
  // resend replaces the challenge handle with a new one.
  const [mode, setMode] = useState<Mode>(parseMode(rawMode));
  const [handle, setHandle] = useState<string | null>(challengeId ?? null);

  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [error, setError] = useState("");
  const [needsRestart, setNeedsRestart] = useState(false);
  const [focused, setFocused] = useState<number | null>(null);
  const [resendTimer, setResendTimer] = useState(
    Number(resendAfterSeconds) > 0
      ? Number(resendAfterSeconds)
      : DEFAULT_RESEND_SECONDS,
  );
  const inputs = useRef<(TextInputInstance | null)[]>([]);

  const { mutateAsync: verifySignup, isPending: isVerifyingSignup } =
    useVerifySignup();
  const { mutateAsync: verifyLogin, isPending: isVerifyingLogin } =
    useVerifyLogin();
  const { mutateAsync: verifyMfa, isPending: isVerifyingMfa } =
    useVerifyMfaLogin();
  const isVerifying = isVerifyingSignup || isVerifyingLogin || isVerifyingMfa;
  const { mutateAsync: resendVerification } = useResendVerification();
  const { mutateAsync: resendLogin } = useResendLogin();

  // Countdown timer for resend
  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  const clearCode = () => {
    setCode(Array(CODE_LENGTH).fill(""));
    inputs.current[0]?.focus();
  };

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

  /** Where "Start over" goes: back to the form that created the challenge. */
  const restart = () => {
    if (mode === "signup") router.toSignUp();
    else router.toSignIn();
  };

  /**
   * Routes a failed attempt on the server's stable `error_code`, never on the
   * message text. A wrong digit keeps the handle; a dead challenge cannot be
   * retried; a superseded handle is replaced by asking for a new code.
   */
  const handleChallengeError = (err: unknown) => {
    const errorCode = getApiErrorCode(err);
    setError(getApiErrorMessage(err));

    if (errorCode && RESTART_CODES.has(errorCode)) {
      setNeedsRestart(true);
      setError(
        errorCode === "AUTH_CHALLENGE_ATTEMPTS_EXHAUSTED"
          ? "Too many incorrect attempts. Please start again."
          : "This code is no longer valid. Please start again.",
      );
      return;
    }
    if (errorCode === "AUTH_CHALLENGE_SUPERSEDED") {
      setError("A newer code was sent. Tap Resend Code to get the latest one.");
      setResendTimer(0);
      return;
    }
    const retryAfter = getRetryAfterSeconds(err);
    if (retryAfter) setResendTimer(retryAfter);
  };

  const handleVerify = async () => {
    if (needsRestart) {
      restart();
      return;
    }
    const fullCode = code.join("");
    const result = otpCodeSchema.safeParse({ code: fullCode });
    if (!result.success) {
      setError(
        result.error.issues[0]?.message ??
          "Please enter the complete 6-digit code",
      );
      return;
    }
    setError("");

    try {
      if (!handle) {
        setNeedsRestart(true);
        setError("This verification has expired. Please start again.");
        return;
      }

      if (mode === "signup") {
        await verifySignup({ challenge_id: handle, code: fullCode });
        router.toHome();
      } else if (mode === "login") {
        const outcome = await verifyLogin({
          challenge_id: handle,
          code: fullCode,
        });
        if (outcome.kind === "mfa") {
          // Account has MFA: the same screen now asks for the authenticator code.
          setMode("mfa");
          setHandle(outcome.challenge.mfa_challenge_id);
          clearCode();
          return;
        }
        router.toHome();
      } else {
        await verifyMfa({ challenge_id: handle, code: fullCode });
        router.toHome();
      }
    } catch (err) {
      handleChallengeError(err);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0 || mode === "mfa") return;
    setError("");
    try {
      if (!handle) {
        setNeedsRestart(true);
        setError("This verification has expired. Please start again.");
        return;
      }
      // Every successful resend returns the handle to use from now on.
      const next =
        mode === "login"
          ? await resendLogin({ challenge_id: handle })
          : await resendVerification({ challenge_id: handle });
      setHandle(next.challenge_id);
      setResendTimer(next.resend_after_seconds || DEFAULT_RESEND_SECONDS);
      clearCode();
    } catch (err) {
      handleChallengeError(err);
    }
  };

  const maskedEmail = email
    ? email.replace(
        /(.{2})(.*)(@.*)/,
        (_, a, b, c) => a + "*".repeat(Math.min(b.length, 4)) + c,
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
              {mode === "mfa"
                ? "Enter the 6-digit code from your authenticator app."
                : maskedEmail
                  ? `Enter the 6-digit code we sent to ${maskedEmail}.`
                  : "Enter the verification code sent via email to your mail."}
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
            {needsRestart ? "Start over" : "Verify"}
          </Button>

          {mode === "mfa" || needsRestart ? null : (
            <View style={styles.resendRow}>
              <Text style={styles.resendLabel}>No Code Received?</Text>
              <TouchableOpacity
                onPress={handleResend}
                disabled={resendTimer > 0}
              >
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
  errorText: {
    fontSize: 14,
    lineHeight: 16.8,
    letterSpacing: -0.5,
    color: Colors.red500,
    marginBottom: 8,
  },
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
