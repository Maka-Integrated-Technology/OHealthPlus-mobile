/**
 * Typography scale (DESIGN_AUDIT_FINDINGS.md §1.1).
 *
 * Derived from actual usage: the app previously picked from 21 ad-hoc
 * fontSize values (including Figma-fractional 8.1/9.9/6.1). These variants
 * are the sanctioned set — new screens should use `Text`'s `variant` prop
 * or these tokens, not raw sizes.
 *
 * lineHeight ≈ 1.4× size for body text, 1.2–1.3× for display/headings.
 * tracking values replace the 250+ hand-copied Figma px values
 * (-0.8 / -0.5 / -0.48 / -0.3 / -0.17 …) with a small, intentional set.
 */

export type TextVariant =
  | "display" // 28/34 — hero numbers, splash
  | "h1" // 24/30 — screen heros
  | "h2" // 20/26 — section headers, modal titles
  | "h3" // 18/24 — screen titles (DetailHeader)
  | "h4" // 16/22 — card titles, emphasized body
  | "body" // 14/20 — default body text
  | "bodySmall" // 13/18 — dense lists, secondary body
  | "caption" // 12/16 — labels, helper text, timestamps
  | "overline" // 10/14 — badges, all-caps tags (minimum sanctioned size)
  ;

export interface TypographyToken {
  fontSize: number;
  lineHeight: number;
  /** Optional letter-spacing; omit for body sizes where tracking 0 is correct. */
  letterSpacing?: number;
}

export const typography: Record<TextVariant, TypographyToken> = {
  display: { fontSize: 28, lineHeight: 34, letterSpacing: -0.8 },
  h1: { fontSize: 24, lineHeight: 30, letterSpacing: -0.5 },
  h2: { fontSize: 20, lineHeight: 26, letterSpacing: -0.5 },
  h3: { fontSize: 18, lineHeight: 24, letterSpacing: -0.3 },
  h4: { fontSize: 16, lineHeight: 22, letterSpacing: -0.17 },
  body: { fontSize: 14, lineHeight: 20 },
  bodySmall: { fontSize: 13, lineHeight: 18 },
  caption: { fontSize: 12, lineHeight: 16 },
  overline: { fontSize: 10, lineHeight: 14 },
};

/** Never render below this — replaces Figma's 6.1/8.1/9px leftovers. */
export const MIN_FONT_SIZE = 10;
