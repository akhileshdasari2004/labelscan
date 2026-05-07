import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ScanResult, UserProfile } from '../types';
import { getScanHistory, getUserProfile, saveScanResult, saveUserProfile } from '../services/storage';

type AppState = {
  profile: UserProfile;
  history: ScanResult[];
  addScan: (scan: ScanResult) => Promise<void>;
  updateProfile: (next: Partial<UserProfile>) => Promise<void>;
};

const defaultProfile: UserProfile = {
  hasCompletedOnboarding: false,
  isAuthenticated: false,
  plan: 'free',
  goals: ['Weight Loss'],
  dietaryPreferences: [],
  calorieTarget: 2000,
  totalScans: 0,
  safeCount: 0,
  skipCount: 0,
  borderlineCount: 0,
};

const AppContext = createContext<AppState | undefined>(undefined);

function normalizeProfile(profile: Partial<UserProfile> | null | undefined): UserProfile {
  return {
    ...defaultProfile,
    ...(profile ?? {}),
    goals: Array.isArray(profile?.goals) ? profile.goals : defaultProfile.goals,
    dietaryPreferences: Array.isArray(profile?.dietaryPreferences) ? profile.dietaryPreferences : defaultProfile.dietaryPreferences,
    plan: profile?.plan === 'pro' ? 'pro' : 'free',
    isAuthenticated: Boolean(profile?.isAuthenticated),
    hasCompletedOnboarding: Boolean(profile?.hasCompletedOnboarding),
  };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [history, setHistory] = useState<ScanResult[]>([]);

  useEffect(() => {
    (async () => {
      const [storedProfile, storedHistory] = await Promise.all([getUserProfile(), getScanHistory()]);
      if (storedProfile) setProfile(normalizeProfile(storedProfile));
      setHistory(storedHistory);
    })();
  }, []);

  const addScan = async (scan: ScanResult) => {
    const nextHistory = await saveScanResult(scan);
    setHistory(nextHistory);
    const stats = {
      totalScans: profile.totalScans + 1,
      safeCount: profile.safeCount + (scan.verdict === 'BUY' ? 1 : 0),
      skipCount: profile.skipCount + (scan.verdict === 'SKIP' ? 1 : 0),
      borderlineCount: profile.borderlineCount + (scan.verdict === 'YOUR CALL' ? 1 : 0),
    };
    const nextProfile = { ...profile, ...stats };
    setProfile(nextProfile);
    await saveUserProfile(nextProfile);
  };

  const updateProfile = async (next: Partial<UserProfile>) => {
    const merged = normalizeProfile({ ...profile, ...next });
    setProfile(merged);
    await saveUserProfile(merged);
  };

  const value = useMemo(() => ({ profile, history, addScan, updateProfile }), [profile, history]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
}
