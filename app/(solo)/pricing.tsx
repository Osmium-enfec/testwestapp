import { useState } from 'react';
import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

const tiers = ['FREE', 'PLUS', 'PRO'] as const;

export default function SoloPricingScreen() {
  const [cycle, setCycle] = useState<'MONTHLY' | 'YEARLY'>('MONTHLY');

  return (
    <Screen className="gap-4">
      <AppHeader title="Pricing" role="SOLO" />
      <Card className="gap-3">
        <Text className="font-semibold">Billing cycle</Text>
        <Button title={cycle === 'MONTHLY' ? 'Switch to Yearly' : 'Switch to Monthly'} variant="outline" onPress={() => setCycle((v) => (v === 'MONTHLY' ? 'YEARLY' : 'MONTHLY'))} />
        <Text className="text-sm text-muted-foreground">Current cycle: {cycle}</Text>
      </Card>
      {tiers.map((tier) => <Card key={tier} className="gap-1"><Text className="font-semibold">{tier}</Text><Text className="text-sm text-muted-foreground">Optimized for independent learners and skill growth.</Text></Card>)}
    </Screen>
  );
}
