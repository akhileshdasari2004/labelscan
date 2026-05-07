import { ScanResult } from '../types';

export type RootStackParamList = {
  Landing: undefined;
  Auth: undefined;
  OnboardingIntro: undefined;
  OnboardingHow: undefined;
  OnboardingGoals: undefined;
  MainTabs: undefined;
  SavedScanDetail: { scan: ScanResult };
  FreeLimit: undefined;
  Pricing: undefined;
  UpgradeSuccess: undefined;
  WeeklyReview: undefined;
  Settings: undefined;
};
