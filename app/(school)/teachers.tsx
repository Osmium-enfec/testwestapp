import { FlashList } from '@shopify/flash-list';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';

const teachers = [
  { name: 'Priya Iyer', subjects: 'Math, Science', classes: '7-A, 8-A', avg: 74 },
  { name: 'Rohan Das', subjects: 'English, Social Studies', classes: '6-B, 7-B', avg: 79 },
];

export default function SchoolTeachersScreen() {
  return (
    <Screen>
      <AppHeader title="Teachers" role="SCHOOL" />
      <FlashList
        data={teachers}
       
        renderItem={({ item }) => (
          <Card className="mb-3 gap-1">
            <Text className="font-semibold">{item.name}</Text>
            <Text className="text-sm text-muted-foreground">Subjects: {item.subjects}</Text>
            <Text className="text-sm text-muted-foreground">Classes: {item.classes}</Text>
            <Text className="text-sm text-muted-foreground">Avg score: {item.avg}%</Text>
          </Card>
        )}
      />
    </Screen>
  );
}
