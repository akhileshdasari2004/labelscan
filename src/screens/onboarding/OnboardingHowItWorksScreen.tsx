import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SoftCard } from '../../components/SoftCard';
import { colors, spacing, typography } from '../../constants/theme';
import { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'OnboardingHow'>;

export function OnboardingHowItWorksScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>How it works</Text>
      <SoftCard><Text style={styles.step}>1. Scan a food label</Text></SoftCard>
      <SoftCard><Text style={styles.step}>2. AI checks expiry, ingredients, calories, sugar</Text></SoftCard>
      <SoftCard><Text style={styles.step}>3. Get BUY / SKIP / BORDERLINE recommendation</Text></SoftCard>
      <PrimaryButton title="Continue" onPress={() => navigation.navigate('OnboardingGoals')} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background, padding: spacing.screen, gap: spacing.md, justifyContent: 'center' },
  title: { ...typography.h2, color: colors.textPrimary },
  step: { ...typography.body, color: colors.textPrimary },
});
