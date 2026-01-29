import nearestColor from 'nearest-color';

// Basic CSS color names for nearest-color matching
const colors = {
  red: '#FF0000',
  orange: '#FFA500',
  yellow: '#FFFF00',
  green: '#008000',
  blue: '#0000FF',
  indigo: '#4B0082',
  violet: '#EE82EE',
  purple: '#800080',
  pink: '#FFC0CB',
  brown: '#A52A2A',
  black: '#000000',
  white: '#FFFFFF',
  gray: '#808080',
  grey: '#808080',
  cyan: '#00FFFF',
  magenta: '#FF00FF',
  lime: '#00FF00',
  maroon: '#800000',
  navy: '#000080',
  olive: '#808000',
  teal: '#008080',
  aqua: '#00FFFF',
  silver: '#C0C0C0',
  fuchsia: '#FF00FF',
  coral: '#FF7F50',
  salmon: '#FA8072',
  gold: '#FFD700',
  khaki: '#F0E68C',
  lavender: '#E6E6FA',
  plum: '#DDA0DD',
  beige: '#F5F5DC',
  mint: '#98FF98',
  turquoise: '#40E0D0',
  sky: '#87CEEB',
  peach: '#FFDAB9',
  rose: '#FF007F',
  crimson: '#DC143C',
  scarlet: '#FF2400',
  burgundy: '#800020',
  emerald: '#50C878',
  jade: '#00A86B',
  azure: '#007FFF',
  sapphire: '#0F52BA',
  ivory: '#FFFFF0',
  cream: '#FFFDD0',
  tan: '#D2B48C',
  bronze: '#CD7F32',
  copper: '#B87333',
  charcoal: '#36454F',
};

const nearest = nearestColor.from(colors);

/**
 * Converts a hex color to the nearest CSS color name
 * @param hex - Hex color string (with or without #)
 * @returns The nearest color name
 */
export function hexToColorName(hex: string): string {
  // Ensure hex has # prefix
  const formattedHex = hex.startsWith('#') ? hex : `#${hex}`;

  try {
    const match = nearest(formattedHex);
    return match?.name || 'gray';
  } catch (error) {
    console.error('Error converting hex to color name:', error);
    return 'gray';
  }
}
