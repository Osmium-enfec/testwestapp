import { View } from 'react-native';
import type { ReactNode } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { TextInput } from 'react-native';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

export const credentialSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export type CredentialFormValues = z.infer<typeof credentialSchema>;

type Props = {
  title: string;
  subtitle?: string;
  submitLabel: string;
  loading?: boolean;
  footer?: ReactNode;
  onSubmit: (values: CredentialFormValues) => Promise<void> | void;
};

export function AuthCredentialsForm({
  title,
  subtitle,
  submitLabel,
  loading = false,
  footer,
  onSubmit,
}: Props) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CredentialFormValues>({
    resolver: zodResolver(credentialSchema),
    defaultValues: { email: '', password: '' },
  });

  return (
    <View className="gap-4 rounded-2xl border border-border bg-card p-4">
      <Text className="text-xl font-semibold">{title}</Text>
      {subtitle ? <Text className="text-sm text-muted-foreground">{subtitle}</Text> : null}

      <View className="gap-1">
        <Text className="text-xs text-muted-foreground">Email</Text>
        <Controller
          control={control}
          name="email"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              textContentType="emailAddress"
              editable={!loading}
              className="min-h-11 rounded-xl border border-border bg-background px-3 py-2 text-base text-foreground"
              placeholder="you@school.edu"
              accessibilityLabel="Email address"
            />
          )}
        />
        {errors.email ? (
          <Text className="text-sm text-destructive">Enter a valid email.</Text>
        ) : null}
      </View>

      <View className="gap-1">
        <Text className="text-xs text-muted-foreground">Password</Text>
        <Controller
          control={control}
          name="password"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry
              editable={!loading}
              autoComplete="password"
              textContentType="password"
              className="min-h-11 rounded-xl border border-border bg-background px-3 py-2 text-base text-foreground"
              placeholder="••••••••"
              accessibilityLabel="Password"
            />
          )}
        />
        {errors.password ? (
          <Text className="text-sm text-destructive">At least 6 characters.</Text>
        ) : null}
      </View>

      <Button title={loading ? 'Please wait…' : submitLabel} onPress={handleSubmit(onSubmit)} disabled={loading} />

      {footer}
    </View>
  );
}
