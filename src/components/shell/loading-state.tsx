import { ActivityIndicator } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/tw-text';

export function LoadingState({ label = 'Loading...' }: { label?: string }) {
  return (
    <Screen className="items-center justify-center gap-4">
      <ActivityIndicator />
      <Text className="text-muted-foreground">{label}</Text>
    </Screen>
  );
}
