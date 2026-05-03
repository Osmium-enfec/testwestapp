import { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/tw-text';
import { Card } from '@/components/ui/tw-card';
import { Button } from '@/components/ui/tw-button';
import { StepProgress } from '@/components/test-creation/step-progress';

const steps = ['Board','Grade','Subject','Chapter','Topic','Subtopic','Question Types','Difficulty','Count','Review','Generate'];

export default function TestWizardScreen() {
  const [idx, setIdx] = useState(0);
  const isLast = idx === steps.length - 1;
  const targetCount = useMemo(() => (idx < 8 ? 0 : 32), [idx]);
  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-4 pb-8">
        <Text className="text-2xl font-semibold">Create Test</Text>
        <StepProgress current={idx + 1} total={steps.length} />
        <Card className="gap-3">
          <Text className="text-lg font-semibold">{steps[idx]}</Text>
          <Text className="text-muted-foreground">This step is scaffolded for backend-connected options and validation.</Text>
          <Text className="text-sm text-muted-foreground">Live target count: {targetCount}</Text>
        </Card>
        <View className="flex-row gap-3">
          <Button title="Back" variant="outline" className="flex-1" onPress={() => setIdx((v) => Math.max(0, v - 1))} />
          {isLast ? <Button title="Generate test" className="flex-1" onPress={() => router.push('/test/generated-demo/take')} /> : <Button title="Next" className="flex-1" onPress={() => setIdx((v) => Math.min(steps.length - 1, v + 1))} />}
        </View>
      </ScrollView>
    </Screen>
  );
}
