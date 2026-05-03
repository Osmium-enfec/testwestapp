import { useLocalSearchParams } from 'expo-router';
import { RoleOverviewScreen } from '@/components/role/role-overview-screen';

export default function StudentRoleResultScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <RoleOverviewScreen title={`Student Result ${id ?? ''}`} role="STUDENT" bullets={['Per-question review', 'Topic-wise analysis', 'Retry weak topics action']} />;
}
