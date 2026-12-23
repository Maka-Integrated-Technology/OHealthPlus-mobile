import type { MfaChallenge, OAuthContactChallenge } from "@/features/auth/types/auth";

/**
 * Narrowing guard for the `POST /auth/oauth/google/complete` response body.
 * A contact challenge carries the stable `OAUTH_CONTACT_VERIFICATION_REQUIRED`
 * error code (HTTP 202); an MFA challenge carries `mfa_challenge_id`.
 */
export function isOAuthContactChallenge(
  data: MfaChallenge | OAuthContactChallenge,
): data is OAuthContactChallenge {
  return (
    "error_code" in data &&
    data.error_code === "OAUTH_CONTACT_VERIFICATION_REQUIRED"
  );
}
