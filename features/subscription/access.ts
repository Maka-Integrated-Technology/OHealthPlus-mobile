// TODO(backend): TEMPORARY MOCK — do not ship. There is no subscription/entitlement
// API or user flag yet, so as written EVERY user sees the Home "Upgrade to Premium
// Care" modal (once per launch) and hits the AI paywall after FREE_AI_MESSAGES.
// Replace these with the real entitlement from the API before release.
export const HAS_ACTIVE_SUBSCRIPTION = false;

/** Free AI assistant messages (per app session) before the AI paywall (Figma "paywall"). */
export const FREE_AI_MESSAGES = 5;

let upgradeModalShown = false;
/** Show the Home "Upgrade to Premium Care" modal once per app launch. */
export function shouldShowUpgradeModal(): boolean {
  if (HAS_ACTIVE_SUBSCRIPTION || upgradeModalShown) return false;
  upgradeModalShown = true;
  return true;
}
