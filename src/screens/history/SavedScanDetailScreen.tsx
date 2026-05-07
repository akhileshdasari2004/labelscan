import { Image, ScrollView, StyleSheet, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { colors, spacing, typography } from '../../constants/theme';
import { SoftCard } from '../../components/SoftCard';
import { VerdictBadge } from '../../components/VerdictBadge';

type Props = NativeStackScreenProps<RootStackParamList, 'SavedScanDetail'>;

export function SavedScanDetailScreen({ route }: Props) {
  const { scan } = route.params;
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Image source={{ uri: scan.imageUri }} style={styles.image} />
      <SoftCard><VerdictBadge verdict={scan.verdict} large /><Text style={styles.text}>{scan.reason}</Text></SoftCard>
      <SoftCard><Text style={styles.text}>Expiry: {scan.expiryDate ?? 'Not found'}</Text><Text style={styles.text}>Days Remaining: {scan.daysRemaining ?? '-'}</Text></SoftCard>
      <SoftCard><Text style={styles.text}>Calories {scan.calories} | Sugar {scan.sugar}g | Fat {scan.fat}g | Protein {scan.protein}g</Text></SoftCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.screen, gap: spacing.md },
  image: { width: '100%', height: 280, borderRadius: 24 },
  text: { ...typography.body, color: colors.textPrimary, marginTop: spacing.tight },
});
