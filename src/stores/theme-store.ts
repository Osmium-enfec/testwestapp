import { create } from 'zustand';
import type { ThemeMode } from '@/theme/tokens';
export const useThemeStore = create<{mode: ThemeMode; toggle: () => void}>((set, get) => ({ mode: 'light', toggle: () => set({ mode: get().mode === 'light' ? 'dark' : 'light' }) }));
