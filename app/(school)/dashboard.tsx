import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/tw-button';

const leadershipNotes = [
  'Grade 7 mathematics improved across all sections this month.',
  'Science performance variance is highest in Section B cohorts.',
  '3 solo join requests are awaiting approval.',
];

export default function SchoolDashboardScreen() {
  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-6 pb-8">
        <AppHeader
          title="School Dashboard"
          subtitle="Institution-wide outcomes, staffing view, and approval operations."
          role="SCHOOL"
        />

        <Card className="gap-3 bg-secondary">
          <Text className="text-xs uppercase tracking-wide text-primary">Institution pulse</Text>
          <Text className="text-lg font-semibold">School-wide average score: 76%</Text>
          <Text className="text-sm text-muted-foreground">
            Performance trend remains stable with strongest gains in Grade 7 cohorts.
          </Text>
        </Card>

        <View className="flex-row gap-3">
          <StatCard label="Teachers" value="24" />
          <StatCard label="Classes" value="39" />
        </View>
        <View className="flex-row gap-3">
          <StatCard label="Students" value="1,142" />
          <StatCard label="Join requests" value="3" />
        </View>

        <Card className="gap-3">
          <Text className="text-base font-semibold">Leadership notes</Text>
          {leadershipNotes.map((item) => (
            <Text key={item} className="text-sm text-muted-foreground">
              • {item}
            </Text>
          ))}
        </Card>

        <View className="flex-row gap-3">
          <Button title="View teachers" className="flex-1" onPress={() => router.push('/(school)/teachers')} />
          <Button
            title="Open classes"
            variant="outline"
            className="flex-1"
            onPress={() => router.push('/(school)/classes')}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}
