import { ScrollView, View } from 'react-native';
import { Link, router } from 'expo-router';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';
import type { Role } from '@/types';

const roles: Role[] = ['STUDENT', 'PARENT', 'TEACHER', 'SCHOOL', 'SOLO'];

export default function RoleSelectScreen() {
  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-4 pb-8">
        <Link href="/(auth)/welcome" className="self-start">
          <Text className="text-sm text-muted-foreground">← Home</Text>
        </Link>
        <Text className="text-2xl font-semibold">Choose your role</Text>
        <Text className="text-sm text-muted-foreground">
          Role is sent to the API during registration. If you already have an account, go back and sign in.
        </Text>
        {roles.map((role) => (
          <Card key={role} className="gap-3">
            <Text className="text-base font-medium">{role}</Text>
            <Button
              title={`Register as ${role}`}
              onPress={() =>
                router.push({
                  pathname: '/(auth)/signup',
                  params: { role },
                })
              }
            />
          </Card>
        ))}
        <View className="pt-2">
          <Button variant="outline" title="Already registered — Sign in" onPress={() => router.push('/(auth)/login')} />
        </View>
      </ScrollView>
    </Screen>
  );
}
