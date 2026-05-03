import { useLocalSearchParams } from 'expo-router';
import { ScrollView } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

export default function TestResultScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-4 pb-8">
        <AppHeader title={`Test Result ${id ?? ''}`} />
        <Card className="gap-2"><Text className="font-semibold">Topic breakdown</Text><Text className="text-muted-foreground">Math: 78% · Science: 66% · English: 84%</Text></Card>
        <Card className="gap-2"><Text className="font-semibold">Per-question review</Text><Text className="text-muted-foreground">Question-level explanations are ready for backend data mapping.</Text></Card>
        <Button title="Retry weak topics" />
      </ScrollView>
    </Screen>
  );
}
