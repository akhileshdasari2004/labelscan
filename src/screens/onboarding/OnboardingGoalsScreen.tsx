import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { useAppState } from '../../context/AppContext';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SoftCard } from '../../components/SoftCard';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { RootStackParamList } from '../../navigation/types';

const goals = ['Low sugar', 'Low calorie', 'No preservatives', 'No artificial colors', 'No seed oils', 'No MSG', 'Clean label only'];

type Props = NativeStackScreenProps<RootStackParamList, 'OnboardingGoals'>;

export function OnboardingGoalsScreen({ navigation }: Props) {
  const { profile, updateProfile } = useAppState();
  const [selected, setSelected] = useState<string[]>(profile.goals);
  const [calories, setCalories] = useState(profile.calorieTarget);

  const toggle = (goal: string) => {
    setSelected((p) => (p.includes(goal) ? p.filter((g) => g !== goal) : [...p, goal]));
  };

  const finish = async () => {
    await updateProfile({ goals: selected, calorieTarget: calories, hasCompletedOnboarding: true });
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>What matters to you?</Text>
      <SoftCard>
        <View style={styles.wrap}>
          {goals.map((goal) => (
            <Pressable key={goal} onPress={() => toggle(goal)} style={[styles.pill, selected.includes(goal) && styles.pillActive]}>
              <Text style={[styles.pillText, selected.includes(goal) && styles.pillTextActive]}>{goal}</Text>
            </Pressable>
          ))}
        </View>
      </SoftCard>
      <SoftCard>
        <Text style={styles.cal}>{calories} kcal</Text>
        <Slider
          value={calories}
          minimumValue={1200}
          maximumValue={4000}
          step={10}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors.border}
          onValueChange={(v) => setCalories(Math.round(v))}
        />
        <Text style={styles.note}>You can change these anytime.</Text>
      </SoftCard>
      <PrimaryButton title="Start Scanning" onPress={finish} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.screen, gap: spacing.md },
  title: { ...typography.h2, color: colors.textPrimary },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  pill: { paddingVertical: spacing.tight, paddingHorizontal: spacing.md, borderRadius: radius.pill, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, marginRight: spacing.tight, marginBottom: spacing.tight },
  pillActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  pillText: { color: colors.textSecondary, fontWeight: '600' },
  pillTextActive: { color: colors.textPrimary },
  cal: { fontSize: 32, fontWeight: '700', color: colors.textPrimary },
  note: { ...typography.caption, color: colors.textMuted },
});
