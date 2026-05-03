import { View } from 'react-native';
import { Text } from '@/components/ui/tw-text';
import { RoleBadge } from './role-badge';
import type { Role } from '@/types';

export function AppHeader({ title, subtitle, role }: { title: string; subtitle?: string; role?: Role }) {
  return (
    <View className="mb-5 gap-2">
      {role ? <RoleBadge role={role} /> : null}
      <Text className="text-3xl font-semibold">{title}</Text>
      {subtitle ? <Text className="text-sm text-muted-foreground">{subtitle}</Text> : null}
    </View>
  );
}
