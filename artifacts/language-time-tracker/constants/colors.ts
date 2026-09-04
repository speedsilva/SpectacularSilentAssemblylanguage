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
