import '../global.css';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Providers } from '@/components/providers';
import { useAuthStore } from '@/stores/auth-store';

export default function RootLayout() {
  const bootstrap = useAuthStore((s) => s.bootstrap);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  return (
    <Providers>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(student)" />
        <Stack.Screen name="(parent)" />
        <Stack.Screen name="(teacher)" />
        <Stack.Screen name="(school)" />
        <Stack.Screen name="(solo)" />
        <Stack.Screen name="test/[id]/take" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
      </Stack>
    </Providers>
  );
}
