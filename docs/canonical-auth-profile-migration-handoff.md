# Canonical Auth and Profile Migration Handoff

## Purpose

This is the repository-local implementation handoff for mobile issue
[#67](https://github.com/Maka-Integrated-Technology/OHealthPlus-mobile/issues/67).
It captures the backend provenance, vendoring procedure, React Native transport
rules and acceptance evidence required for another engineer to implement the
migration without relying on conversation history.

The backend is authoritative for authentication, account state, personas,
memberships, capabilities and professional verification. Mobile owns native
credential custody and presentation only.

## Canonical sources and immutable pins

- Backend handoff merge: [Ohealth-be PR #201](https://github.com/Maka-Integrated-Technology/Ohealth-be/pull/201)
- Backend handoff revision: `746a6e9ac1d8201b681e7b29d6a699debb09cca8`
- Full canonical handoff: [`docs/canonical-auth-profile-consumer-handoff-v1.md`](https://github.com/Maka-Integrated-Technology/Ohealth-be/blob/746a6e9ac1d8201b681e7b29d6a699debb09cca8/docs/canonical-auth-profile-consumer-handoff-v1.md)
- Runtime, OpenAPI and generated-client revision: `eb9decd4f1d736872df8e6f8565cdd2832bab105`
- Package: `@ohealth/api-client@0.1.0`

PR #201 changed documentation only. Keep the runtime/client pin on `eb9decd`
unless a separate reviewed contract upgrade records replacement hashes.

| Pinned file                                        | SHA256                                                             |
| -------------------------------------------------- | ------------------------------------------------------------------ |
| `contracts/openapi.json`                           | `7e56fd02b9a58b32aa8f60bc505c1b13950c552301c6af51b73b20b332b61231` |
| `packages/api-client/src/generated/client.ts`      | `e6693b8e6ac68a1846ac963fec1c76c40ea91e711b2310af49ab08672113ec03` |
| `packages/api-client/src/generated/schema.ts`      | `436d470a9fb6e067c17c5ff0e22f21753e9d60bbad54ca9c15160b0b702cf51d` |
| `packages/api-client/src/core/client.ts`           | `5f447bee05198732561f65f21f33eefcd8554d0bb94504c9abc8e75b31a1caa7` |
| `packages/api-client/src/core/types.ts`            | `18f4a91eae6e66ea00d7f488bcfef68209df98f73351b7ac265fe761ee0948d8` |
| `packages/api-client/src/core/api-client-error.ts` | `2a4ecc4e71d03718970bda94677f442432292346dcdefc75b538f739e9c3366f` |
| `packages/api-client/src/index.ts`                 | `8dfc0f505f96dcd1017765475064762fabaf7d540819c176fd4a4c1f039a4821` |
| `packages/api-client/package.json`                 | `2e3fb4c2e6822a950644cb5044adb68fd39c131b4e4cb9fc27c5c102d7810e51` |

## Vendor the generated client

There is no approved private registry for this phase. Vendor the complete
backend-owned `packages/api-client` directory from the pinned runtime revision
into `vendor/ohealth-api-client`. Preserve `src`, `dist`, generated headers,
handwritten core, README, manifest, TypeScript configuration and license
metadata. Never hand-edit generated source or compiled generated output.

Verify a clean source checkout before copying:

```bash
git clone https://github.com/Maka-Integrated-Technology/Ohealth-be.git /tmp/ohealth-backend-contract
git -C /tmp/ohealth-backend-contract checkout --detach eb9decd4f1d736872df8e6f8565cdd2832bab105
cd /tmp/ohealth-backend-contract
bash scripts/security/supply-chain-scan.sh
bash scripts/security/supply-chain-scan.test.sh
npm ci --ignore-scripts
npm run contract:check
npm run contract:validate
npm run api-client:check
npm run api-client:test
npm run api-client:build
```

Compare every table hash before import. Copy into a new, empty vendor directory
on the migration branch and reference the local package:

```json
{
  "dependencies": {
    "@ohealth/api-client": "file:vendor/ohealth-api-client"
  }
}
```

Commit the package, lockfile and this provenance file together. Add a CI script
that verifies the vendored canonical-file hashes and fails on unexpected drift.
Native builds must not fetch a floating backend branch, and consumer CI must
not silently regenerate a different client.

## Mobile implementation scope

Issue #67 owns these current boundaries:

- `app/(auth)/signup.tsx`, `EmailVerification.tsx` and `signin.tsx`
- `app/(auth)/ForgotPassword.tsx`, `forgetpassword.tsx`, `NewPassword.tsx` and
  `PasswordResetSuccess.tsx`
- `app/(auth)/legalTerm.tsx`, `onboarding.tsx` and the auth layout
- `app/(tabs)/profile.tsx`
- `app/screens/profile/PersonalInformation.tsx` and `ChangePassword.tsx`
- `features/auth/services/auth.ts`, `hooks/useAuth.ts`, `types/auth.ts` and
  `validationSchema.ts`

Reconcile issue #48 inside this migration by removing the retired public
activation operation. Also remove direct Google login, client-supplied role,
role-derived navigation authority and flat legacy auth/profile assumptions.

## React Native session and transport rules

- Keep the access token in memory and send it only as a bearer token.
- Store only the opaque rotating refresh credential in operating-system secure
  storage. Never place it in AsyncStorage, Redux persistence, routes, logs,
  telemetry, analytics, crash reports, screenshots or clipboard state.
- Serialize refresh through one application-wide owner.
- Persist a nonsecret in-flight marker before dispatch and clear it only after
  the replacement credential is durable.
- Retry only when failure is proven before dispatch. On startup with an
  in-flight marker, missing response, post-dispatch 5xx, transport ambiguity or
  replacement-write failure, delete stale credentials, clear auth and require
  sign-in without replaying the old credential.
- Restore account context through refresh followed by `GET /api/auth/me`.
- Route from returned context and capabilities; never infer authorization from
  a role, message, local persona or stale token claim.
- Map the generated photo body to validated React Native
  `{ uri, name, type }` input and `FormData`. Let the runtime set the multipart
  boundary and reject unsupported types/media.
- Configure the trusted Universal Link/App Link for recovery with only
  `challenge_id`; never put codes, identity or credentials in the URL.
- Clear state after logout, revocation, confirmed email/password change and
  authoritative refusal.

## Required evidence

- Generated methods replace manual calls for bootstrap, patient signup,
  challenges/resend, password and Google sign-in, MFA, mobile refresh/logout,
  `/auth/me`, sessions, recovery, verified email/password change, patient basic
  profile and private photo.
- Tests cover signup, verification/resend, login, MFA, recovery link, refresh,
  cold-start restoration, logout, refusal and cleanup.
- Secure-store tests prove atomic replacement, durable in-flight marking,
  crash/startup cleanup, 5xx/missing-response fail-closed behavior and no
  automatic replay.
- Multipart tests inspect the native binary `file` and runtime-generated
  boundary.
- Run both supply-chain controls, dependency audit/policy tests, compatibility
  tests, typecheck, Expo dependency check and supported-target export/smoke
  evidence. Run the physical-device path where the issue requires it.
- The PR links mobile #67, #48, backend #199 and backend #72 and records the
  exact pins, hashes and sanitized device/network evidence.

## Completion boundary

Vendoring the package alone does not complete #67. Completion requires the
native flows, generated operations, secure-store state machine, deep link,
drift control and tests above. Do not promote until all applicable consumer
migrations land and backend #114 records coordinated staging evidence.
