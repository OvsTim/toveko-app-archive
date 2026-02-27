/** Товеко UI Kit v2 (Figma) – colors, spacing, typography, radius. */

/** Neutral palette (neutral.50–950) */
export const neutral = {
  50: '#FAFAFA',
  100: '#F5F5F5',
  200: '#E5E5E5',
  300: '#D4D4D4',
  400: '#A3A3A3',
  500: '#737373',
  600: '#525252',
  700: '#404040',
  800: '#262626',
  900: '#171717',
  950: '#0A0A0A',
} as const;

/** Semantic colors */
export const colors = {
  text: {
    primary: neutral[950],
    secondary: neutral[500],
    placeholder: neutral[400],
    error: '#DC2626',
    inverse: '#FFFFFF',
    teritary:'#A3A3A3',
  },
  border: {
    default: neutral[200],
    focus: neutral[950],
    error: '#DC2626',
    success: '#22C55E',
  },
  background: {
    input: '#FFFFFF',
    inputDisabled: neutral[100],
    button: neutral[950],
    buttonDisabled: neutral[400],
    bg:'#FFFFFF'
  },
} as const;

/** Spacing scale (px). Figma: spacing.0.5x → spacing.16x */
export const spacing = {
  /** 2px */
  '0.5x': 2,
  /** 4px */
  x: 4,
  /** 6px */
  '1.5x': 6,
  /** 8px */
  '2x': 8,
  /** 10px */
  '2.5x': 10,
  /** 12px */
  '3x': 12,
  /** 16px */
  '4x': 16,
  /** 20px */
  '5x': 20,
  /** 24px */
  '6x': 24,
  /** 28px */
  '7x': 28,
  /** 32px */
  '8x': 32,
  /** 40px */
  '10x': 40,
  /** 48px */
  '12x': 48,
  /** 64px */
  '16x': 64,
  /** Semantic aliases */
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  large: 80,
} as const;

/** Radius tokens. Figma: rounded.none → rounded.full */
export const radius = {
  none: 0,
  xs: 2,
  s: 4,
  m: 6,
  l: 8,
  xl: 12,
  '2xl': 16,
  '3xl': 20,
  full: 9999,
} as const;

/** Typography – Mobile specs, Inter. */
export const typography = {
  fontFamily: {
    default: 'Inter',
    medium: 'Inter-Medium',
  },
  fontSize: {
    /** Meta/Caption mobile */
    xs: 11,
    /** UI Label/Small, Meta/Caption desktop */
    sm: 12,
    /** UI Label/Medium, Body */
    md: 14,
    /** Heading/Block */
    block: 15,
    /** Heading/Section, UI Label/Large */
    lg: 16,
    /** Heading/Page */
    xl: 20,
    /** Large display */
    '2xl': 24,
  },
  lineHeight: {
    xs: 18,
    sm: 16,
    md: 20,
    block: 18,
    lg: 20,
    xl: 24,
    '2xl': 28,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
} as const;
