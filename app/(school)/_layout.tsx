import { Tabs } from 'expo-router';
import { Building2, House, User, Users } from 'lucide-react-native';
import { RoleTabs } from '@/features/navigation/create-tabs';

export default function SchoolLayout() {
  return (
    <RoleTabs>
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <House color={color} size={20} accessibilityLabel="Dashboard" />,
        }}
      />
      <Tabs.Screen
        name="classes"
        options={{
          title: 'Classes',
          tabBarIcon: ({ color }) => <Building2 color={color} size={20} accessibilityLabel="Classes" />,
        }}
      />
      <Tabs.Screen
        name="teachers"
        options={{
          title: 'Teachers',
          tabBarIcon: ({ color }) => <Users color={color} size={20} accessibilityLabel="Teachers" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <User color={color} size={20} accessibilityLabel="Profile" />,
        }}
      />
    </RoleTabs>
  );
}
