import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ProgressRing } from '../../components/ProgressRing';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SoftCard } from '../../components/SoftCard';
import { useAppState } from '../../context/AppContext';
import { colors, spacing, typography } from '../../constants/theme';
import { RootStackParamList } from '../../navigation/types';

export function HomeScreen() {
  const { profile } = useAppState();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const consumed = Math.round(profile.calorieTarget * 0.49);

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Let's track your progress</Text>
      <SoftCard>
        <Text style={styles.subTitle}>Energy Total</Text>
        <ProgressRing value={consumed} max={profile.calorieTarget} />
      </SoftCard>
      <SoftCard>
        <Text style={styles.subTitle}>Today</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Target</Text>
          <Text style={styles.value}>{profile.calorieTarget} kcal</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Consumed</Text>
          <Text style={styles.value}>{consumed} kcal</Text>
        </View>
      </SoftCard>
      <PrimaryButton title="Weekly Nutrition Review" onPress={() => navigation.navigate('WeeklyReview')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.screen, gap: spacing.md },
  title: { ...typography.h2, color: colors.textPrimary },
  subTitle: { ...typography.h3, color: colors.textPrimary, marginBottom: spacing.md },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.tight },
  label: { ...typography.body, color: colors.textSecondary },
  value: { ...typography.body, color: colors.textPrimary, fontWeight: '700' },
});
