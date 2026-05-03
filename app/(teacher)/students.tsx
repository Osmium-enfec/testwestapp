import { useMemo, useState } from 'react';
import { FlashList } from '@shopify/flash-list';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { ClassTabs } from '@/features/teacher/class-tabs';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';

const rows = [
  { name: 'Aarav Singh', class: '7-A' },
  { name: 'Meera Khan', class: '7-B' },
  { name: 'Ira Nair', class: '8-A' },
  { name: 'Kabir Shah', class: '7-A' },
];

export default function TeacherStudentsScreen() {
  const [activeClass, setActiveClass] = useState('7-A');
  const classList = ['7-A', '7-B', '8-A'];
  const filtered = useMemo(() => rows.filter((r) => r.class === activeClass), [activeClass]);

  return (
    <Screen>
      <AppHeader title="Students" role="TEACHER" />
      <ClassTabs classes={classList} value={activeClass} onChange={setActiveClass} />
      <FlashList
        data={filtered}
       
        renderItem={({ item }) => (
          <Card className="mb-3">
            <Text className="font-semibold">{item.name}</Text>
            <Text className="text-sm text-muted-foreground">Class {item.class}</Text>
          </Card>
        )}
      />
    </Screen>
  );
}
