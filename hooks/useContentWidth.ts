import { MAX_CONTENT_WIDTH } from "@/constants/layout";
import { useWindowDimensions } from "react-native";

/**
 * Width of the app content column: the window width on phones, capped at
 * `MAX_CONTENT_WIDTH` on tablets. Use this instead of the raw window width for
 * anything sized to "the screen" (pagers, charts, full-width slides).
 */
export function useContentWidth() {
  const { width } = useWindowDimensions();
  return Math.min(width, MAX_CONTENT_WIDTH);
}
