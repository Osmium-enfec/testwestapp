import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/tw-text';

export function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <Screen className="items-center justify-center gap-2">
      <Text className="text-lg font-semibold">{title}</Text>
      <Text className="text-center text-muted-foreground">{subtitle}</Text>
    </Screen>
  );
}
