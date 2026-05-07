import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SecondaryButton } from '../../components/SecondaryButton';
import { SoftCard } from '../../components/SoftCard';
import { colors, spacing, typography } from '../../constants/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'FreeLimit'>;

export function FreeLimitScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <SoftCard style={styles.card}>
        <Text style={styles.title}>You've reached today's free scan limit.</Text>
        <Text style={styles.body}>Upgrade for unlimited scans, advanced insights, weekly summaries, and full history.</Text>
        <PrimaryButton title="Upgrade to Pro" onPress={() => navigation.navigate('Pricing')} />
        <SecondaryButton title="Back to app" onPress={() => navigation.goBack()} />
      </SoftCard>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: spacing.screen },
  card: { gap: spacing.md },
  title: { ...typography.h2, color: colors.textPrimary },
  body: { ...typography.body, color: colors.textSecondary },
});
