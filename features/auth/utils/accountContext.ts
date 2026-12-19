import type {
  AccountContext,
  AuthSession,
  AuthUser,
  AuthUserSummary,
  SessionResponse,
  UserRole,
} from "@/features/auth/types/auth";

/**
 * The screens read a flat user (name, email, image). The server now returns an
 * `account_context`, so this is the one place that flattens it. `role` is
 * display-only, derived from the active personas; it never decides access.
 * Capabilities from the server are what gate behavior.
 */
function rolesFromPersonas(context: AccountContext): UserRole[] {
  const roles: UserRole[] = [];
  for (const persona of context.personas ?? []) {
    if (!persona.is_active) continue;
    if (persona.type === "patient") roles.push("PATIENT");
    if (persona.type === "healthcare_professional") roles.push("DOCTOR");
  }
  return roles;
}

export function toAuthUserSummary(context: AccountContext): AuthUserSummary {
  const { account } = context;
  return {
    id: account.id,
    email: account.email,
    first_name: account.first_name,
    last_name: account.last_name,
    role: rolesFromPersonas(context),
  };
}

export function toAuthUser(context: AccountContext): AuthUser {
  const { account } = context;
  const profile = account.profile ?? {};
  return {
    ...toAuthUserSummary(context),
    middle_name: profile.middle_name ?? undefined,
    gender: profile.gender ?? undefined,
    dob: profile.dob ?? undefined,
    phone: profile.phone ?? undefined,
    image: profile.image ?? null,
    is_active: account.status === "active",
    created_at: account.created_at,
    updated_at: profile.updated_at ?? account.created_at,
  };
}

export function toAuthSession(response: SessionResponse): AuthSession {
  return {
    access_token: response.access_token,
    refresh_token: response.refresh_token,
    user: toAuthUserSummary(response.account_context),
    session_id: response.session_id,
    session_expires_at: response.session_expires_at,
  };
}
