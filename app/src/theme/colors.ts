const lightColors = {
  // Base colors
  background: '#F7F8F5',
  foreground: '#17231D',

  // Card colors
  card: '#FFFFFF',
  cardForeground: '#17231D',

  // Popover colors
  popover: '#FFFFFF',
  popoverForeground: '#17231D',

  // Primary colors
  primary: '#16845B',
  primaryForeground: '#FFFFFF',

  // Secondary colors
  secondary: '#F0F3EE',
  secondaryForeground: '#17231D',

  // Muted colors
  muted: '#F0F3EE',
  mutedForeground: '#8A948E',

  // Accent colors
  accent: '#E3F3EB',
  accentForeground: '#116B49',

  // Destructive colors
  destructive: '#D65B55',
  destructiveForeground: '#FFFFFF',

  // Border and input
  border: '#E8ECE8',
  input: '#E8ECE8',
  ring: '#16845B',

  // Text colors
  text: '#17231D',
  textMuted: '#5A655F',

  // Legacy support for existing components
  tint: '#16845B',
  icon: '#5A655F',
  tabIconDefault: '#8A948E',
  tabIconSelected: '#16845B',

  // Default buttons, links, Send button, selected tabs
  blue: '#16845B',

  // Success states, FaceTime buttons, completed tasks
  green: '#16845B',

  // Delete buttons, error states, critical alerts
  red: '#D65B55',

  // VoiceOver highlights, warning states
  orange: '#D99A36',

  // Notes app accent, Reminders highlights
  yellow: '#D99A36',

  // Pink accent color for various UI elements
  pink: '#D65B55',

  // Purple accent for creative apps and features
  purple: '#16845B',

  // Teal accent for communication features
  teal: '#16845B',

  // Indigo accent for system features
  indigo: '#16845B',

  // Semantic states
  success: '#16845B',
  successForeground: '#ffffff',
  warning: '#D99A36',
  warningForeground: '#17231D',
  info: '#16845B',
  infoForeground: '#ffffff',
  error: '#D65B55',
  errorForeground: '#ffffff',
};

const darkColors = {
  // Base colors
  background: '#101713',
  foreground: '#F0F5F1',

  // Card colors
  card: '#18221C',
  cardForeground: '#F0F5F1',

  // Popover colors
  popover: '#18221C',
  popoverForeground: '#F0F5F1',

  // Primary colors
  primary: '#53D69A',
  primaryForeground: '#0B2016',

  // Secondary colors
  secondary: '#202C24',
  secondaryForeground: '#F0F5F1',

  // Muted colors
  muted: '#202C24',
  mutedForeground: '#718078',

  // Accent colors
  accent: '#203E30',
  accentForeground: '#53D69A',

  // Destructive colors
  destructive: '#FF7770',
  destructiveForeground: '#0B2016',

  // Border and input - using alpha values for better blending
  border: '#2A3930',
  input: '#2A3930',
  ring: '#53D69A',

  // Text colors
  text: '#F0F5F1',
  textMuted: '#94A49A',

  // Legacy support for existing components
  tint: '#53D69A',
  icon: '#94A49A',
  tabIconDefault: '#718078',
  tabIconSelected: '#53D69A',

  // Default buttons, links, Send button, selected tabs
  blue: '#53D69A',

  // Success states, FaceTime buttons, completed tasks
  green: '#53D69A',

  // Delete buttons, error states, critical alerts
  red: '#FF7770',

  // VoiceOver highlights, warning states
  orange: '#F2BB62',

  // Notes app accent, Reminders highlights
  yellow: '#F2BB62',

  // Pink accent color for various UI elements
  pink: '#FF7770',

  // Purple accent for creative apps and features
  purple: '#53D69A',

  // Teal accent for communication features
  teal: '#53D69A',

  // Indigo accent for system features
  indigo: '#53D69A',

  // Semantic states
  success: '#53D69A',
  successForeground: '#0B2016',
  warning: '#F2BB62',
  warningForeground: '#0B2016',
  info: '#53D69A',
  infoForeground: '#0B2016',
  error: '#FF7770',
  errorForeground: '#0B2016',
};

export const Colors = {
  light: lightColors,
  dark: darkColors,
};

// Export individual color schemes for easier access
export { darkColors, lightColors };

// Utility type for color keys
export type ColorKeys = keyof typeof lightColors;

// Helper function to get color with opacity (useful for React Native)
export const withOpacity = (color: string, opacity: number) => {
  // Handle rgba colors
  if (color.startsWith('rgba')) {
    return color;
  }

  // Handle hex colors
  if (color.startsWith('#')) {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }

  return color;
};
