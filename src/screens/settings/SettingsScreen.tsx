import { ScrollView, StyleSheet, Text } from 'react-native';
import { useAppState } from '../../context/AppContext';
import { SoftCard } from '../../components/SoftCard';
import { colors, spacing, typography } from '../../constants/theme';

export function SettingsScreen() {
  const { profile, updateProfile } = useAppState();
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Settings</Text>
      <SoftCard><Text style={styles.row}>Subscription: {profile.plan.toUpperCase()}</Text></SoftCard>
      <SoftCard><Text style={styles.row}>Privacy policy</Text></SoftCard>
      <SoftCard><Text style={styles.row}>Terms</Text></SoftCard>
      <SoftCard><Text style={styles.row}>Support</Text></SoftCard>
      <SoftCard><Text style={styles.row} onPress={() => updateProfile({ isAuthenticated: false, hasCompletedOnboarding: false })}>Logout</Text></SoftCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.screen, gap: spacing.md },
  title: { ...typography.h2, color: colors.textPrimary },
  row: { ...typography.body, color: colors.textPrimary },
});
