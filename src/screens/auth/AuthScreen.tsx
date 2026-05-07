import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAppState } from '../../context/AppContext';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SoftCard } from '../../components/SoftCard';
import { colors, radius, spacing, typography } from '../../constants/theme';

export function AuthScreen() {
  const { updateProfile } = useAppState();
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async () => {
    if (!email || !password) return;
    await updateProfile({ isAuthenticated: true });
  };

  return (
    <View style={styles.root}>
      <SoftCard style={styles.card}>
        <Text style={styles.title}>{mode === 'signup' ? 'Create your account' : 'Welcome back'}</Text>
        <Text style={styles.copy}>Takes less than 1 minute. No credit card required.</Text>
        <TextInput value={email} onChangeText={setEmail} placeholder="Email" style={styles.input} autoCapitalize="none" />
        <TextInput value={password} onChangeText={setPassword} placeholder="Password" style={styles.input} secureTextEntry />
        <PrimaryButton title={mode === 'signup' ? 'Sign Up' : 'Log In'} onPress={submit} />
        <Pressable onPress={() => setMode(mode === 'signup' ? 'login' : 'signup')}>
          <Text style={styles.switch}>{mode === 'signup' ? 'Already have an account? Log in' : 'No account? Sign up'}</Text>
        </Pressable>
      </SoftCard>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: spacing.screen },
  card: { gap: spacing.md },
  title: { ...typography.h2, color: colors.textPrimary },
  copy: { ...typography.caption, color: colors.textMuted },
  input: { backgroundColor: colors.surface, borderRadius: radius.button, borderWidth: 1, borderColor: colors.border, padding: spacing.md },
  switch: { ...typography.body, color: colors.textSecondary, textAlign: 'center' },
});
