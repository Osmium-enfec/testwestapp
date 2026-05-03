import { FlashList } from '@shopify/flash-list';
import { router } from 'expo-router';
import { useAuthStore } from '@/stores/auth-store';
import { useTests } from '@/hooks/use-tests';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { LoadingState } from '@/components/shell/loading-state';
import { ErrorState } from '@/components/shell/error-state';

export default function StudentTestsScreen() {
  const userId = useAuthStore((s) => s.userId);
  const query = useTests(userId);
  if (query.isLoading) return <LoadingState label="Loading tests..." />;
  if (query.error || !query.data) return <ErrorState message="Unable to load tests." onRetry={() => query.refetch()} />;
  return (
    <Screen>
      <AppHeader title="My Tests" role="STUDENT" />
      <FlashList data={query.data} renderItem={({ item }) => (
        <Card className="mb-3 gap-1">
          <Text className="font-semibold">{item.title}</Text>
          <Text className="text-sm text-muted-foreground">{item.subject} · {item.difficulty} · {item.status}</Text>
          <Text className="text-sm text-muted-foreground">Score {item.score}%</Text>
          <Text className="text-sm text-primary" onPress={() => router.push(`/test/${item.id}/results`)}>Open result</Text>
        </Card>
      )} />
    </Screen>
  );
}
