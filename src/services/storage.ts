import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScanResult, UserProfile } from '../types';

const USER_PROFILE_KEY = 'user_profile';
const SCAN_HISTORY_KEY = 'scan_history';
const MAX_HISTORY = 50;

export async function getUserProfile(): Promise<UserProfile | null> {
  const raw = await AsyncStorage.getItem(USER_PROFILE_KEY);
  return raw ? (JSON.parse(raw) as UserProfile) : null;
}

export async function saveUserProfile(profile: UserProfile): Promise<void> {
  await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
}

export async function getScanHistory(): Promise<ScanResult[]> {
  const raw = await AsyncStorage.getItem(SCAN_HISTORY_KEY);
  return raw ? (JSON.parse(raw) as ScanResult[]) : [];
}

export async function saveScanResult(scan: ScanResult): Promise<ScanResult[]> {
  const history = await getScanHistory();
  const next = [scan, ...history].slice(0, MAX_HISTORY);
  await AsyncStorage.setItem(SCAN_HISTORY_KEY, JSON.stringify(next));
  return next;
}
