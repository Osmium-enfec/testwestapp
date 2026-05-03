import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="flex-1 gap-2">
      <Text className="text-xs uppercase tracking-wide text-muted-foreground">{label}</Text>
      <Text className="text-2xl font-semibold">{value}</Text>
    </Card>
  );
}
