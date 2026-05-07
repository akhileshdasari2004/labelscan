import { useMemo, useRef, useState } from 'react';
import { Alert, Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import Toast from 'react-native-toast-message';
import dayjs from 'dayjs';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { analyzeLabelWithClaude } from '../../services/claudeApi';
import { useAppState } from '../../context/AppContext';
import { colors, radius, spacing, typography } from '../../constants/theme';
import { FoodImageHero } from '../../components/FoodImageHero';
import { FloatingStatChip } from '../../components/FloatingStatChip';
import { IngredientTag } from '../../components/IngredientTag';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SecondaryButton } from '../../components/SecondaryButton';
import { SoftCard } from '../../components/SoftCard';
import { VerdictBadge } from '../../components/VerdictBadge';
import { ScanResult } from '../../types';
import { RootStackParamList } from '../../navigation/types';

type ScanState = 'camera' | 'detecting' | 'analyzing' | 'results';

export function ScanScreen() {
  const { addScan, profile, history } = useAppState();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView | null>(null);
  const [state, setState] = useState<ScanState>('camera');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [ingredientInfo, setIngredientInfo] = useState<string | null>(null);

  const heroImage = useMemo(
    () => result?.imageUri ?? 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200',
    [result?.imageUri]
  );

  const openGallery = async () => {
    const selected = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.9 });
    if (selected.canceled) return;
    await runAnalysis(selected.assets[0].uri);
  };

  const runAnalysis = async (imageUri: string) => {
    const todayCount = history.filter((item) => dayjs(item.date).isSame(dayjs(), 'day')).length;
    if (profile.plan === 'free' && todayCount >= 5) {
      navigation.navigate('FreeLimit');
      return;
    }
    try {
      setIsAnalyzing(true);
      setState('detecting');
      setTimeout(() => setState('analyzing'), 500);
      const data = await analyzeLabelWithClaude(imageUri);
      setResult(data);
      await addScan(data);
      setState('results');
    } catch (error) {
      setState('camera');
      const anyErr = error as any;
      const status = anyErr?.response?.status;
      const serverMsg =
        anyErr?.response?.data?.error?.message ??
        anyErr?.response?.data?.message ??
        (typeof anyErr?.response?.data === 'string' ? anyErr.response.data : undefined);

      console.error('[Scan] analyzeLabelWithClaude failed', {
        status,
        serverMsg,
        message: error instanceof Error ? error.message : String(error),
      });

      const message =
        status === 401
          ? `Claude unauthorized (401). ${serverMsg ? serverMsg : 'Check your Anthropic API key + account access.'}`
          : error instanceof Error
            ? error.message
            : 'Please try again with a clearer image.';

      Toast.show({ type: 'error', text1: 'Analysis failed', text2: message });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const captureAndAnalyze = async () => {
    if (!cameraRef.current) return;
    const photo = await cameraRef.current.takePictureAsync({ quality: 1, skipProcessing: false });
    if (photo?.uri) {
      await runAnalysis(photo.uri);
    } else {
      Toast.show({ type: 'error', text1: 'Capture failed', text2: 'Please try again.' });
    }
  };

  if (!permission) return null;
  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Camera permission required</Text>
        <PrimaryButton title="Allow Camera" onPress={requestPermission} />
      </View>
    );
  }

  if (state === 'camera' || state === 'detecting' || state === 'analyzing') {
    return (
      <View style={styles.cameraContainer}>
        <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back" autofocus="on" />
        <View style={styles.overlay}>
          <Text style={styles.scanTitle}>LabelScan</Text>
          <View
            style={[
              styles.scanFrame,
              state === 'analyzing' && styles.scanFrameAnalyzing,
              { borderColor: state === 'detecting' ? colors.accent : '#FFFFFF88' },
            ]}
          />
          <Text style={styles.detectText}>
            {state === 'detecting' ? 'Detecting label...' : state === 'analyzing' ? 'Analyzing nutrition...' : 'Align label and capture'}
          </Text>

          <View style={styles.captureRow}>
            <Pressable style={styles.galleryBtn} onPress={openGallery}>
              <Text style={styles.galleryText}>Gallery</Text>
            </Pressable>
            <Pressable
              style={[styles.captureBtn, isAnalyzing && styles.captureBtnDisabled]}
              onPress={captureAndAnalyze}
              disabled={isAnalyzing}
            />
          </View>
        </View>
      </View>
    );
  }

  if (!result) {
    Alert.alert('No result found');
    setState('camera');
    return null;
  }

  return (
    <ScrollView style={styles.resultsRoot} contentContainerStyle={styles.resultsContent}>
      <FoodImageHero source={{ uri: heroImage }}>
        <View style={styles.chipTop}>
          <FloatingStatChip icon="🔥" label="Calories" value={`${result.calories} kcal`} />
        </View>
        <View style={styles.chipLeft}>
          <FloatingStatChip icon="🍬" label="Sugar" value={`${result.sugar}g`} delay={60} />
        </View>
        <View style={styles.chipRight}>
          <FloatingStatChip icon="🥑" label="Fat" value={`${result.fat}g`} delay={120} />
        </View>
        <View style={styles.chipBottom}>
          <FloatingStatChip icon="💪" label="Protein" value={`${result.protein}g`} delay={180} />
        </View>
      </FoodImageHero>

      <SoftCard>
        <VerdictBadge verdict={result.verdict} large />
        <Text style={styles.cardHeader}>Expiry Check</Text>
        <Text style={styles.bodyText}>Date: {result.expiryDate ?? 'Not detected'}</Text>
        <Text style={styles.bodyText}>Days Remaining: {result.daysRemaining ?? '-'}</Text>
      </SoftCard>

      <SoftCard>
        <Text style={styles.cardHeader}>Ingredients</Text>
        <View style={styles.tagsWrap}>
          {result.flaggedIngredients.length > 0 ? (
            result.flaggedIngredients.map((tag) => (
              <IngredientTag key={tag} label={tag} flagged onPress={() => setIngredientInfo(tag)} />
            ))
          ) : (
            <Text style={styles.bodyText}>No flagged ingredients found.</Text>
          )}
        </View>
      </SoftCard>

      <SoftCard>
        <Text style={styles.cardHeader}>Final Decision</Text>
        <Text style={styles.bigVerdict}>{result.verdict}</Text>
        <Text style={styles.bodyText}>{result.reason}</Text>
        <Text style={styles.caption}>Scanned {dayjs(result.date).format('DD MMM YYYY, h:mm A')}</Text>
        <View style={styles.actionRow}>
          <SecondaryButton title="Scan Again" onPress={() => setState('camera')} />
          <PrimaryButton title="Save" onPress={() => Toast.show({ type: 'success', text1: 'Saved to history' })} />
        </View>
      </SoftCard>

      <Modal visible={Boolean(ingredientInfo)} transparent animationType="fade" onRequestClose={() => setIngredientInfo(null)}>
        <View style={styles.modalBackdrop}>
          <SoftCard style={styles.modalCard}>
            <Text style={styles.cardHeader}>{ingredientInfo}</Text>
            <Text style={styles.bodyText}>Potentially conflicting with your nutrition goals. Tap outside to close.</Text>
          </SoftCard>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setIngredientInfo(null)} />
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md, backgroundColor: colors.background, padding: spacing.screen },
  title: { ...typography.h3, color: colors.textPrimary },
  cameraContainer: { flex: 1, backgroundColor: colors.accentDark },
  overlay: { flex: 1, justifyContent: 'space-between', padding: spacing.screen, paddingTop: spacing.lg },
  scanTitle: { color: colors.surface, textAlign: 'center', fontSize: 16, fontWeight: '600' },
  scanFrame: {
    alignSelf: 'center',
    width: '82%',
    height: 240,
    borderRadius: 20,
    borderWidth: 2,
  },
  scanFrameAnalyzing: {
    transform: [{ scale: 1.05 }],
  },
  detectText: { color: colors.surface, textAlign: 'center', fontSize: 15, fontWeight: '500' },
  captureRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  galleryBtn: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.pill, backgroundColor: '#00000055' },
  galleryText: { color: colors.surface, fontWeight: '600' },
  captureBtn: { width: 76, height: 76, borderRadius: radius.pill, borderWidth: 4, borderColor: colors.surface, backgroundColor: '#FFFFFFAA' },
  captureBtnDisabled: { opacity: 0.5 },
  resultsRoot: { flex: 1, backgroundColor: colors.background },
  resultsContent: { paddingBottom: spacing.lg, gap: spacing.md },
  chipTop: { position: 'absolute', top: 18, left: spacing.md },
  chipLeft: { position: 'absolute', top: 72, left: spacing.md },
  chipRight: { position: 'absolute', top: 72, right: spacing.md },
  chipBottom: { position: 'absolute', bottom: spacing.md, right: spacing.md },
  cardHeader: { ...typography.h3, color: colors.textPrimary, marginTop: spacing.sm, marginBottom: spacing.tight },
  bodyText: { ...typography.body, color: colors.textSecondary },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  bigVerdict: { ...typography.h1, marginVertical: spacing.tight, color: colors.textPrimary },
  caption: { ...typography.caption, color: colors.textMuted, marginTop: spacing.tight },
  actionRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md, justifyContent: 'space-between' },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000044',
    padding: spacing.screen,
  },
  modalCard: { width: '100%', zIndex: 2 },
});
