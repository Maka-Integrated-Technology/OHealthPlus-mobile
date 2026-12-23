import { queryClient } from "@/config/queryClient";
import AuthService from "@/features/auth/services/auth";
import type {
  AuthSession,
  ChangePasswordPayload,
  ForgotPasswordRequest,
  GoogleCompleteResult,
  LoginRequest,
  RefreshTokenResponse,
  ResendChallengeRequest,
  ResetPasswordRequest,
  SignupInput,
  UpdateProfilePayload,
  VerifyChallengeRequest,
} from "@/features/auth/types/auth";
import { QUERY_KEYS } from "@/utils/queryKeys";
import {
  clearAuthStorage,
  getRefreshToken,
  getSessionId,
  saveRefreshToken,
  saveSessionExpiresAt,
  saveSessionId,
  saveToken,
  saveUser,
} from "@/utils/secureStorage";
import { useMutation, useQuery } from "@tanstack/react-query";

async function persistAuthSession(session: AuthSession) {
  const tasks: Promise<void>[] = [];

  if (session.access_token) tasks.push(saveToken(session.access_token));
  if (session.refresh_token)
    tasks.push(saveRefreshToken(session.refresh_token));
  if (session.user)
    tasks.push(saveUser(session.user as unknown as Record<string, unknown>));
  if (session.session_id) tasks.push(saveSessionId(session.session_id));
  if (session.session_expires_at)
    tasks.push(saveSessionExpiresAt(String(session.session_expires_at)));

  await Promise.all(tasks);
}

/**
 * Signup is two steps: fetch the legal versions the server currently
 * requires, then submit them with the form. Fetching at submit time (not at
 * screen load) means a version change between render and tap cannot make the
 * request stale. No session exists afterwards; verification issues it.
 */
export function useSignup() {
  return useMutation({
    mutationFn: async (data: SignupInput) => {
      const bootstrap = await AuthService.getRegistrationBootstrap();
      return AuthService.signup({
        ...data,
        intent: "patient",
        accepted_terms_version: bootstrap.terms.version,
        accepted_privacy_version: bootstrap.privacy.version,
      });
    },
  });
}

/** Password accepted: returns the login-code challenge, never a session. */
export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginRequest) => AuthService.login(data),
  });
}

/** Completes login: a session (persisted here) or an MFA challenge. */
export function useVerifyLogin() {
  return useMutation({
    mutationFn: (data: VerifyChallengeRequest) => AuthService.verifyLogin(data),
    onSuccess: async (result) => {
      if (result.kind === "session") {
        await persistAuthSession(result.session);
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.me });
      }
    },
  });
}

export function useResendLogin() {
  return useMutation({
    mutationFn: (data: ResendChallengeRequest) => AuthService.resendLogin(data),
  });
}

export function useVerifyMfaLogin() {
  return useMutation({
    mutationFn: (data: VerifyChallengeRequest) =>
      AuthService.verifyMfaLogin(data),
    onSuccess: async (session) => {
      await persistAuthSession(session);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.me });
    },
  });
}

/**
 * Google OAuth, matching the backend's two-step transaction flow.
 *
 * Step 1 starts a single-use transaction on the server; step 2 completes it
 * with the ID token the native Google SDK issues. Depending on the account
 * state the server may answer step 2 with a session, an MFA challenge, or —
 * for an unverified email — a contact-verification challenge that is then
 * completed through the normal signup verification route.
 *
 * `audience` is the client ID the native SDK was configured with
 * (`EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`); the server only accepts audiences it
 * has registered for the "web" consumer, so that value is hardcoded here.
 */
export function useGoogleOAuth() {
  return useMutation({
    mutationFn: async ({
      operation,
      idToken,
    }: {
      operation: "signin" | "signup";
      idToken: string;
    }): Promise<GoogleCompleteResult> => {
      // Backend allow-lists only the web client ID for the "web" consumer
      // (verified against staging: iOS client ID → 401 OAUTH_TRANSACTION_INVALID).
      // The SDK must therefore issue tokens audienced to the web client too —
      // see config/googleSignIn.ts.
      const audience = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
      if (!audience) {
        throw new Error(
          "Google Sign-In is not configured: EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID is missing.",
        );
      }

      const transaction =
        operation === "signin"
          ? await AuthService.startGoogleTransaction({
              operation: "signin",
              consumer: "web",
              audience,
            })
          : (async () => {
              // Signup must echo the legal versions the server currently
              // requires — fetched at submit time so they cannot be stale.
              const bootstrap = await AuthService.getRegistrationBootstrap();
              return AuthService.startGoogleTransaction({
                operation: "signup",
                consumer: "web",
                audience,
                intent: "patient",
                accepted_terms_version: bootstrap.terms.version,
                accepted_privacy_version: bootstrap.privacy.version,
              });
            })();

      const txn = await transaction;
      const result = await AuthService.completeGoogleOAuth({
        transaction_id: txn.transaction_id,
        transaction_token: txn.transaction_token,
        id_token: idToken,
      });

      if (result.kind === "session") {
        await persistAuthSession(result.session);
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.me });
      }
      return result;
    },
  });
}

export function useRefreshToken() {
  return useMutation({
    mutationFn: async () => {
      const refresh_token = await getRefreshToken();
      if (!refresh_token) throw new Error("No refresh token stored");
      return AuthService.refreshToken({ refresh_token });
    },
    onSuccess: async (data: RefreshTokenResponse) => {
      await Promise.all([
        saveToken(data.access_token),
        saveRefreshToken(data.refresh_token),
      ]);
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: ForgotPasswordRequest) =>
      AuthService.forgotPassword(data),
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (data: ResetPasswordRequest) => AuthService.resetPassword(data),
  });
}

export function useVerifySignup() {
  return useMutation({
    mutationFn: (data: VerifyChallengeRequest) =>
      AuthService.verifySignup(data),
    onSuccess: async (session) => {
      await persistAuthSession(session);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.me });
    },
  });
}

/** Returns the replacement challenge; callers must adopt its new handle. */
export function useResendVerification() {
  return useMutation({
    mutationFn: (data: ResendChallengeRequest) =>
      AuthService.resendVerification(data),
  });
}

export function useGetMe() {
  return useQuery({
    queryKey: QUERY_KEYS.auth.me,
    queryFn: ({ signal }) => AuthService.getMe({ signal }),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateProfile() {
  return useMutation({
    mutationFn: (data: UpdateProfilePayload) => AuthService.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.me });
    },
  });
}

/**
 * Authenticated change-password.
 *
 * Side-effect warning: the backend revokes every active session for the
 * user on success. Callers must treat a successful response like a forced
 * logout — clear local auth storage and redirect to sign-in.
 */
export function useChangePassword() {
  return useMutation({
    mutationFn: (data: ChangePasswordPayload) =>
      AuthService.changePassword(data),
  });
}

export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      // The server resolves the session owner from the access token; the
      // body only needs to name which session to revoke.
      const session_id = await getSessionId();
      if (session_id) {
        await AuthService.logout({ session_id });
      }
    },
    onSettled: async () => {
      await clearAuthStorage();
      queryClient.removeQueries({ queryKey: QUERY_KEYS.auth.me });
    },
  });
}

/**
 * The photo lives behind a signed URL that expires after five minutes, so it
 * is fetched on demand and refreshed before that. `null` means no photo.
 */
export function useProfilePhotoUrl() {
  const query = useQuery({
    queryKey: QUERY_KEYS.auth.profilePhoto,
    queryFn: async () => (await AuthService.getProfilePhoto())?.url ?? null,
    retry: false,
    staleTime: 4 * 60 * 1000,
  });
  return query.data ?? null;
}

export function useUploadProfilePhoto() {
  return useMutation({
    mutationFn: (photo: { uri: string; mimeType: string }) =>
      AuthService.uploadProfilePhoto(photo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.profilePhoto });
    },
  });
}
