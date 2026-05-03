import { View } from 'react-native';
import type { ReactNode } from 'react';
import { Controller, useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { TextInput } from 'react-native';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

const SIGNUP_ROLE_TUPLE = ['STUDENT', 'PARENT', 'TEACHER', 'SCHOOL', 'SOLO'] as const;

export type SignupRole = (typeof SIGNUP_ROLE_TUPLE)[number];

export { SIGNUP_ROLE_TUPLE };

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().trim().min(1, 'Enter your first name'),
  lastName: z.string().trim().min(1, 'Enter your last name'),
  role: z.enum(SIGNUP_ROLE_TUPLE),
});

export type SignupFormValues = z.infer<typeof signupSchema>;

type Props = {
  defaultRole: SignupRole;
  loading?: boolean;
  onSubmit: (values: SignupFormValues) => Promise<void> | void;
  footer?: ReactNode;
};

export function AuthSignupForm({ defaultRole, loading = false, onSubmit, footer }: Props) {
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      role: defaultRole,
    },
  });

  const selectedRole = watch('role');
  const submit: SubmitHandler<SignupFormValues> = (data) => onSubmit(data);

  return (
    <View className="gap-4 rounded-2xl border border-border bg-card p-4">
      <Text className="text-xl font-semibold">Create account</Text>
      <Text className="text-sm text-muted-foreground">Uses your TestWest API at register and logs you in.</Text>

      <View className="gap-2">
        <Text className="text-xs uppercase tracking-wide text-muted-foreground">I am a</Text>
        <View className="flex-row flex-wrap gap-2">
          {SIGNUP_ROLE_TUPLE.map((r) => (
            <Button
              key={r}
              title={r}
              variant={selectedRole === r ? 'primary' : 'outline'}
              className="px-2"
              onPress={() => setValue('role', r)}
              disabled={loading}
            />
          ))}
        </View>
        {errors.role ? <Text className="text-sm text-destructive">{errors.role.message}</Text> : null}
      </View>

      <View className="gap-1">
        <Text className="text-xs text-muted-foreground">First name</Text>
        <Controller
          control={control}
          name="firstName"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              editable={!loading}
              className="min-h-11 rounded-xl border border-border bg-background px-3 py-2 text-base text-foreground"
              placeholder="First name"
              accessibilityLabel="First name"
              autoCapitalize="words"
            />
          )}
        />
        {errors.firstName ? <Text className="text-sm text-destructive">{errors.firstName.message}</Text> : null}
      </View>

      <View className="gap-1">
        <Text className="text-xs text-muted-foreground">Last name</Text>
        <Controller
          control={control}
          name="lastName"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              editable={!loading}
              className="min-h-11 rounded-xl border border-border bg-background px-3 py-2 text-base text-foreground"
              placeholder="Last name"
              accessibilityLabel="Last name"
              autoCapitalize="words"
            />
          )}
        />
        {errors.lastName ? <Text className="text-sm text-destructive">{errors.lastName.message}</Text> : null}
      </View>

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
              editable={!loading}
              className="min-h-11 rounded-xl border border-border bg-background px-3 py-2 text-base text-foreground"
              placeholder="you@school.edu"
              accessibilityLabel="Email address"
            />
          )}
        />
        {errors.email ? <Text className="text-sm text-destructive">Enter a valid email.</Text> : null}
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
              autoComplete="new-password"
              className="min-h-11 rounded-xl border border-border bg-background px-3 py-2 text-base text-foreground"
              placeholder="Minimum 6 characters"
              accessibilityLabel="Password"
            />
          )}
        />
        {errors.password ? <Text className="text-sm text-destructive">At least 6 characters.</Text> : null}
      </View>

      <Button title={loading ? 'Creating account…' : 'Register'} onPress={handleSubmit(submit)} disabled={loading} />

      {footer}
    </View>
  );
}
