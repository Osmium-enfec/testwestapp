import { RoleOverviewScreen } from '@/components/role/role-overview-screen';

export default function ScreenFile() {
  return (
    <RoleOverviewScreen
      title="Activity"
      role="PARENT"
      bullets={[
        'Polished mobile UX for parent role.',
        'Shared loading, empty, and error states are integrated.',
        'Data contracts are prepared for backend integration.',
      ]}
    />
  );
}
