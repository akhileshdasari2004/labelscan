export type Verdict = 'BUY' | 'SKIP' | 'YOUR CALL';

export type ScanResult = {
  id: string;
  name: string;
  imageUri: string;
  date: string;
  verdict: Verdict;
  reason: string;
  expiryDate?: string;
  daysRemaining?: number;
  calories: number;
  sugar: number;
  fat: number;
  protein: number;
  flaggedIngredients: string[];
};

export type UserProfile = {
  hasCompletedOnboarding: boolean;
  isAuthenticated: boolean;
  plan: 'free' | 'pro';
  goals: string[];
  dietaryPreferences: string[];
  calorieTarget: number;
  totalScans: number;
  safeCount: number;
  skipCount: number;
  borderlineCount: number;
};
