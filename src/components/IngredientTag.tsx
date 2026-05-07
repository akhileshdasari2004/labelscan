import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

export function IngredientTag({
  label,
  flagged = false,
  onPress,
}: {
  label: string;
  flagged?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.tag, flagged && styles.flagged]}>
      <Text style={[styles.text, flagged && styles.flaggedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tag: {
    borderRadius: radius.pill,
    paddingVertical: spacing.tight,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.tight,
    marginBottom: spacing.tight,
  },
  flagged: {
    backgroundColor: '#FFEDEA',
    borderColor: '#FFD1CB',
  },
  text: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  flaggedText: {
    color: colors.danger,
  },
});
