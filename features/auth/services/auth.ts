import { axiosPublic, axiosPrivate } from "@/config/axios";
import { isAxiosError } from "axios";
import type {
  AccountContext,
  ApiResponse,
  AuthChallenge,
  AuthMeResponse,
  AuthSession,
  AuthUser,
  ChangePasswordPayload,
  CompleteGoogleOAuthRequest,
  ForgotPasswordRequest,
  GoogleCompleteResult,
  GoogleOAuthTransaction,
  GoogleSignInTransactionRequest,
  GoogleSignupTransactionRequest,
  LoginRequest,
  LoginVerifyResult,
  LogoutRequest,
  MfaChallenge,
  OAuthContactChallenge,
  ProfilePhotoDownload,
  RefreshTokenRequest,
  RefreshTokenResponse,
  RegistrationBootstrap,
  RegistrationPending,
  ResendChallengeRequest,
  ResetPasswordRequest,
  SessionResponse,
  SignupRequest,
  UpdateProfilePayload,
  VerifyChallengeRequest,
} from "@/features/auth/types/auth";
import {
  toAuthSession,
  toAuthUser,
} from "@/features/auth/utils/accountContext";
import { isOAuthContactChallenge } from "@/features/auth/utils/oauth";
import { unwrapApiData } from "@/utils/apiResponse";

/** The server answers a login-code check with a session or an MFA challenge. */
function isSessionResponse(
  data: SessionResponse | MfaChallenge | OAuthContactChallenge,
): data is SessionResponse {
  return "access_token" in data;
}

class AuthService {
  /** Current legal versions and the intents signup accepts. */
  static getRegistrationBootstrap =
    async (): Promise<RegistrationBootstrap> => {
      const response = await axiosPublic.get<
        ApiResponse<RegistrationBootstrap>
      >("/auth/registration/bootstrap");
      return unwrapApiData(response.data);
    };

  /**
   * Starts signup. No session is issued: the account stays pending until the
   * emailed code is verified against the returned challenge.
   */
  static signup = async (data: SignupRequest): Promise<RegistrationPending> => {
    const response = await axiosPublic.post<ApiResponse<RegistrationPending>>(
      "/auth/signup",
      data,
    );
    return unwrapApiData(response.data);
  };

  static verifySignup = async (
    data: VerifyChallengeRequest,
  ): Promise<AuthSession> => {
    const response = await axiosPublic.post<ApiResponse<SessionResponse>>(
      "/auth/verify",
      data,
    );
    return toAuthSession(unwrapApiData(response.data));
  };

  /** Returns the replacement challenge; the old handle is superseded. */
  static resendVerification = async (
    data: ResendChallengeRequest,
  ): Promise<AuthChallenge> => {
    const response = await axiosPublic.post<ApiResponse<AuthChallenge>>(
      "/auth/verify/resend",
      data,
    );
    return unwrapApiData(response.data);
  };

  /**
   * Password accepted: the server emails a login code and returns its
   * challenge. A session only exists after `verifyLogin`.
   */
  static login = async (data: LoginRequest): Promise<AuthChallenge> => {
    const response = await axiosPublic.post<ApiResponse<AuthChallenge>>(
      "/auth/login",
      data,
    );
    return unwrapApiData(response.data);
  };

  static verifyLogin = async (
    data: VerifyChallengeRequest,
  ): Promise<LoginVerifyResult> => {
    const response = await axiosPublic.post<
      ApiResponse<SessionResponse | MfaChallenge>
    >("/auth/login/verify", data);
    const body = unwrapApiData<SessionResponse | MfaChallenge>(response.data);
    return isSessionResponse(body)
      ? { kind: "session", session: toAuthSession(body) }
      : { kind: "mfa", challenge: body };
  };

  static resendLogin = async (
    data: ResendChallengeRequest,
  ): Promise<AuthChallenge> => {
    const response = await axiosPublic.post<ApiResponse<AuthChallenge>>(
      "/auth/login/resend",
      data,
    );
    return unwrapApiData(response.data);
  };

  /** `challenge_id` here is the `mfa_challenge_id` from the login step. */
  static verifyMfaLogin = async (
    data: VerifyChallengeRequest,
  ): Promise<AuthSession> => {
    const response = await axiosPublic.post<ApiResponse<SessionResponse>>(
      "/auth/login/mfa/verify",
      data,
    );
    return toAuthSession(unwrapApiData(response.data));
  };

  /**
   * Google OAuth step 1 (`POST /auth/oauth/google/transactions`): start a
   * single-use, server-nonce-bound transaction for the operation the user
   * chose (signin on the Sign In screen, patient signup on Sign Up).
   * The 201 response's credentials must be consumed exactly once by
   * `completeGoogleOAuth`.
   */
  static startGoogleTransaction = async (
    data: GoogleSignInTransactionRequest | GoogleSignupTransactionRequest,
  ): Promise<GoogleOAuthTransaction> => {
    const response = await axiosPublic.post<
      ApiResponse<GoogleOAuthTransaction>
    >("/auth/oauth/google/transactions", data);
    return unwrapApiData(response.data);
  };

  /**
   * Google OAuth step 2 (`POST /auth/oauth/google/complete`): consume the
   * transaction with the native SDK's ID token. The response is a session, an
   * MFA challenge, or — with HTTP 202 — an email-contact challenge that is
   * verified through the normal `POST /auth/verify` route.
   */
  static completeGoogleOAuth = async (
    data: CompleteGoogleOAuthRequest,
  ): Promise<GoogleCompleteResult> => {
    const response = await axiosPublic.post<
      ApiResponse<SessionResponse | MfaChallenge | OAuthContactChallenge>
    >("/auth/oauth/google/complete", data);
    const body = unwrapApiData<
      SessionResponse | MfaChallenge | OAuthContactChallenge
    >(response.data);
    if (isSessionResponse(body)) {
      return { kind: "session", session: toAuthSession(body) };
    }
    if (isOAuthContactChallenge(body)) {
      return { kind: "contact", challenge: body };
    }
    return { kind: "mfa", challenge: body };
  };

  static refreshToken = async (
    data: RefreshTokenRequest,
  ): Promise<RefreshTokenResponse> => {
    const response = await axiosPublic.post<ApiResponse<RefreshTokenResponse>>(
      "/auth/refresh",
      data,
    );
    return unwrapApiData(response.data);
  };

  static forgotPassword = async (
    data: ForgotPasswordRequest,
  ): Promise<void> => {
    await axiosPublic.post("/auth/forgot-password", data);
  };

  static resetPassword = async (data: ResetPasswordRequest): Promise<void> => {
    await axiosPublic.post("/auth/reset-password", data);
  };

  static getMe = async (options?: {
    signal?: AbortSignal;
  }): Promise<AuthUser> => {
    const response = await axiosPrivate.get<ApiResponse<AuthMeResponse>>(
      "/auth/me",
      { signal: options?.signal },
    );
    return toAuthUser(
      unwrapApiData<AuthMeResponse>(response.data).account_context,
    );
  };

  static updateProfile = async (
    data: UpdateProfilePayload,
  ): Promise<AuthUser> => {
    const response = await axiosPrivate.patch<ApiResponse<AuthMeResponse>>(
      "/auth/me",
      data,
    );
    return toAuthUser(
      unwrapApiData<{ account_context: AccountContext }>(response.data)
        .account_context,
    );
  };

  static changePassword = async (
    data: ChangePasswordPayload,
  ): Promise<{ message: string }> => {
    const response = await axiosPrivate.post<ApiResponse<{ message: string }>>(
      "/auth/change-password",
      data,
    );
    return unwrapApiData(response.data);
  };

  static logout = async (data: LogoutRequest): Promise<void> => {
    await axiosPrivate.post("/auth/logout", data);
  };

  /**
   * Owner-authorized signed URL for the profile photo, or null when the
   * account has none (the server answers 404).
   */
  static getProfilePhoto = async (): Promise<ProfilePhotoDownload | null> => {
    try {
      const response = await axiosPrivate.get<
        ApiResponse<ProfilePhotoDownload>
      >("/auth/me/profile-photo");
      return unwrapApiData<ProfilePhotoDownload>(response.data);
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 404) return null;
      throw err;
    }
  };

  /** Multipart `file`: JPEG, PNG or WebP up to 5 MB. Replaces any existing photo. */
  static uploadProfilePhoto = async (photo: {
    uri: string;
    mimeType: string;
  }): Promise<void> => {
    const extension = photo.mimeType.split("/")[1] ?? "jpg";
    const form = new FormData();
    form.append("file", {
      uri: photo.uri,
      name: `profile.${extension}`,
      type: photo.mimeType,
    } as unknown as Blob);
    await axiosPrivate.post("/auth/me/profile-photo", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  };
}

export default AuthService;
