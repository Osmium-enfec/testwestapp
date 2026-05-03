import { router } from 'expo-router';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

export default function TeacherCreateTestScreen() {
  return (
    <Screen className="gap-4">
      <AppHeader title="Create Test" role="TEACHER" />
      <Card className="gap-3">
        <Text className="font-semibold">Choose assignment target</Text>
        <Text className="text-muted-foreground">Class · Individual Students · Custom Group</Text>
        <Text className="text-sm text-muted-foreground">Live target count updates in wizard flow.</Text>
      </Card>
      <Button title="Open wizard" onPress={() => router.push('/test/new')} />
    </Screen>
  );
}
