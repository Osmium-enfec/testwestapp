import { Tabs } from 'expo-router';
import { ChartColumn, ClipboardList, CreditCard, House, User } from 'lucide-react-native';
import { RoleTabs } from '@/features/navigation/create-tabs';

export default function SoloLayout() {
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
        name="tests/index"
        options={{
          title: 'Tests',
          tabBarIcon: ({ color }) => <ClipboardList color={color} size={20} accessibilityLabel="Tests" />,
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          title: 'Analytics',
          tabBarIcon: ({ color }) => <ChartColumn color={color} size={20} accessibilityLabel="Analytics" />,
        }}
      />
      <Tabs.Screen
        name="pricing"
        options={{
          title: 'Pricing',
          tabBarIcon: ({ color }) => <CreditCard color={color} size={20} accessibilityLabel="Pricing" />,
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
