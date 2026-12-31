/**
 * Spacing + radius scales (DESIGN_AUDIT_FINDINGS.md §1.3, §3.5).
 *
 * Spacing: a 4-pt grid. The old code used 4, 8, 10, 12, 14, 16, 17, 20, 24 —
 * `14` and `17` were Figma-pixel carry-overs; use `md` (12) or `lg` (16)
 * and `lg` (16) or `xl` (20) respectively.
 *
 * Radius: previously 20 distinct values (2,3,4,6,7,8,10,12,14,16,18,19,20,22,
 * 24,40,50,80,100,999). Sanctioned set: sm (inputs/chips), md (cards),
 * lg (sheets/hero cards), xl (modals), pill (fully-round). One-off values
 * (7, 19, 22 …) should snap to the nearest token.
 */

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export type SpacingToken = keyof typeof spacing;

export const radius = {
  sm: 8, // inputs, small chips
  md: 12, // standard cards, buttons
  lg: 16, // hero cards, bottom sheets
  xl: 24, // modals, large surfaces
  pill: 999, // fully-round tags/avatars
} as const;

export type RadiusToken = keyof typeof radius;
