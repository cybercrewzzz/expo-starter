/**
 * Neutral (grey) scale: backgrounds, surfaces, text and borders.
 *
 * Layer 1 of 3. Palettes hold raw colours only; nothing outside `src/theme/roles` may import them.
 *   ❌ <Text style={{ color: neutral[600] }}>          a component reading a palette
 *   ✅ <Text style={{ color: theme.colors.text.secondary }}>
 */
export const neutral = {
  0: '#ffffff',
  50: '#f7f7f8',
  100: '#eeeef0',
  200: '#dcdce0',
  300: '#c2c2c8',
  400: '#9b9ba3',
  500: '#6e6e77',
  600: '#55555d',
  700: '#424249',
  800: '#2c2c31',
  900: '#1c1c20',
  950: '#111114',
} as const;
