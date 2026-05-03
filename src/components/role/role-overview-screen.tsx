import { ScrollView, View } from 'react-native';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';
import type { Role } from '@/types';

export function RoleOverviewScreen({ title, role, bullets, cta }: { title: string; role: Role; bullets: string[]; cta?: { label: string; onPress?: () => void } }) {
  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerClassName="gap-6 pb-8">
        <AppHeader title={title} subtitle="Refined for focused, distraction-free learning workflows." role={role} />
        <Card className="gap-3 bg-secondary">
          <Text className="text-xs uppercase tracking-wide text-primary">Overview</Text>
          <Text className="text-lg font-semibold">Today at a glance</Text>
          <Text className="text-sm text-muted-foreground">
            This role workspace is tuned for fast navigation and clear educational insights.
          </Text>
        </Card>
        <Card className="gap-3">
          <Text className="text-base font-semibold">Today at a glance</Text>
          {bullets.map((item) => (
            <View key={item} className="flex-row gap-2">
              <Text className="text-sm text-primary">•</Text>
              <Text className="flex-1 text-sm text-muted-foreground">{item}</Text>
            </View>
          ))}
        </Card>
        {cta ? <View className="mt-2"><Button title={cta.label} onPress={cta.onPress} /></View> : null}
      </ScrollView>
    </Screen>
  );
}
