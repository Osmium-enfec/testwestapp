import { Tabs } from 'expo-router';
import { House, PlusCircle, School, User, Users } from 'lucide-react-native';
import { RoleTabs } from '@/features/navigation/create-tabs';

export default function TeacherLayout() {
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
        name="students"
        options={{
          title: 'Students',
          tabBarIcon: ({ color }) => <Users color={color} size={20} accessibilityLabel="Students" />,
        }}
      />
      <Tabs.Screen
        name="assignments"
        options={{
          title: 'Assignments',
          tabBarIcon: ({ color }) => <School color={color} size={20} accessibilityLabel="Assignments" />,
        }}
      />
      <Tabs.Screen
        name="create-test"
        options={{
          title: 'Create',
          tabBarIcon: ({ color }) => <PlusCircle color={color} size={20} accessibilityLabel="Create" />,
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
