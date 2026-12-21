import { useColorScheme } from 'react-native';

import { Palettes, type AppTheme } from '@/constants/Theme';

/** Returns the light or dark palette that matches the system appearance. */
export function useTheme(): AppTheme & { isDark: boolean } {
  const isDark = useColorScheme() !== 'light';
  return { ...(isDark ? Palettes.dark : Palettes.light), isDark };
}
