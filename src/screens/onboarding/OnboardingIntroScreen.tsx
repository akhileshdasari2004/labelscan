import { Image, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors, spacing, typography } from '../../constants/theme';
import { RootStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'OnboardingIntro'>;

export function OnboardingIntroScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <Image source={{ uri: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=1200' }} style={styles.image} />
      <Text style={styles.title}>Food labels should not feel confusing.</Text>
      <Text style={styles.body}>LabelScan helps you understand what you are buying in seconds.</Text>
      <PrimaryButton title="Continue" onPress={() => navigation.navigate('OnboardingHow')} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background, padding: spacing.screen, justifyContent: 'center', gap: spacing.md },
  image: { width: '100%', height: 260, borderRadius: 24 },
  title: { ...typography.h1, color: colors.textPrimary },
  body: { ...typography.body, color: colors.textSecondary },
});
