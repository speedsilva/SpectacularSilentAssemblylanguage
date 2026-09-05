/**
 * Semantic design tokens for the mobile app.
 *
 * These tokens mirror the naming conventions used in web artifacts (index.css)
 * so that multi-artifact projects share a cohesive visual identity.
 *
 * Replace the placeholder values below with values that match the project's
 * brand. If a sibling web artifact exists, read its index.css and convert the
 * HSL values to hex so both artifacts use the same palette.
 *
 * To add dark mode, add a `dark` key with the same token names.
 * The useColors() hook will automatically pick it up.
 */

export const activityColors = {
  Reading: '#F56B5D',
  Listening: '#4A8FE7',
  Speaking: '#8765D8',
  Vocabulary: '#E6A93A',
  Grammar: '#2FA789',
  Writing: '#D46192',
  Practice: '#788493',
} as const;

export const activityChartColors = [
  '#F05D5E',
  '#2F80ED',
  '#9B5DE5',
  '#00A896',
  '#F4A261',
  '#E76F51',
  '#2A9D8F',
] as const;

export const accentOptions = [
  { value: 'coral', label: 'Coral', color: '#F56B5D' },
  { value: 'ocean', label: 'Ocean', color: '#3B82F6' },
  { value: 'violet', label: 'Violet', color: '#7C5CFC' },
  { value: 'mint', label: 'Mint', color: '#1C9A72' },
  { value: 'amber', label: 'Amber', color: '#D98A00' },
  { value: 'rose', label: 'Rose', color: '#D94F8A' },
] as const;

export type AccentKey = (typeof accentOptions)[number]['value'];

export const accentPalettes: Record<
  AccentKey,
  {
    light: {
      primary: string;
      primaryForeground: string;
      tint: string;
      accent: string;
      accentForeground: string;
    };
    dark: {
      primary: string;
      primaryForeground: string;
      tint: string;
      accent: string;
      accentForeground: string;
    };
  }
> = {
  coral: {
    light: { primary: '#F56B5D', primaryForeground: '#FFFFFF', tint: '#F56B5D', accent: '#FFF0EB', accentForeground: '#C94E43' },
    dark: { primary: '#FF7C6D', primaryForeground: '#1A1720', tint: '#FF7C6D', accent: '#3B2528', accentForeground: '#FFB1A7' },
  },
  ocean: {
    light: { primary: '#3B82F6', primaryForeground: '#FFFFFF', tint: '#3B82F6', accent: '#EAF2FF', accentForeground: '#1D4ED8' },
    dark: { primary: '#60A5FA', primaryForeground: '#0E1726', tint: '#60A5FA', accent: '#182C49', accentForeground: '#BFDBFE' },
  },
  violet: {
    light: { primary: '#7C5CFC', primaryForeground: '#FFFFFF', tint: '#7C5CFC', accent: '#F0ECFF', accentForeground: '#5B3FD0' },
    dark: { primary: '#9B8AFB', primaryForeground: '#171226', tint: '#9B8AFB', accent: '#302751', accentForeground: '#D8D0FF' },
  },
  mint: {
    light: { primary: '#1C9A72', primaryForeground: '#FFFFFF', tint: '#1C9A72', accent: '#E5F7F0', accentForeground: '#08704F' },
    dark: { primary: '#42C89B', primaryForeground: '#10221C', tint: '#42C89B', accent: '#1D4437', accentForeground: '#A7F3D0' },
  },
  amber: {
    light: { primary: '#D98A00', primaryForeground: '#FFFFFF', tint: '#D98A00', accent: '#FFF4D8', accentForeground: '#9A6100' },
    dark: { primary: '#F2B94B', primaryForeground: '#241B08', tint: '#F2B94B', accent: '#4A3715', accentForeground: '#FDE68A' },
  },
  rose: {
    light: { primary: '#D94F8A', primaryForeground: '#FFFFFF', tint: '#D94F8A', accent: '#FFE8F1', accentForeground: '#A52E63' },
    dark: { primary: '#F27AB0', primaryForeground: '#29121E', tint: '#F27AB0', accent: '#4D2338', accentForeground: '#FBCFE8' },
  },
};

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#182233',
    tint: '#F56B5D',

    // Core surfaces
    background: '#F7F8FA',
    foreground: '#182233',

    // Cards / elevated surfaces
    card: '#FFFFFF',
    cardForeground: '#182233',

    // Primary action color (buttons, links, active states)
    primary: '#F56B5D',
    primaryForeground: '#ffffff',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#EEF1F5',
    secondaryForeground: '#182233',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#EEF1F5',
    mutedForeground: '#7D8795',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#FFF0EB',
    accentForeground: '#C94E43',

    // Destructive actions (delete, error states)
    destructive: '#ef4444',
    destructiveForeground: '#ffffff',

    // Borders and input outlines
    border: '#E2E7ED',
    input: '#D8DEE7',
  },

  dark: {
    text: '#F4F6F8',
    tint: '#FF7C6D',
    background: '#111722',
    foreground: '#F4F6F8',
    card: '#1A2230',
    cardForeground: '#F4F6F8',
    primary: '#FF7C6D',
    primaryForeground: '#1A1720',
    secondary: '#252F3E',
    secondaryForeground: '#F4F6F8',
    muted: '#252F3E',
    mutedForeground: '#A6B0BE',
    accent: '#3B2528',
    accentForeground: '#FFB1A7',
    destructive: '#F66E6E',
    destructiveForeground: '#FFFFFF',
    border: '#2D394A',
    input: '#344153',
  },

  // Border radius (in px). Sync from the sibling web artifact's --radius
  // CSS variable. This value applies to cards, buttons, inputs, and modals.
  radius: 8,
};

export default colors;
