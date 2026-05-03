import { View } from 'react-native';
import { Text } from '@/components/ui/tw-text';

export function StepProgress({ current, total }: { current: number; total: number }) {
  return (
    <View className="gap-2">
      <Text className="text-sm text-muted-foreground">Step {current} of {total}</Text>
      <View className="h-2 overflow-hidden rounded-full bg-muted">
        <View className="h-full bg-primary" style={{ width: `${(current / total) * 100}%` }} />
      </View>
    </View>
  );
}
