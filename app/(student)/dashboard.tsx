import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '@/stores/auth-store';
import { useStudentDashboard } from '@/hooks/use-student-dashboard';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { LoadingState } from '@/components/shell/loading-state';
import { ErrorState } from '@/components/shell/error-state';
import { StatCard } from '@/components/dashboard/stat-card';
import { ScoreTrendChart } from '@/components/dashboard/score-trend-chart';
import { WeakTopicList } from '@/components/dashboard/weak-topic-list';
import { Button } from '@/components/ui/tw-button';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';

export default function StudentDashboardScreen() {
  const userId = useAuthStore((s) => s.userId);
  const query = useStudentDashboard(userId);
  if (query.isLoading) return <LoadingState label="Loading dashboard..." />;
  if (query.error || !query.data) return <ErrorState message="Unable to load dashboard." onRetry={() => query.refetch()} />;
  const { stats, scoreTrend, weakAreas, insights } = query.data;
  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-6 pb-24">
        <AppHeader
          title="Student Dashboard"
          subtitle="Track progress, identify weak areas, and launch focused practice."
          role="STUDENT"
        />
        <Card className="gap-2 bg-secondary">
          <Text className="text-xs uppercase tracking-wide text-primary">Focus for today</Text>
          <Text className="text-lg font-semibold">{insights[0]?.title ?? 'Personalized recommendation'}</Text>
          <Text className="text-sm text-muted-foreground">{insights[0]?.description}</Text>
        </Card>
        <View className="flex-row gap-3">
          <StatCard label="Tests taken" value={`${stats.testsTaken}`} />
          <StatCard label="Avg score" value={`${stats.avgScore}%`} />
        </View>
        <View className="flex-row gap-3">
          <StatCard label="Accuracy" value={`${stats.accuracy}%`} />
          <StatCard label="Avg time/Q" value={`${stats.avgTimePerQuestion}s`} />
        </View>
        <ScoreTrendChart points={scoreTrend} />
        <WeakTopicList data={weakAreas} />
        <Card className="gap-3">
          <Text className="text-base font-semibold">Motivation</Text>
          <Text className="text-sm text-muted-foreground">
            Keep your streak steady. Even one short revision session today strengthens long-term retention.
          </Text>
        </Card>
      </ScrollView>
      <View className="absolute bottom-6 right-6">
        <Button title="Start new test" onPress={() => router.push('/test/new')} />
      </View>
    </Screen>
  );
}
