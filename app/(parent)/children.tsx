import { useState } from 'react';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

const children = [
  { id: 'c1', name: 'Aarav Singh', grade: '7-A' },
  { id: 'c2', name: 'Anaya Singh', grade: '5-B' },
];

export default function ParentChildrenScreen() {
  const [active, setActive] = useState(children[0]);
  return (
    <Screen className="gap-4">
      <AppHeader title="Children" role="PARENT" />
      <Card className="gap-2">
        <Text className="font-semibold">Selected child: {active.name}</Text>
        <Text className="text-sm text-muted-foreground">Class {active.grade}</Text>
      </Card>
      {children.map((child) => <Button key={child.id} title={`Switch to ${child.name}`} variant="outline" onPress={() => setActive(child)} />)}
    </Screen>
  );
}
