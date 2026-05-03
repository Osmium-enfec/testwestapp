import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { View } from 'react-native';
import type { ScorePoint } from '@/types';

export function ScoreTrendChart({ points }: { points: ScorePoint[] }) {
  const max = Math.max(...points.map((p) => p.score), 100);

  return (
    <Card className="gap-3">
      <Text className="text-base font-semibold">Score Trend</Text>
      <Text className="text-xs text-muted-foreground">Last 10 tests</Text>
      <View className="h-32 flex-row items-end gap-1">
        {points.map((point, idx) => (
          <View
            key={`${point.date}-${idx}`}
            className="w-2 flex-1 rounded-t-lg bg-primary/80"
            style={{ height: `${Math.max((point.score / max) * 100, 8)}%` }}
          />
        ))}
      </View>
    </Card>
  );
}
