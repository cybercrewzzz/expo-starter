/**
 * Status scales: error (red), success (green), warning (amber), info (blue).
 * Only the shades the roles use are listed; add a shade here before a role needs it.
 */
export const red = {
  50: '#fef2f2',
  300: '#f8a5a5',
  700: '#b42323',
  950: '#3a0c0c',
} as const;

export const green = {
  50: '#effaf2',
  300: '#86d9a0',
  700: '#17703a',
  950: '#082614',
} as const;

export const amber = {
  50: '#fff8eb',
  300: '#f9c56b',
  700: '#8a5300',
  950: '#2e1b00',
} as const;

export const blue = {
  50: '#eff5ff',
  300: '#93b8ff',
  700: '#1f4fc2',
  950: '#0b1d45',
} as const;
