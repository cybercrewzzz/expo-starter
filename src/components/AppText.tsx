import { Text, type TextProps } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

import type { TypographyRole } from '@/theme/tokens/typography';

type Tone = 'primary' | 'secondary' | 'tertiary' | 'link' | 'error' | 'success';

export interface AppTextProps extends TextProps {
  variant?: TypographyRole;
  tone?: Tone;
}

const HEADINGS: readonly TypographyRole[] = ['largeTitle', 'title', 'headline'];

/**
 * All text goes through AppText: the style and the font-scaling limit come from the type ramp,
 * the colour from a text role. Titles are announced as headings by screen readers.
 */
export function AppText({ variant = 'body', tone = 'primary', style, ...rest }: AppTextProps) {
  const { theme } = useUnistyles();
  styles.useVariants({ tone });
  return (
    <Text
      role={HEADINGS.includes(variant) ? 'heading' : undefined}
      maxFontSizeMultiplier={theme.typography[variant].maxFontSizeMultiplier}
      style={[theme.typography[variant].style, styles.text, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  text: {
    variants: {
      tone: {
        primary: { color: theme.colors.text.primary },
        secondary: { color: theme.colors.text.secondary },
        tertiary: { color: theme.colors.text.tertiary },
        link: { color: theme.colors.text.link },
        error: { color: theme.colors.state.error },
        success: { color: theme.colors.state.success },
      },
    },
  },
}));
