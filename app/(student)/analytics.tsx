import { RoleOverviewScreen } from '@/components/role/role-overview-screen';

export default function ScreenFile() {
  return (
    <RoleOverviewScreen
      title="Analytics"
      role="STUDENT"
      bullets={[
        'Polished mobile UX for student role.',
        'Shared loading, empty, and error states are integrated.',
        'Data contracts are prepared for backend integration.',
      ]}
    />
  );
}
