import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/tw-button';

const recommendationFeed = [
  'Auto-test: Fractions and Decimals (20 questions)',
  'Revision set: Chemical Changes basics (15 questions)',
  'Speed round: Grammar and usage (10 questions)',
];

export default function SoloDashboardScreen() {
  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-6 pb-8">
        <AppHeader
          title="Solo Dashboard"
          subtitle="Independent learning with personalized recommendations and pacing."
          role="SOLO"
        />

        <Card className="gap-3 bg-secondary">
          <Text className="text-xs uppercase tracking-wide text-primary">Your momentum</Text>
          <Text className="text-lg font-semibold">7-day streak active</Text>
          <Text className="text-sm text-muted-foreground">
            Maintain short focused sessions to keep retention and speed improving.
          </Text>
        </Card>

        <View className="flex-row gap-3">
          <StatCard label="Tests completed" value="28" />
          <StatCard label="Avg score" value="81%" />
        </View>
        <View className="flex-row gap-3">
          <StatCard label="Weak topics" value="5" />
          <StatCard label="Study streak" value="7 days" />
        </View>

        <Card className="gap-3">
          <Text className="text-base font-semibold">Recommended tests</Text>
          {recommendationFeed.map((item) => (
            <Text key={item} className="text-sm text-muted-foreground">
              • {item}
            </Text>
          ))}
        </Card>

        <View className="flex-row gap-3">
          <Button title="Start recommended test" className="flex-1" onPress={() => router.push('/test/new')} />
          <Button
            title="Find my school"
            variant="outline"
            className="flex-1"
            onPress={() => router.push('/(solo)/pricing')}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}
