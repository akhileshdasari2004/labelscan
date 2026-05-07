import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SoftCard } from '../../components/SoftCard';
import { useAppState } from '../../context/AppContext';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { RootStackParamList } from '../../navigation/types';

const goalOptions = ['Weight Loss', 'Muscle Gain', 'Sugar Control', 'Clean Eating', 'Heart Health', 'Low Sodium'];
const dietaryOptions = ['Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free'];

export function ProfileScreen() {
  const { profile, updateProfile } = useAppState();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const toggleGoal = async (goal: string) => {
    const nextGoals = profile.goals.includes(goal) ? profile.goals.filter((g) => g !== goal) : [...profile.goals, goal];
    await updateProfile({ goals: nextGoals });
  };

  const togglePreference = async (pref: string) => {
    const nextPrefs = profile.dietaryPreferences.includes(pref)
      ? profile.dietaryPreferences.filter((p) => p !== pref)
      : [...profile.dietaryPreferences, pref];
    await updateProfile({ dietaryPreferences: nextPrefs });
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profile</Text>
      <SoftCard>
        <Text style={styles.sectionTitle}>Goals</Text>
        <View style={styles.goalsWrap}>
          {goalOptions.map((goal) => (
            <Pressable key={goal} onPress={() => toggleGoal(goal)} style={[styles.goalPill, profile.goals.includes(goal) && styles.goalPillActive]}>
              <Text style={[styles.goalText, profile.goals.includes(goal) && styles.goalTextActive]}>{goal}</Text>
            </Pressable>
          ))}
        </View>
      </SoftCard>

      <SoftCard>
        <Text style={styles.sectionTitle}>Calories</Text>
        <Text style={styles.calorie}>{profile.calorieTarget} kcal/day</Text>
        <Slider
          minimumValue={1200}
          maximumValue={4000}
          step={10}
          value={profile.calorieTarget}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors.border}
          onValueChange={(value) => updateProfile({ calorieTarget: Math.round(value) })}
        />
      </SoftCard>

      <SoftCard>
        <Text style={styles.sectionTitle}>Stats</Text>
        <Text style={styles.statLine}>Total scans: {profile.totalScans}</Text>
        <Text style={styles.statLine}>Safe: {profile.safeCount}</Text>
        <Text style={styles.statLine}>Skip: {profile.skipCount}</Text>
        <Text style={styles.statLine}>Borderline: {profile.borderlineCount}</Text>
      </SoftCard>

      <SoftCard>
        <Text style={styles.sectionTitle}>Dietary Preferences</Text>
        <View style={styles.goalsWrap}>
          {dietaryOptions.map((pref) => (
            <Pressable key={pref} onPress={() => togglePreference(pref)} style={[styles.goalPill, profile.dietaryPreferences.includes(pref) && styles.goalPillActive]}>
              <Text style={[styles.goalText, profile.dietaryPreferences.includes(pref) && styles.goalTextActive]}>{pref}</Text>
            </Pressable>
          ))}
        </View>
      </SoftCard>

      <Pressable onPress={() => navigation.navigate('Settings')}>
        <SoftCard><Text style={styles.sectionTitle}>Open Settings</Text></SoftCard>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.screen, gap: spacing.md },
  title: { ...typography.h2, color: colors.textPrimary },
  sectionTitle: { ...typography.h3, color: colors.textPrimary, marginBottom: spacing.sm },
  goalsWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  goalPill: {
    paddingVertical: spacing.tight,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.tight,
    marginBottom: spacing.tight,
    backgroundColor: colors.surface,
  },
  goalPillActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  goalText: { color: colors.textSecondary, fontWeight: '600' },
  goalTextActive: { color: colors.textPrimary },
  calorie: { fontSize: 30, fontWeight: '700', color: colors.textPrimary },
  statLine: { ...typography.body, color: colors.textSecondary, marginBottom: spacing.tight },
});
