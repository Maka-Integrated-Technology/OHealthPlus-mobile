/**
 * Semantic color palette (DESIGN_AUDIT_FINDINGS.md §1.2, §1.4).
 *
 * Structure:
 *  - `light` / `dark` — full semantic palettes. New screens should read
 *    colors via `useAppColors()` so they follow the OS theme.
 *  - default export = `light` (with the legacy flat keys kept for the ~200
 *    existing call sites; they map to the light palette and keep compiling).
 *
 * The previous file had `text: 'white'` (a footgun on light backgrounds),
 * five names for two values, and `black100–400` as four near-identical
 * darks. Those keys are preserved below only for compatibility — prefer the
 * semantic tokens when touching a screen.
 */

const brand = {
  primary: "#155EEF",
  primaryHover: "#1570EF",
  primarySoft: "#EFF4FF",
  primarySoftAlt: "#F5F8FF",
  secondary: "#B2CCFF",
};

const status = {
  success: "#039855",
  successSoft: "#ECFDF3",
  warning: "#DC6803",
  warningSoft: "#FEF6EC" /* #FEFCE8 in Figma; aligned to the warning family */,
  danger: "#F04438",
  dangerSoft: "#FEF3F2",
  info: "#53B1FD",
};

const lightPalette = {
  bg: { screen: "#FFFFFF", surface: "#FFFFFF", inset: "#F9FAFB", overlay: "rgba(16, 24, 40, 0.4)" },
  text: { primary: "#161A1D", secondary: "#4D5761", muted: "#6C737F", faint: "#98A2B3", inverse: "#FFFFFF" },
  border: { subtle: "#F3F4F6", default: "#E5E7EB", strong: "#D1D5DB" },
};

const darkPalette = {
  bg: { screen: "#0F131C", surface: "#1D2939", inset: "#24313F", overlay: "rgba(0, 0, 0, 0.6)" },
  text: { primary: "#F9FAFB", secondary: "#C4C9D2", muted: "#98A2B3", faint: "#667085", inverse: "#161A1D" },
  border: { subtle: "#24313F", default: "#344054", strong: "#475467" },
};

export const light = {
  ...brand,
  ...status,
  ...lightPalette,

  // ── Legacy flat keys (compat) ─────────────────────────────────────────
  white: "#fff",
  background: "#155EEF",
  tint: "#2f95dc",
  tabIconDefault: "#ccc",
  tabIconSelected: "#2f95dc",
  secondaryLight: "#EFF4FF",
  lightBlue: "#EFF4FF",
  lightBlue2: "#F5F8FF",
  transparentPrimary: "#EFF4FF",
  lightgray: "#71717A",
  neutral: "#4D5761",
  black100: "#161A1D",
  black200: "#1A1A1A",
  black300: "#0F172A",
  black400: "#171717",
  black80: "#71717A",
  neutral50: "#F9FAFB",
  neutral200: "#E5E7EB",
  neutral300: "#D1D5DB",
  neutral400: "#64748B",
  neutral500: "#404040",
  neutral600: "#6C737F",
  red500: "#F04438",
  homeneutral: "#F3F4F6",
  lightBeige: "#FCFCFC",
  beige: "#FAFAFA",
  lightYellow: "#FEFCE8",
  lightGray2: "#384250",
  blue400: "#53B1FD",
  blue600: "#1570EF",
};

export const dark = {
  ...brand,
  ...status,
  ...darkPalette,

  // Legacy keys remapped for dark so any straggler call site stays legible.
  white: darkPalette.text.primary,
  background: "#155EEF",
  tint: "#fff",
  tabIconDefault: "#667085",
  tabIconSelected: "#fff",
  secondaryLight: "#1D2939",
  lightBlue: "#1D2939",
  lightBlue2: "#24313F",
  transparentPrimary: "#1D2939",
  lightgray: "#98A2B3",
  neutral: darkPalette.text.secondary,
  black100: darkPalette.text.primary,
  black200: darkPalette.text.primary,
  black300: darkPalette.text.primary,
  black400: darkPalette.text.primary,
  black80: "#98A2B3",
  neutral50: "#1D2939",
  neutral200: darkPalette.border.default,
  neutral300: darkPalette.border.strong,
  neutral400: "#98A2B3",
  neutral500: "#C4C9D2",
  neutral600: "#98A2B3",
  red500: status.danger,
  homeneutral: darkPalette.border.subtle,
  lightBeige: darkPalette.bg.screen,
  beige: darkPalette.bg.screen,
  lightYellow: "#2A2313",
  lightGray2: "#98A2B3",
  blue400: status.info,
  blue600: brand.primary,
};

/** Type of the semantic palette (brand + status + bg/text/border). */
export type AppColors = typeof light;

export default light;
