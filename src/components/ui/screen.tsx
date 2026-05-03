import { SafeAreaView } from 'react-native-safe-area-context';
import { View, type ViewProps } from 'react-native';

export function Screen({ children, className = '', ...props }: ViewProps & { className?: string }) {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className={`flex-1 px-5 py-4 ${className}`} {...props}>
        {children}
      </View>
    </SafeAreaView>
  );
}
