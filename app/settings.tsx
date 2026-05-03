import { Screen } from '@/components/ui/screen';
import { AppHeader } from '@/components/shell/app-header';
import { Button } from '@/components/ui/tw-button';
import { useThemeStore } from '@/stores/theme-store';

export default function SettingsScreen() {
  const toggle = useThemeStore((s) => s.toggle);
  return (
    <Screen className="gap-4">
      <AppHeader title="Settings" />
      <Button title="Toggle light / dark" variant="outline" onPress={toggle} />
    </Screen>
  );
}
