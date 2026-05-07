import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, shadow, spacing } from '../constants/theme';

export function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => <Text style={[styles.buttonText, pressed && styles.buttonTextPressed]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buttonText: {
    backgroundColor: colors.accent,
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
    borderRadius: radius.button,
    textAlign: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.section,
    overflow: 'hidden',
    ...shadow,
  },
  buttonTextPressed: {
    transform: [{ scale: 0.95 }],
  },
});
