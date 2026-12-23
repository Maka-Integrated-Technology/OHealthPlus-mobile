import {
  GoogleSignin,
  isErrorWithCode,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import { useCallback } from "react";
import { Alert, Platform } from "react-native";
import axios from "axios";
import { GoogleCompleteResult } from "../types/auth";

type GoogleOperation = "signin" | "signup";

interface UseSocialAuthParams {
  googleOAuth: (params: {
    operation: GoogleOperation;
    idToken: string;
  }) => Promise<GoogleCompleteResult>;

  onSession: () => void;
  onMFA: (challengeId: string) => void;
  onContactVerification: (
    challengeId: string,
    resendAfterSeconds: number,
    expiresInSeconds: number,
  ) => void;

  getApiErrorMessage: (error: unknown) => string;
}

export default function useSocialAuth({
  googleOAuth,
  onSession,
  onMFA,
  onContactVerification,
  getApiErrorMessage,
}: UseSocialAuthParams) {
  const handleGoogleAuth = useCallback(
    async (operation: GoogleOperation) => {
      try {
        await GoogleSignin.hasPlayServices();

        const response = await GoogleSignin.signIn();
        const idToken = response.data?.idToken;

        if (!idToken) {
          Alert.alert(
            "Google Sign-In",
            "Google did not return an ID token. Please try again.",
          );
          return;
        }

        const result = await googleOAuth({
          operation,
          idToken,
        });

        switch (result.kind) {
          case "session":
            onSession();
            break;

          case "mfa":
            onMFA(result.challenge.mfa_challenge_id);
            break;

          case "contact":
            onContactVerification(
              result.challenge.challenge_id,
              result.challenge.resend_after_seconds,
              result.challenge.expires_in_seconds,
            );
            break;

          default: {
            const exhaustiveCheck: never = result;
            return exhaustiveCheck;
          }
        }
      } catch (error) {
        console.error("[GoogleAuth] sign-in failed:", error);

        if (isErrorWithCode(error)) {
          switch (error.code) {
            case statusCodes.SIGN_IN_CANCELLED:
              console.warn("[GoogleAuth] user cancelled the sign-in flow");
              return;

            case statusCodes.IN_PROGRESS:
              console.warn("[GoogleAuth] a sign-in flow is already in progress");
              return;

            case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
              Alert.alert(
                "Google Play Services",
                "Google Play Services is unavailable.",
              );
              return;
          }
        }

        // Build a debug-friendly message: message + code for native errors,
        // plus the API message when the backend exchange step failed.
        const apiMessage = getApiErrorMessage(error);
        const nativeCode = isErrorWithCode(error) ? ` (code: ${error.code})` : "";
        const axiosError = axios.isAxiosError(error) ? error : undefined;

        if (__DEV__) {
          console.error("[GoogleAuth] detailed:", {
            apiMessage,
            code: isErrorWithCode(error) ? error.code : undefined,
            isAxios: Boolean(axiosError),
            status: axiosError?.response?.status,
            responseData: axiosError?.response?.data,
            raw: error,
          });
        }

        Alert.alert(
          "Google Sign-In Failed",
          `${apiMessage}${nativeCode}`,
        );
      }
    },
    [googleOAuth, onSession, onMFA, onContactVerification, getApiErrorMessage],
  );

  const handleGoogleSignIn = useCallback(
    () => handleGoogleAuth("signin"),
    [handleGoogleAuth],
  );

  const handleGoogleSignUp = useCallback(
    () => handleGoogleAuth("signup"),
    [handleGoogleAuth],
  );

  const handleAppleAuth = useCallback(() => {
    Alert.alert(
      "Apple Sign-In",
      Platform.OS === "ios"
        ? "Apple Sign-In is not implemented yet."
        : "Apple Sign-In is only available on iOS.",
    );
  }, []);

  return {
    handleGoogleAuth,
    handleGoogleSignIn,
    handleGoogleSignUp,
    handleAppleAuth,
  };
}
