import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import type { WeakArea } from '@/types';

export function WeakTopicList({ data }: { data: WeakArea[] }) {
  return (
    <Card className="gap-4">
      <Text className="text-base font-semibold">Weak Topics</Text>
      {data.map((item) => (
        <Card key={`${item.subject}-${item.topic}`} className="gap-2 bg-background p-3">
          <Text className="text-sm font-medium">
            {item.subject}: {item.topic}
          </Text>
          <Text className="text-xs text-muted-foreground">{item.confidence}% confidence</Text>
        </Card>
      ))}
    </Card>
  );
}
