import { ScrollView, View } from 'react-native';
import { Link, router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Screen } from '@/components/ui/screen';
import {
  AuthSignupForm,
  SIGNUP_ROLE_TUPLE,
  type SignupRole,
} from '@/features/auth/auth-signup-form';
import { useAuthStore } from '@/stores/auth-store';
import { Text } from '@/components/ui/tw-text';

function parseRoleParam(role?: string): SignupRole {
  const u = role?.trim().toUpperCase() ?? '';
  return (SIGNUP_ROLE_TUPLE as readonly string[]).includes(u) ? (u as SignupRole) : 'STUDENT';
}

export default function SignupScreen() {
  const { role: roleQuery } = useLocalSearchParams<{ role?: string }>();
  const defaultRole = useMemo(() => parseRoleParam(roleQuery), [roleQuery]);
  const registerAccount = useAuthStore((s) => s.registerAccount);
  const lastAuthError = useAuthStore((s) => s.lastAuthError);
  const clearAuthError = useAuthStore((s) => s.clearAuthError);
  const [loading, setLoading] = useState(false);

  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-4 pb-8" keyboardShouldPersistTaps="handled">
        {lastAuthError ? (
          <View className="rounded-2xl border border-destructive/50 bg-card p-3">
            <Text className="text-sm text-destructive">{lastAuthError}</Text>
            <Text className="mt-2 text-sm text-primary" onPress={clearAuthError}>
              Dismiss
            </Text>
          </View>
        ) : null}
        <AuthSignupForm
          key={defaultRole}
          defaultRole={defaultRole}
          loading={loading}
          onSubmit={async (values) => {
            clearAuthError();
            setLoading(true);
            try {
              await registerAccount({
                email: values.email,
                password: values.password,
                role: values.role,
                firstName: values.firstName,
                lastName: values.lastName,
              });
              router.replace('/');
            } finally {
              setLoading(false);
            }
          }}
          footer={
            <Link href="/(auth)/login" asChild>
              <Text className="pt-4 text-center text-primary">Already have an account? Sign in</Text>
            </Link>
          }
        />
      </ScrollView>
    </Screen>
  );
}
