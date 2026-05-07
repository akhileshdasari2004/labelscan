import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SecondaryButton } from '../../components/SecondaryButton';
import { FloatingStatChip } from '../../components/FloatingStatChip';
import { SoftCard } from '../../components/SoftCard';
import { colors, spacing, typography } from '../../constants/theme';
import { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Landing'>;

export function LandingScreen({ navigation }: Props) {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <View>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200' }} style={styles.hero} />
        <View style={styles.chipA}><FloatingStatChip icon="🔥" label="Calories" value="220 kcal" /></View>
        <View style={styles.chipB}><FloatingStatChip icon="🍬" label="Sugar" value="14g" /></View>
      </View>

      <Text style={styles.title}>Know what's really in your food.</Text>
      <Text style={styles.subtitle}>
        Scan any food label. Instantly understand expiry dates, ingredients, calories, and whether it matches your health goals.
      </Text>

      <SoftCard><Text style={styles.section}>People struggle to decode labels, expiry language, and hidden additives.</Text></SoftCard>
      <SoftCard><Text style={styles.section}>Scan, then AI analysis, then a clear BUY or SKIP verdict.</Text></SoftCard>
      <SoftCard><Text style={styles.section}>Privacy-first. Images are never sold. Built for real shopping decisions.</Text></SoftCard>

      <PrimaryButton title="Start Scanning" onPress={() => navigation.navigate('Auth')} />
      <SecondaryButton title="See How It Works" onPress={() => navigation.navigate('OnboardingHow')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.screen, gap: spacing.md },
  hero: { width: '100%', height: 280, borderRadius: 24 },
  chipA: { position: 'absolute', left: 12, top: 16 },
  chipB: { position: 'absolute', right: 12, top: 58 },
  title: { ...typography.h1, color: colors.textPrimary },
  subtitle: { ...typography.body, color: colors.textSecondary },
  section: { ...typography.body, color: colors.textPrimary },
});
