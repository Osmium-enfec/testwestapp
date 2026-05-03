import { View } from 'react-native';
import { Button } from '@/components/ui/tw-button';

export function QuestionPalette({ count, current, onJump }: { count: number; current: number; onJump: (idx: number) => void }) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {Array.from({ length: count }).map((_, idx) => (<Button key={idx} title={`${idx + 1}`} variant={current === idx ? 'primary' : 'outline'} className="h-11 w-11 px-0" onPress={() => onJump(idx)} accessibilityLabel={`Jump to question ${idx + 1}`} />))}
    </View>
  );
}
