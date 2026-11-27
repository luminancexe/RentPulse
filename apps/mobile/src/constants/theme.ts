/**
 * RentPulse Mobile Design Tokens
 * 100% Consistent with RentPulse Web Editorial Design System
 * (Tailwind config: #FAF8F5 canvas, #2C4A3E forest, #BD5338 terracotta, subtle hairlines)
 */

export const THEME = {
  colors: {
    // Primary Backgrounds
    canvas: "#FAF8F5",       // Warm Alabaster canvas
    surface: "#FFFFFF",      // Pure White card surface
    surfaceSubtle: "#F9F7F4",
    mutedSand: "#F3EFEA",    // Soft Sand for segmented controls & containers

    // Component Aliases (for clean backwards-compatibility)
    card: "#FFFFFF",
    cardMuted: "#F3EFEA",

    // Borders & Hairlines (Never harsh thick black lines)
    hairline: "rgba(28, 26, 23, 0.08)",
    hairlineSubtle: "rgba(28, 26, 23, 0.04)",
    hairlineHover: "rgba(28, 26, 23, 0.16)",
    hairlineFocus: "rgba(44, 74, 62, 0.4)",
    borderDark: "rgba(28, 26, 23, 0.08)", // Refined hairline across all components

    // Inks (Typography)
    inkPrimary: "#1C1A17",   // Deep Charcoal ink
    inkSecondary: "#736B64", // Warm Slate secondary
    inkTertiary: "#A39B92",  // Muted Taupe placeholder/subtitles
    textPrimary: "#1C1A17",
    textMuted: "#736B64",
    textTertiary: "#A39B92",

    // Brand Accents (Exact matches from web /globals.css)
    forest: "#2C4A3E",       // Signature Forest Green
    forestGreen: "#2C4A3E",
    forestHover: "#233B31",
    forestLight: "#EBF2EE",  // Verified badge background
    forestLighter: "#F4F8F6",

    terracotta: "#BD5338",   // Warm Terracotta accent
    terracottaLight: "#FDF2EE", // Warning/attention pill background
    terracottaDark: "#9E4029",

    // Soft pastels mapped to refined luxury web tints
    mint: "#2C4A3E",
    mintLight: "#EBF2EE",
    peach: "#BD5338",
    peachLight: "#FDF2EE",
    lavender: "#7C3AED",
    lavenderLight: "#F3E8FF",
    yellow: "#D97706",
    yellowLight: "#FEF9EE",
    blue: "#0084FF",
    blueLight: "#EBF5FF",

    // Functional & Transit Accents
    accentBlue: "#0084FF",
    accentBlueLight: "#EBF5FF",
    accentAmber: "#D97706",
    accentAmberLight: "#FEF3C7",
    accentPurple: "#7C3AED",
    accentPurpleLight: "#F3E8FF",

    statusSuccess: "#2C4A3E",
    statusWarning: "#D97706",
    statusError: "#BD5338",
  },
  shadows: {
    // Ambient Soft Shadows (Never hard offset black drops)
    subtle: {
      shadowColor: "#1C1A17",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 6,
      elevation: 1,
    },
    card: {
      shadowColor: "#1C1A17",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 14,
      elevation: 2,
    },
    elevated: {
      shadowColor: "#1C1A17",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 24,
      elevation: 4,
    },
    drawer: {
      shadowColor: "#1C1A17",
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.08,
      shadowRadius: 20,
      elevation: 8,
    },
  },
  radii: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 22,
    xxl: 28,
    pill: 999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 28,
    xxxl: 36,
  },
};
