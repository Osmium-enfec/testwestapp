import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/tw-button';

const recentActivity = [
  'Aarav completed Fractions Practice with 82% accuracy.',
  'Anaya started Science Quiz and paused at question 12.',
  'Weekly progress summary is ready to review.',
];

export default function ParentDashboardScreen() {
  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-6 pb-8">
        <AppHeader
          title="Parent Dashboard"
          subtitle="Monitor child progress with simple, action-oriented insights."
          role="PARENT"
        />

        <Card className="gap-3 bg-secondary">
          <Text className="text-xs uppercase tracking-wide text-primary">Family snapshot</Text>
          <Text className="text-lg font-semibold">2 children linked</Text>
          <Text className="text-sm text-muted-foreground">
            Weekly consistency improved by 12% compared to last week.
          </Text>
        </Card>

        <View className="flex-row gap-3">
          <StatCard label="Avg score" value="78%" />
          <StatCard label="Tests this week" value="9" />
        </View>
        <View className="flex-row gap-3">
          <StatCard label="On-time attempts" value="91%" />
          <StatCard label="Weak topics" value="4" />
        </View>

        <Card className="gap-3">
          <Text className="text-base font-semibold">Recent activity</Text>
          {recentActivity.map((item) => (
            <Text key={item} className="text-sm text-muted-foreground">
              • {item}
            </Text>
          ))}
        </Card>

        <Card className="gap-3">
          <Text className="text-base font-semibold">Recommended parent action</Text>
          <Text className="text-sm text-muted-foreground">
            Schedule a 20-minute revision block for Fractions and Chemical Changes before Friday.
          </Text>
          <Button
            title="Open child analytics"
            variant="outline"
            onPress={() => router.push('/(parent)/children')}
          />
        </Card>
      </ScrollView>
    </Screen>
  );
}
