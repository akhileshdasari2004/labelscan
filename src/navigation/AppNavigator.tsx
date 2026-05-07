import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { HomeScreen } from '../screens/home/HomeScreen';
import { ScanScreen } from '../screens/scan/ScanScreen';
import { HistoryScreen } from '../screens/history/HistoryScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { colors } from '../constants/theme';
import { useAppState } from '../context/AppContext';
import { LandingScreen } from '../screens/marketing/LandingScreen';
import { AuthScreen } from '../screens/auth/AuthScreen';
import { OnboardingIntroScreen } from '../screens/onboarding/OnboardingIntroScreen';
import { OnboardingHowItWorksScreen } from '../screens/onboarding/OnboardingHowItWorksScreen';
import { OnboardingGoalsScreen } from '../screens/onboarding/OnboardingGoalsScreen';
import { SavedScanDetailScreen } from '../screens/history/SavedScanDetailScreen';
import { FreeLimitScreen } from '../screens/monetization/FreeLimitScreen';
import { PricingScreen } from '../screens/monetization/PricingScreen';
import { UpgradeSuccessScreen } from '../screens/monetization/UpgradeSuccessScreen';
import { WeeklyNutritionReviewScreen } from '../screens/insights/WeeklyNutritionReviewScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { RootStackParamList } from './types';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.border,
    primary: colors.accentDark,
  },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.textPrimary,
        tabBarInactiveTintColor: '#8A8A8A',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginBottom: 3,
        },
        tabBarIconStyle: {
          marginTop: 5,
        },
        tabBarStyle: {
          position: 'absolute',
          left: 14,
          right: 14,
          bottom: 14,
          height: 68,
          borderRadius: 26,
          borderTopWidth: 0,
          backgroundColor: colors.surface,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.08,
          shadowRadius: 24,
          elevation: 6,
        },
        sceneStyle: {
          backgroundColor: colors.background,
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'pulse' : 'pulse-outline'} size={20} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Scan"
        component={ScanScreen}
        options={{
          tabBarLabel: 'Scan',
          // Hide the bar completely on the scan screen.
          // Using height/padding/elevation is more reliable than `display: 'none'` here.
          tabBarStyle: {
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 0,
            borderTopWidth: 0,
            backgroundColor: 'transparent',
            shadowOpacity: 0,
            elevation: 0,
            paddingVertical: 0,
            margin: 0,
          },
          tabBarIcon: ({ focused }) => (
            <Ionicons name={focused ? 'scan-circle' : 'scan-circle-outline'} size={24} color={focused ? colors.accentDark : '#8A8A8A'} />
          ),
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'time' : 'time-outline'} size={20} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'person-circle' : 'person-circle-outline'} size={22} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { profile } = useAppState();
  const showPreAuth = !profile.isAuthenticated;
  const showOnboarding = profile.isAuthenticated && !profile.hasCompletedOnboarding;

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {showPreAuth ? (
          <>
            <Stack.Screen name="Landing" component={LandingScreen} />
            <Stack.Screen name="Auth" component={AuthScreen} />
            <Stack.Screen name="OnboardingHow" component={OnboardingHowItWorksScreen} />
          </>
        ) : showOnboarding ? (
          <>
            <Stack.Screen name="OnboardingIntro" component={OnboardingIntroScreen} />
            <Stack.Screen name="OnboardingHow" component={OnboardingHowItWorksScreen} />
            <Stack.Screen name="OnboardingGoals" component={OnboardingGoalsScreen} />
          </>
        ) : null}
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="SavedScanDetail" component={SavedScanDetailScreen} />
        <Stack.Screen name="FreeLimit" component={FreeLimitScreen} />
        <Stack.Screen name="Pricing" component={PricingScreen} />
        <Stack.Screen name="UpgradeSuccess" component={UpgradeSuccessScreen} />
        <Stack.Screen name="WeeklyReview" component={WeeklyNutritionReviewScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
