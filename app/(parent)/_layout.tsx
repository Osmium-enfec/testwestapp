import { Tabs } from 'expo-router';
import { ClipboardList, House, User, Users } from 'lucide-react-native';
import { RoleTabs } from '@/features/navigation/create-tabs';

export default function ParentLayout() {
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
        name="children"
        options={{
          title: 'Children',
          tabBarIcon: ({ color }) => <Users color={color} size={20} accessibilityLabel="Children" />,
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: 'Activity',
          tabBarIcon: ({ color }) => <ClipboardList color={color} size={20} accessibilityLabel="Activity" />,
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
