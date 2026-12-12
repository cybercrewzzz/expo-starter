import { ActivityIndicator, Pressable, Text } from 'react-native';
import { StyleSheet, useUnistyles } from 'react-native-unistyles';

export interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  loading?: boolean;
  /** Read by screen readers after the label, when the result of pressing isn't obvious. */
  hint?: string;
  /** For a button that is one choice among several (announced as selected). */
  selected?: boolean;
  /** Stable id for end-to-end tests (Maestro `tapOn: { id }`). */
  testID?: string;
}

/**
 * A button screen readers can name: role, label and state are always set. The minimum height
 * keeps the touch target at 48 dp or more (Android's minimum; iOS asks for 44 pt).
 */
export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  hint,
  selected,
  testID,
}: ButtonProps) {
  const { theme } = useUnistyles();
  const inactive = disabled || loading;
  styles.useVariants({ variant, inactive });

  return (
    <Pressable
      role="button"
      testID={testID}
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ disabled: inactive, busy: loading, selected }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? theme.colors.text.onAction : theme.colors.action.onSecondary}
        />
      ) : (
        <Text style={styles.label} maxFontSizeMultiplier={theme.typography.label.maxFontSizeMultiplier}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create((theme) => ({
  button: {
    minHeight: 48,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    variants: {
      variant: {
        primary: { backgroundColor: theme.colors.action.primary },
        secondary: { backgroundColor: theme.colors.action.secondary },
      },
      inactive: {
        true: { opacity: 0.5 },
        false: {},
      },
    },
  },
  pressed: {
    variants: {
      variant: {
        primary: { backgroundColor: theme.colors.action.primaryPressed },
        secondary: { backgroundColor: theme.colors.action.secondaryPressed },
      },
    },
  },
  label: {
    ...theme.typography.label.style,
    variants: {
      variant: {
        primary: { color: theme.colors.text.onAction },
        secondary: { color: theme.colors.action.onSecondary },
      },
    },
  },
}));
