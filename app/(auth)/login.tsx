import { Link, router } from 'expo-router';
import { View } from 'react-native';
import { useState } from 'react';
import { Screen } from '@/components/ui/screen';
import { AuthCredentialsForm } from '@/features/auth/auth-credentials-form';
import { useAuthStore } from '@/stores/auth-store';
import { Text } from '@/components/ui/tw-text';

export default function LoginScreen() {
  const loginWithPassword = useAuthStore((s) => s.loginWithPassword);
  const lastAuthError = useAuthStore((s) => s.lastAuthError);
  const clearAuthError = useAuthStore((s) => s.clearAuthError);
  const [loading, setLoading] = useState(false);

  return (
    <Screen className="justify-center gap-4">
      <Link href="/(auth)/welcome" className="mb-2 self-start">
        <Text className="text-sm text-muted-foreground">← Back</Text>
      </Link>
      {lastAuthError ? (
        <View className="rounded-2xl border border-destructive/50 bg-card p-3">
          <Text className="text-sm text-destructive">{lastAuthError}</Text>
          <Text className="mt-2 text-sm text-primary" onPress={clearAuthError}>
            Dismiss
          </Text>
        </View>
      ) : null}
      <AuthCredentialsForm
        title="Welcome to TestWest"
        subtitle="Sign in with the email and password you used at registration."
        submitLabel="Sign in"
        loading={loading}
        onSubmit={async (values) => {
          clearAuthError();
          setLoading(true);
          try {
            await loginWithPassword(values.email, values.password);
            router.replace('/');
          } catch {
            /* lastAuthError is set by the store */
          } finally {
            setLoading(false);
          }
        }}
        footer={
          <View className="gap-3 pt-2">
            <Link href="/(auth)/forgot-password" asChild>
              <Text className="text-center text-primary">Forgot password?</Text>
            </Link>
            <Link href="/(auth)/signup" asChild>
              <Text className="text-center text-primary">Create account</Text>
            </Link>
            <Link href="/(auth)/role-select" asChild>
              <Text className="text-center text-muted-foreground text-sm">
                Prefer to pick role first → register
              </Text>
            </Link>
          </View>
        }
      />
    </Screen>
  );
}
