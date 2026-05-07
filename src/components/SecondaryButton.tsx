import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

export function SecondaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress}>
      {({ pressed }) => <Text style={[styles.buttonText, pressed && styles.buttonTextPressed]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  buttonText: {
    backgroundColor: '#F0EFEA',
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
    borderRadius: radius.button,
    textAlign: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.section,
    overflow: 'hidden',
  },
  buttonTextPressed: {
    transform: [{ scale: 0.95 }],
  },
});
