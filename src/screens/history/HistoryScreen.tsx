import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import dayjs from 'dayjs';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SoftCard } from '../../components/SoftCard';
import { VerdictBadge } from '../../components/VerdictBadge';
import { useAppState } from '../../context/AppContext';
import { colors, spacing, typography } from '../../constants/theme';
import { RootStackParamList } from '../../navigation/types';

export function HistoryScreen() {
  const { history } = useAppState();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Scan History</Text>
      {history.length === 0 ? (
        <SoftCard>
          <Text style={styles.empty}>No scans yet. Start with the Scan tab.</Text>
        </SoftCard>
      ) : (
        history.map((item) => (
          <Pressable key={item.id} onPress={() => navigation.navigate('SavedScanDetail', { scan: item })}>
          <SoftCard style={styles.card}>
            <Image source={{ uri: item.imageUri }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.date}>{dayjs(item.date).format('DD MMM YYYY')}</Text>
              <VerdictBadge verdict={item.verdict} />
            </View>
          </SoftCard>
          </Pressable>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.screen, gap: spacing.md },
  title: { ...typography.h2, color: colors.textPrimary },
  empty: { ...typography.body, color: colors.textSecondary },
  card: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  image: { width: 72, height: 72, borderRadius: 12, backgroundColor: colors.border },
  info: { flex: 1, gap: spacing.tight },
  name: { ...typography.h3, color: colors.textPrimary },
  date: { ...typography.caption, color: colors.textMuted },
});
