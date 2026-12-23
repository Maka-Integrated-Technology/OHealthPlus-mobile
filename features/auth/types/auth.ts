export type UserRole = "PATIENT" | "DOCTOR" | "ADMIN";

export interface AuthUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  middle_name?: string;
  gender?: string;
  dob?: string;
  phone?: string;
  image?: string | null;
  role: UserRole[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type AuthUserSummary = Pick<
  AuthUser,
  "id" | "email" | "first_name" | "last_name" | "role"
>;

export interface ApiResponse<T> {
  status_code: number;
  message: string | null;
  data: T | null;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

export interface AuthSession extends AuthTokens {
  status_code?: number;
  message?: string | null;
  user: AuthUserSummary;
  session_id?: string;
  session_expires_at?: string | Date;
}

export interface RefreshTokenResponse extends AuthTokens {
  status_code?: number;
  message?: string | null;
}

/**
 * Registration bootstrap (`GET /auth/registration/bootstrap`). The legal
 * versions are whatever the server currently requires; signup must echo them.
 */
export interface RegistrationBootstrap {
  intents: { intent: SignupIntent; label: string }[];
  terms: { document_type: string; version: string };
  privacy: { document_type: string; version: string };
}

/** Signup states what the person is, never a role or permission. */
export type SignupIntent =
  | "patient"
  | "healthcare_professional"
  | "pharmacy"
  | "laboratory"
  | "hospital";

/** What a screen supplies. The legal versions are added by the signup hook. */
export interface SignupInput {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}

/** Wire body for the patient variant of `POST /auth/signup`. */
export interface SignupRequest extends SignupInput {
  intent: "patient";
  accepted_terms_version: string;
  accepted_privacy_version: string;
}

/**
 * Opaque handle for one pending contact challenge. Signup, login and resend
 * all return one; the newest handle replaces any older one. The code is
 * delivered by email and is never part of this response.
 */
export interface AuthChallenge {
  challenge_id: string;
  resend_after_seconds: number;
  expires_in_seconds: number;
}

export interface RegistrationPending extends AuthChallenge {
  delivery_target: string;
}

export interface VerifyChallengeRequest {
  challenge_id: string;
  code: string;
}

export interface ResendChallengeRequest {
  challenge_id: string;
}

/** Returned instead of a session when the account has active MFA. */
export interface MfaChallenge {
  mfa_challenge_id: string;
  expires_in_seconds: number;
}

/** Server-resolved identity (`account_context` on a session, and on `/auth/me`). */
export interface AccountContext {
  account: {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    status: "pending_verification" | "active" | "suspended" | "deactivated";
    email_verified: boolean;
    created_at: string;
    profile: {
      middle_name?: string | null;
      gender?: string | null;
      dob?: string | null;
      phone?: string | null;
      country?: string | null;
      image?: string | null;
      updated_at?: string;
    };
  };
  personas: {
    type: "patient" | "healthcare_professional";
    is_active: boolean;
  }[];
  capabilities: string[];
  session: { id: string; expires_at: string; last_used_at: string };
}

/** Wire body of every endpoint that issues a session. */
export interface SessionResponse {
  access_token: string;
  refresh_token: string;
  account_context: AccountContext;
  session_id: string;
  session_expires_at: string;
}

export type LoginVerifyResult =
  | { kind: "session"; session: AuthSession }
  | { kind: "mfa"; challenge: MfaChallenge };

export interface AuthMeResponse {
  address?: string | null;
  account_context: AccountContext;
}

export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * `POST /auth/oauth/google/transactions` (operation: "signin"). The audience
 * must be the exact Google client ID the native SDK issues ID tokens for
 * (the configured web client ID). Consumer is "web" because the staging
 * backend only allows audiences registered for the web client — and the
 * non-browser `/oauth/google/complete` still returns tokens in JSON.
 */
export interface GoogleSignInTransactionRequest {
  operation: "signin";
  consumer: "web";
  audience: string;
}

/** Same route, operation: "signup" (patient). Legal versions echo the bootstrap. */
export interface GoogleSignupTransactionRequest {
  operation: "signup";
  consumer: "web";
  audience: string;
  intent: "patient";
  accepted_terms_version: string;
  accepted_privacy_version: string;
}

/** 201 response of the transaction route. */
export interface GoogleOAuthTransaction {
  transaction_id: string;
  transaction_token: string;
  nonce: string;
  audience: string;
  expires_in_seconds: number;
}

/** `POST /auth/oauth/google/complete` request body. */
export interface CompleteGoogleOAuthRequest {
  transaction_id: string;
  transaction_token: string;
  id_token: string;
}

/** 202 body when the Google identity needs email verification first. */
export interface OAuthContactChallenge {
  challenge_id: string;
  resend_after_seconds: number;
  expires_in_seconds: number;
  error_code: "OAUTH_CONTACT_VERIFICATION_REQUIRED";
}

export type GoogleCompleteResult =
  | { kind: "session"; session: AuthSession }
  | { kind: "mfa"; challenge: MfaChallenge }
  | { kind: "contact"; challenge: OAuthContactChallenge };

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

/**
 * Password reset. `challenge_id` arrives in the recovery email's link (the
 * server appends only that); the code is typed from the same email.
 */
export interface ResetPasswordRequest {
  challenge_id: string;
  code: string;
  newPassword: string;
}

export interface LogoutRequest {
  session_id: string;
}

/**
 * Payload for `PATCH /auth/me`. All fields are optional — only fields that
 * are present on the body are applied. `email` is intentionally NOT part of
 * this payload: the backend rejects email changes through this route.
 */
export interface UpdateProfilePayload {
  first_name?: string;
  last_name?: string;
  middle_name?: string | null;
  gender?: "Male" | "Female" | "Other" | null;
  dob?: string | null;
  country?: string | null;
  address?: string | null;
}

/**
 * `GET /auth/me/profile-photo`: a short-lived signed URL for the owner's photo.
 * The URL is not stored on the account; ask again once it expires.
 */
export interface ProfilePhotoDownload {
  url: string;
  expires_in_seconds: number;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
}
