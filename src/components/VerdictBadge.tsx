import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import { Verdict } from '../types';

const map = {
  BUY: colors.safe,
  SKIP: colors.danger,
  'YOUR CALL': colors.borderline,
};

export function VerdictBadge({ verdict, large = false }: { verdict: Verdict; large?: boolean }) {
  return (
    <View style={[styles.badge, { backgroundColor: map[verdict] }]}>
      <Text style={[styles.text, large && styles.large]}>{verdict}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingVertical: spacing.tight,
    paddingHorizontal: spacing.md,
  },
  text: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: '700',
  },
  large: {
    fontSize: 15,
  },
});
