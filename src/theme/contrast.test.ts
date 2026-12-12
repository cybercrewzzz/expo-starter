import { contrastPairs } from './appTheme';
import { colorAt, contrastRatio, MIN_RATIO } from './contrast';
import { dark } from './roles/dark';
import { light } from './roles/light';

describe('contrastRatio', () => {
  it('matches the WCAG extremes', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 5);
    expect(contrastRatio('#777777', '#777777')).toBe(1);
  });

  it('rejects colours it cannot check', () => {
    expect(() => contrastRatio('rgba(0,0,0,0.5)', '#ffffff')).toThrow();
  });
});

describe.each([light, dark])('$name theme', (theme) => {
  it.each(contrastPairs)('%s on %s meets the %s minimum', (fg, bg, kind) => {
    const ratio = contrastRatio(colorAt(theme.colors, fg), colorAt(theme.colors, bg));
    expect(ratio).toBeGreaterThanOrEqual(MIN_RATIO[kind]);
  });
});
