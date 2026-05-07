import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, shadow, spacing } from '../constants/theme';

export function FloatingStatChip({
  icon,
  label,
  value,
  delay: _delay = 0,
}: {
  icon: string;
  label: string;
  value: string;
  delay?: number;
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingVertical: spacing.tight,
    paddingHorizontal: spacing.sm,
    gap: spacing.micro,
    ...shadow,
  },
  icon: { fontSize: 12 },
  label: { color: colors.textSecondary, fontSize: 12 },
  value: { color: colors.textPrimary, fontSize: 12, fontWeight: '700' },
});
