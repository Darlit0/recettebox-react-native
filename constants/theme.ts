import { Platform } from 'react-native';

export const Palette = {
  primary: '#E8A040',   // golden orange
  secondary: '#C85A2A', // red-orange
  accent: '#4A7C59',    // green
  brown: '#2C1810',     // dark brown
  card: '#F5EBE0',      // light beige
};

export const Colors = {
  light: {
    text: '#2C1810',
    background: '#FDF6EE',
    tint: Palette.primary,
    icon: '#8B5E3C',
    tabIconDefault: '#8B5E3C',
    tabIconSelected: Palette.primary,
    card: '#FFFFFF',
    cardBorder: '#EDD9C0',
    subtitle: '#7A5C44',
  },
  dark: {
    text: '#F5EBE0',
    background: '#1A0E08',
    tint: Palette.primary,
    icon: '#C49A6C',
    tabIconDefault: '#C49A6C',
    tabIconSelected: Palette.primary,
    card: '#2C1810',
    cardBorder: '#4A2E1A',
    subtitle: '#C49A6C',
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
