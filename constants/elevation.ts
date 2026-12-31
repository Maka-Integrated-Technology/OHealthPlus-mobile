/**
 * Elevation presets (DESIGN_AUDIT_FINDINGS.md §1.5).
 *
 * The app previously inline-copied ~65 rgba() shadow definitions. These three
 * levels cover the observed uses: `card` (resting cards), `raised`
 * (sticky footers, floating buttons), `overlay` (modals/sheets).
 *
 * Note: React Native ignores `shadowColor` etc. on Android, so each preset
 * also carries an `elevation` number that works there.
 */

import { Platform } from "react-native";

export const elevation = {
  card: {
    shadowColor: "#101828",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    ...(Platform.OS === "android" ? { elevation: 2 } : {}),
  },
  raised: {
    shadowColor: "#101828",
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    ...(Platform.OS === "android" ? { elevation: 6 } : {}),
  },
  overlay: {
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    ...(Platform.OS === "android" ? { elevation: 12 } : {}),
  },
} as const;
