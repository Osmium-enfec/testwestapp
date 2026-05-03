import { PropsWithChildren, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useColorScheme } from 'react-native';
import { tokenCssVariables } from '@/theme/nativewind.config';
import { useThemeStore } from '@/stores/theme-store';

const queryClient = new QueryClient();

export function Providers({ children }: PropsWithChildren) {
  const systemScheme = useColorScheme();
  const mode = useThemeStore((s) => s.mode);

  useEffect(() => {
    if (!systemScheme) return;
    useThemeStore.setState({ mode: systemScheme === 'dark' ? 'dark' : 'light' });
  }, [systemScheme]);

  return (
    <GestureHandlerRootView style={{ flex: 1, ...(tokenCssVariables(mode) as object) }}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </GestureHandlerRootView>
  );
}
