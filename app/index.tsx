import { Redirect } from 'expo-router';
import { useAuthStore } from '@/stores/auth-store';
import { LoadingState } from '@/components/shell/loading-state';

const roleRouteMap = {
  STUDENT: '/(student)/dashboard',
  PARENT: '/(parent)/dashboard',
  TEACHER: '/(teacher)/dashboard',
  SCHOOL: '/(school)/dashboard',
  SOLO: '/(solo)/dashboard',
  ADMIN: '/(school)/dashboard',
} as const;

export default function IndexScreen() {
  const hydrated = useAuthStore((s) => s.hydrated);
  const token = useAuthStore((s) => s.token);
  const role = useAuthStore((s) => s.role);

  if (!hydrated) return <LoadingState label="Preparing your dashboard..." />;
  if (!token || !role) return <Redirect href="/(auth)/welcome" />;
  return <Redirect href={roleRouteMap[role]} />;
}
