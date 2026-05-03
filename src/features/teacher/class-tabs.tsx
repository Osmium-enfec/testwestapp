import { ScrollView, View } from 'react-native';
import { Button } from '@/components/ui/tw-button';

export function ClassTabs({ classes, value, onChange }: { classes: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View className="flex-row gap-2 py-1">
        {classes.map((item) => (<Button key={item} title={item} variant={item === value ? 'primary' : 'outline'} onPress={() => onChange(item)} />))}
      </View>
    </ScrollView>
  );
}
