import Colors, { dark, type AppColors } from "@/constants/Colors";
import { useColorScheme } from "react-native";

/**
 * Theme-aware palette. Follows the OS color scheme: returns the dark
 * semantic palette when the device is in dark mode, light otherwise.
 *
 * New screens should read colors from here (not `Colors` directly) so the
 * dark palette applies; legacy `Colors.x` reads still work but are
 * light-only until each screen is swept.
 */
export function useAppColors(): AppColors {
  return useColorScheme() === "dark" ? dark : Colors;
}
