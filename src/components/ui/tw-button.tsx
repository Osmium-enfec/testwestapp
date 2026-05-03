import { Pressable, type PressableProps } from 'react-native';
import { Text } from './tw-text';

type Variant = 'primary' | 'secondary' | 'outline' | 'destructive';

const variantClass: Record<Variant, string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  outline: 'bg-transparent border border-border',
  destructive: 'bg-destructive',
};

export function Button({ title, className = '', variant = 'primary', ...props }: PressableProps & { title: string; className?: string; variant?: Variant }) {
  return (
    <Pressable className={`min-h-11 items-center justify-center rounded-2xl px-4 ${variantClass[variant]} ${className}`} {...props}>
      <Text className={`text-base font-semibold ${variant === 'outline' ? 'text-foreground' : 'text-primary-foreground'}`}>
        {title}
      </Text>
    </Pressable>
  );
}
