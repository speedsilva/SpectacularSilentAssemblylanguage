import colors, { accentPalettes } from '@/constants/colors';
import { useSettings } from '@/context/SettingsContext';

/**
 * Returns the design tokens for the current color scheme.
 *
 * The returned object contains all color tokens for the active palette
 * plus scheme-independent values like `radius`.
 *
 * Falls back to the light palette when no dark key is defined in
 * constants/colors.ts (the scaffold ships light-only by default).
 * When a sibling web artifact's dark tokens are synced into a `dark`
 * key, this hook will automatically switch palettes based on the
 * device's appearance setting.
 */
export function useColors() {
  const { accent, isDark } = useSettings();
  const palette = isDark ? colors.dark : colors.light;
  const accentPalette = accentPalettes[accent][isDark ? 'dark' : 'light'];
  return { ...palette, ...accentPalette, radius: colors.radius };
}
