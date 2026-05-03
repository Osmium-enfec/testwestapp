import { FlashList } from '@shopify/flash-list';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';

const assignments = [
  { id: 'a1', title: 'Fractions Drill', status: 'ASSIGNED', due: 'Tomorrow' },
  { id: 'a2', title: 'Plants Quiz', status: 'IN_PROGRESS', due: 'In 2 days' },
];

export default function TeacherAssignmentsScreen() {
  return (
    <Screen>
      <AppHeader title="Assignments" role="TEACHER" />
      <FlashList
        data={assignments}
       
        renderItem={({ item }) => (
          <Card className="mb-3 gap-1">
            <Text className="font-semibold">{item.title}</Text>
            <Text className="text-sm text-muted-foreground">{item.status} · Due {item.due}</Text>
          </Card>
        )}
      />
    </Screen>
  );
}
