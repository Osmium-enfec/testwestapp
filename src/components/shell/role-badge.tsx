import { Card } from '@/components/ui/tw-card';
import { Text } from '@/components/ui/tw-text';
import type { Role } from '@/types';

export function RoleBadge({ role }: { role: Role }) {
  return (
    <Card className="self-start bg-secondary px-3 py-2">
      <Text className="text-xs font-semibold tracking-wide text-primary">{role}</Text>
    </Card>
  );
}
