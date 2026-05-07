import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors, spacing, typography } from '../../constants/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'UpgradeSuccess'>;

export function UpgradeSuccessScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Pro unlocked</Text>
      <Text style={styles.body}>Unlimited scans and advanced insights are now available.</Text>
      <PrimaryButton title="Continue Scanning" onPress={() => navigation.navigate('MainTabs')} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: spacing.screen, gap: spacing.md },
  title: { ...typography.h1, color: colors.textPrimary },
  body: { ...typography.body, color: colors.textSecondary },
});
