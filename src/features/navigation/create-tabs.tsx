import { Tabs } from 'expo-router';
import { BlurView } from 'expo-blur';
import { Platform } from 'react-native';
import { haptics } from '@/lib/haptics';
import { themeTokens, tokenToRgb } from '@/theme/tokens';
import { useThemeStore } from '@/stores/theme-store';

export function RoleTabs({ children }: { children: React.ReactNode }) {
  const mode = useThemeStore((s) => s.mode);
  const palette = themeTokens[mode];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tokenToRgb(palette.primary),
        tabBarInactiveTintColor: tokenToRgb(palette.mutedForeground),
        tabBarStyle: {
          height: 64,
          borderTopColor: tokenToRgb(palette.border),
          backgroundColor: tokenToRgb(palette.card),
        },
        tabBarBackground: Platform.OS === 'ios' ? () => <BlurView intensity={60} tint="default" style={{ flex: 1 }} /> : undefined,
      }}
      screenListeners={{ tabPress: () => { void haptics.tabSwitch(); } }}
    >
      {children}
    </Tabs>
  );
}
