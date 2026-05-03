import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <Screen className="items-center justify-center gap-4">
      <Text className="text-center text-destructive">{message}</Text>
      {onRetry ? <Button title="Try again" onPress={onRetry} /> : null}
    </Screen>
  );
}
