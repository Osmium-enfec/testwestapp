import { Screen } from '@/components/ui/screen';
import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

export default function ForgotPasswordScreen() {
  return (
    <Screen className="justify-center">
      <Card className="gap-3">
        <Text className="text-xl font-semibold">Reset password</Text>
        <Text className="text-muted-foreground">We will support full reset flow once backend endpoints are connected.</Text>
        <Button title="Send reset link" />
      </Card>
    </Screen>
  );
}
