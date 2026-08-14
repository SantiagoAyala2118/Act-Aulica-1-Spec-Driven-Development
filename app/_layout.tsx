import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        {/* Ruta para el detalle de un entrenamiento (T04) */}
        <Stack.Screen name="workout/[id]" options={{ title: 'Detalle' }} />
        {/* Ruta modal para registrar un nuevo entrenamiento (T05) */}
        <Stack.Screen name="log-workout" options={{ presentation: 'modal', title: 'Nuevo Entrenamiento' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
