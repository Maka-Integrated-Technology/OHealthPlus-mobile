/**
 * Widest the app content is allowed to grow. Phones are narrower than this, so
 * they are unaffected; on tablets (iPad, large Android) every screen is laid out
 * inside a centred column of this width instead of stretching edge to edge.
 */
export const MAX_CONTENT_WIDTH = 600;

/** Backdrop shown on either side of the content column on wide screens. */
export const FRAME_BACKGROUND = "#F2F4F7";

/**
 * Spread into the style of a bottom sheet / dialog that lives inside a native
 * `<Modal>`. Modals render above the app's content column, so on tablets they
 * must cap their own width or they stretch across the whole screen.
 */
export const sheetColumn = {
  width: "100%",
  maxWidth: MAX_CONTENT_WIDTH,
  alignSelf: "center",
} as const;
