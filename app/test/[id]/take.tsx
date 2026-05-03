import { useLocalSearchParams, router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';
import { QuestionRenderer, type QuestionRendererType } from '@/components/test-taking/renderers';
import { QuestionPalette } from '@/components/test-taking/question-palette';
import { localStorage } from '@/lib/storage';
import { haptics } from '@/lib/haptics';

const types: QuestionRendererType[] = ['MCQ', 'MSQ', 'FILL_BLANK', 'SHORT_ANSWER'];

export default function TakeTestScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [seconds, setSeconds] = useState(0);
  const questionCount = 10;

  useEffect(() => { const interval = setInterval(() => setSeconds((v) => v + 1), 1000); return () => clearInterval(interval); }, []);
  useEffect(() => { void localStorage.setItem(`test:${id}:answers`, JSON.stringify(answers)); }, [answers, id]);

  const qType = useMemo(() => types[current % types.length], [current]);

  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-4 pb-8">
        <Card className="gap-2"><Text className="text-base font-semibold">Timer: {Math.floor(seconds / 60)}:{`${seconds % 60}`.padStart(2, '0')}</Text><Text className="text-sm text-muted-foreground">Autosave active</Text></Card>
        <Card className="gap-4">
          <Text className="text-base font-semibold">Question {current + 1}</Text>
          <QuestionRenderer type={qType} prompt="Solve this sample question." onSelect={(value) => { setAnswers((prev) => ({ ...prev, [current]: value })); void haptics.answerSelect(); }} />
        </Card>
        <QuestionPalette count={questionCount} current={current} onJump={setCurrent} />
        <View className="flex-row gap-3"><Button title="Previous" variant="outline" className="flex-1" onPress={() => setCurrent((v) => Math.max(0, v - 1))} /><Button title="Next" className="flex-1" onPress={() => setCurrent((v) => Math.min(questionCount - 1, v + 1))} /></View>
        <Button title="Submit test" onPress={async () => { await haptics.submit(); router.replace(`/test/${id}/results`); }} />
      </ScrollView>
    </Screen>
  );
}
