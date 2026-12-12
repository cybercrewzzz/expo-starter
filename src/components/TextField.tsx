import { useId } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export interface TextFieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  /** Shown under the field and read by screen readers. */
  error?: string;
}

/** A labelled input: the visible label is also the accessible name, and the error is announced. */
export function TextField({ label, error, ...input }: TextFieldProps) {
  const { theme } = useUnistyles();
  const id = useId();
  styles.useVariants({ invalid: Boolean(error) });

  return (
    <View style={styles.field}>
      <Text nativeID={id} style={styles.label} maxFontSizeMultiplier={theme.typography.label.maxFontSizeMultiplier}>
        {label}
      </Text>
      <TextInput
        accessibilityLabel={label}
        aria-labelledby={id}
        accessibilityState={{ disabled: input.editable === false }}
        placeholderTextColor={theme.colors.components.input.placeholder}
        maxFontSizeMultiplier={theme.typography.body.maxFontSizeMultiplier}
        style={styles.input}
        {...input}
      />
      {error ? (
        <Text role="alert" aria-live="polite" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  field: { gap: theme.spacing.xs },
  label: { ...theme.typography.label.style, color: theme.colors.text.primary },
  input: {
    ...theme.typography.body.style,
    minHeight: 48,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.components.input.background,
    variants: {
      invalid: {
        true: { borderColor: theme.colors.state.error },
        false: { borderColor: theme.colors.components.input.border },
      },
    },
  },
  error: { ...theme.typography.footnote.style, color: theme.colors.state.error },
}));
