import { RoleOverviewScreen } from '@/components/role/role-overview-screen';

export default function ScreenFile() {
  return (
    <RoleOverviewScreen
      title="Profile"
      role="SCHOOL"
      bullets={[
        'Polished mobile UX for school role.',
        'Shared loading, empty, and error states are integrated.',
        'Data contracts are prepared for backend integration.',
      ]}
    />
  );
}
