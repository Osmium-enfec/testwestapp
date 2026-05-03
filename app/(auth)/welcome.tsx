import { Image, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Text } from '@/components/ui/tw-text';
import { Button } from '@/components/ui/tw-button';

export default function WelcomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 justify-between px-6 pb-10 pt-6">
        <View className="flex-1 items-center justify-center">
          <Image
            source={require('../../assets/splash-icon.png')}
            accessibilityRole="image"
            accessibilityLabel="TestWest logo"
            resizeMode="contain"
            style={{ width: 220, height: 220 }}
          />
          <Text className="mt-8 text-center text-3xl font-bold tracking-tight text-slate-900">TestWest</Text>
          <Text className="mt-3 max-w-sm px-2 text-center text-base leading-6 text-slate-600">
            Sign in to practise and track assessments, or create an account to get started.
          </Text>
        </View>

        <View className="gap-3 pb-2">
          <Button className="min-h-[52px]" title="Log in" onPress={() => router.push('/(auth)/login')} />
          <Button
            className="min-h-[52px]"
            variant="outline"
            title="Register"
            onPress={() => router.push('/(auth)/role-select')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
