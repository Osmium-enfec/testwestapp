import { View } from 'react-native';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

export type QuestionRendererType = 'MCQ' | 'MSQ' | 'FILL_BLANK' | 'SHORT_ANSWER';

export function QuestionRenderer({ type, prompt, onSelect }: { type: QuestionRendererType; prompt: string; onSelect: (value: string) => void }) {
  if (type === 'SHORT_ANSWER' || type === 'FILL_BLANK') {
    return (
      <View className="gap-3">
        <Text className="text-base font-medium">{prompt}</Text>
        <Button title="Save placeholder answer" onPress={() => onSelect('text-answer')} />
      </View>
    );
  }
  return (
    <View className="gap-3">
      <Text className="text-base font-medium">{prompt}</Text>
      {['Option A', 'Option B', 'Option C', 'Option D'].map((option) => (<Button key={option} title={option} variant="outline" onPress={() => onSelect(option)} accessibilityLabel={`Select ${option}`} />))}
    </View>
  );
}
