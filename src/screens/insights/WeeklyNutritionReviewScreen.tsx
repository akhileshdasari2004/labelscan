import { ScrollView, StyleSheet, Text } from 'react-native';
import { colors, spacing, typography } from '../../constants/theme';
import { SoftCard } from '../../components/SoftCard';

export function WeeklyNutritionReviewScreen() {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Weekly Nutrition Review</Text>
      <SoftCard><Text style={styles.body}>Frequently scanned foods: Yogurt, Granola, Protein bars.</Text></SoftCard>
      <SoftCard><Text style={styles.body}>Common ingredient concerns: Added sugar, preservatives.</Text></SoftCard>
      <SoftCard><Text style={styles.body}>Supportive suggestion: Choose one lower-sugar alternative this week.</Text></SoftCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.screen, gap: spacing.md },
  title: { ...typography.h2, color: colors.textPrimary },
  body: { ...typography.body, color: colors.textSecondary },
});
