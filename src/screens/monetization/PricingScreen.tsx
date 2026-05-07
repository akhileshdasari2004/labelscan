import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SoftCard } from '../../components/SoftCard';
import { colors, spacing, typography } from '../../constants/theme';
import { useAppState } from '../../context/AppContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Pricing'>;

export function PricingScreen({ navigation }: Props) {
  const { updateProfile } = useAppState();
  const upgrade = async () => {
    await updateProfile({ plan: 'pro' });
    navigation.replace('UpgradeSuccess');
  };

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Choose your plan</Text>
      <SoftCard><Text style={styles.h}>Free</Text><Text style={styles.b}>Limited daily scans, basic analysis</Text></SoftCard>
      <SoftCard><Text style={styles.h}>Pro</Text><Text style={styles.b}>Unlimited scanning, weekly reports, priority AI, unlimited history</Text></SoftCard>
      <PrimaryButton title="Upgrade" onPress={upgrade} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background, padding: spacing.screen, gap: spacing.md },
  title: { ...typography.h2, color: colors.textPrimary },
  h: { ...typography.h3, color: colors.textPrimary },
  b: { ...typography.body, color: colors.textSecondary, marginTop: spacing.tight },
});
