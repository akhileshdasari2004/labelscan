import { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { useAppState } from '../../context/AppContext';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SoftCard } from '../../components/SoftCard';

const goals = ['Weight Loss', 'Muscle Gain', 'Sugar Control', 'Clean Eating', 'Heart Health', 'Low Sodium'];

export function OnboardingScreen({ onDone }: { onDone: () => void }) {
  const { profile, updateProfile } = useAppState();
  const [selected, setSelected] = useState<string[]>(profile.goals);
  const [calories, setCalories] = useState(profile.calorieTarget);
  const greeting = useMemo(() => 'Your Pocket Nutrition', []);

  const toggleGoal = (goal: string) => {
    setSelected((prev) => (prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]));
  };

  const finish = async () => {
    await updateProfile({ goals: selected, calorieTarget: calories, hasCompletedOnboarding: true });
    onDone();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200' }} style={styles.hero} />
      <Text style={styles.title}>{greeting}</Text>
      <Text style={styles.subtitle}>AI-powered label scanning in seconds.</Text>

      <SoftCard>
        <Text style={styles.cardTitle}>Your goals</Text>
        <View style={styles.goalsWrap}>
          {goals.map((goal) => (
            <Pressable key={goal} onPress={() => toggleGoal(goal)} style={[styles.goalPill, selected.includes(goal) && styles.goalPillActive]}>
              <Text style={[styles.goalText, selected.includes(goal) && styles.goalTextActive]}>{goal}</Text>
            </Pressable>
          ))}
        </View>
      </SoftCard>

      <SoftCard>
        <Text style={styles.cardTitle}>Daily calorie target</Text>
        <Text style={styles.calorie}>{calories} kcal</Text>
        <Slider
          style={{ width: '100%' }}
          minimumValue={1200}
          maximumValue={4000}
          step={10}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors.border}
          value={calories}
          onValueChange={(v) => setCalories(Math.round(v))}
        />
      </SoftCard>

      <PrimaryButton title="Start Scanning" onPress={finish} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: colors.background, padding: spacing.screen, gap: spacing.md },
  hero: { width: '100%', height: 240, borderRadius: radius.image },
  title: { ...typography.h1, color: colors.textPrimary },
  subtitle: { ...typography.body, color: colors.textSecondary },
  cardTitle: { ...typography.h3, color: colors.textPrimary, marginBottom: spacing.sm },
  goalsWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  goalPill: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    paddingVertical: spacing.tight,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    marginRight: spacing.tight,
    marginBottom: spacing.tight,
  },
  goalPillActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  goalText: { color: colors.textSecondary, fontSize: 14, fontWeight: '600' },
  goalTextActive: { color: colors.textPrimary },
  calorie: { fontSize: 32, fontWeight: '700', marginBottom: spacing.tight, color: colors.textPrimary },
});
