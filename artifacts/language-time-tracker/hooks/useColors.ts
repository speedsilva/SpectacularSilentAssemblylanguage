import colors, { accentPalettes } from '@/constants/colors';
import { useSettings } from '@/context/SettingsContext';

export function useColors() {
  const { accent, themeMode, isDark, customBg, customCard, customText } = useSettings();

  // 1. Determine the Base Palette (background, card, text, border, etc.)
  let basePalette = isDark ? colors.dark : colors.light;

  if (themeMode === 'midnight') {
    basePalette = {
      ...colors.dark, // Use dark mode as the base for any missing tokens
      background: '#000000',     // Pitch black
      card: '#0D0D0D',           // Very dark grey
      border: '#1A1A1A',
      foreground: '#FFFFFF',
      mutedForeground: '#888888',
      muted: '#1A1A1A',
    };
  } else if (themeMode === 'custom') {
    basePalette = {
      ...colors.dark,
      background: customBg || '#000000',
      card: customCard || '#111111',
      border: customCard || '#111111', 
      foreground: customText || '#FFFFFF',
      mutedForeground: '#888888',
      muted: customCard || '#111111', 
    };
  }

  // 2. Determine the Accent Palette (primary, accent, etc.)
  let accentPalette;

  // Check if the current accent is a standard preset (coral, ocean, etc.)
  if (accentPalettes[accent as keyof typeof accentPalettes]) {
    accentPalette = accentPalettes[accent as keyof typeof accentPalettes][isDark ? 'dark' : 'light'];
  } else {
    // If it's not a preset, treat it as a custom hex string and build the tokens dynamically
    accentPalette = {
      primary: accent,
      primaryForeground: '#FFFFFF',
      accent: accent + '22', // Adds ~13% opacity for secondary backgrounds
      accentForeground: accent,
    };
  }

  // 3. Return the fully merged color tokens
  return { ...basePalette, ...accentPalette, radius: colors.radius };
}