import axios from "axios";

/**
 * Extracts a human-readable message from an API error.
 * Works with Axios errors that return { message } or { error } in the response body,
 * plain Error objects, and unknown throws. Validation failures arrive as an
 * array of messages; they are joined so the first one is not all the user sees.
 */
export function getApiErrorMessage(
  err: unknown,
  fallback = "Something went wrong. Please try again.",
): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data;
    if (typeof data?.message === "string" && data.message) return data.message;
    if (Array.isArray(data?.message) && data.message.length > 0) {
      return data.message
        .filter((m: unknown) => typeof m === "string")
        .join("\n");
    }
    if (typeof data?.error === "string" && data.error) return data.error;
    if (err.message) return err.message;
  }
  if (err instanceof Error) return err.message;
  return fallback;
}

/**
 * Stable machine-readable codes the auth endpoints return in `error_code`.
 * Screens route on these, never on the message text.
 */
export type AuthErrorCode =
  | "AUTH_CHALLENGE_INVALID"
  | "AUTH_CHALLENGE_CODE_INVALID"
  | "AUTH_CHALLENGE_EXPIRED"
  | "AUTH_CHALLENGE_CONSUMED"
  | "AUTH_CHALLENGE_SUPERSEDED"
  | "AUTH_CHALLENGE_ATTEMPTS_EXHAUSTED"
  | "AUTH_CHALLENGE_COOLDOWN"
  | "AUTH_CHALLENGE_DELIVERY_UNAVAILABLE"
  | "AUTH_SERVICE_TEMPORARILY_UNAVAILABLE"
  | "AUTH_RATE_LIMITED";

export function getApiErrorCode(err: unknown): AuthErrorCode | null {
  if (!axios.isAxiosError(err)) return null;
  const code = err.response?.data?.error_code;
  return typeof code === "string" ? (code as AuthErrorCode) : null;
}

/** Seconds the server asked the client to wait before retrying, if any. */
export function getRetryAfterSeconds(err: unknown): number | null {
  if (!axios.isAxiosError(err)) return null;
  const seconds = err.response?.data?.retry_after_seconds;
  return typeof seconds === "number" && seconds > 0 ? seconds : null;
}
