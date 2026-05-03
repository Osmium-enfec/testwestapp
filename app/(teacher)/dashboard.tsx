import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { StatCard } from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/tw-button';

const classHighlights = [
  'Class 7-A: Fractions mastery increased by 9%.',
  'Class 7-B: Attendance dipped this week, follow-up suggested.',
  'Class 8-A: Top 5 students ready for advanced sets.',
];

export default function TeacherDashboardScreen() {
  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-6 pb-8">
        <AppHeader
          title="Teacher Dashboard"
          subtitle="Track class mastery, assignments, and intervention priority."
          role="TEACHER"
        />

        <Card className="gap-3 bg-secondary">
          <Text className="text-xs uppercase tracking-wide text-primary">Teaching focus</Text>
          <Text className="text-lg font-semibold">Intervention priority: Class 7-B</Text>
          <Text className="text-sm text-muted-foreground">
            Reinforce medium-difficulty Science topics before next assignment cycle.
          </Text>
        </Card>

        <View className="flex-row gap-3">
          <StatCard label="Active classes" value="6" />
          <StatCard label="Assignments live" value="14" />
        </View>
        <View className="flex-row gap-3">
          <StatCard label="Avg completion" value="84%" />
          <StatCard label="At-risk learners" value="11" />
        </View>

        <Card className="gap-3">
          <Text className="text-base font-semibold">Class highlights</Text>
          {classHighlights.map((item) => (
            <Text key={item} className="text-sm text-muted-foreground">
              • {item}
            </Text>
          ))}
        </Card>

        <View className="flex-row gap-3">
          <Button title="Open students" className="flex-1" onPress={() => router.push('/(teacher)/students')} />
          <Button
            title="Create assignment"
            variant="outline"
            className="flex-1"
            onPress={() => router.push('/(teacher)/create-test')}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}
