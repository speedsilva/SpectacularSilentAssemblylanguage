import React, { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { TrackerProvider } from '@/context/TrackerContext';
import { SettingsProvider, useSettings } from '@/context/SettingsContext';
import { VocabProvider } from '@/context/VocabContext'; // 1. Imported VocabProvider
import { useColors } from '@/hooks/useColors';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  const { isDark } = useSettings();
  const colors = useColors();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack 
        screenOptions={{ 
          headerBackTitle: 'Back',
          // Global solid background removed so transparent modals can function properly
        }}
      >
        <Stack.Screen 
          name="(tabs)" 
          options={{ 
            headerShown: false, 
            contentStyle: { backgroundColor: colors.background } 
          }} 
        />

        <Stack.Screen 
          name="add-log" 
          options={{ 
            headerShown: false,
            animation: 'slide_from_bottom',
            contentStyle: { backgroundColor: colors.background }
          }} 
        />

        <Stack.Screen 
          name="settings" 
          options={{ 
            headerShown: false,
            presentation: 'transparentModal',
            animation: 'none',
            contentStyle: { backgroundColor: 'transparent' }
          }} 
        />

        <Stack.Screen 
          name="edit-log" 
          options={{ 
            headerShown: false,
            contentStyle: { backgroundColor: colors.background }
          }} 
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <ErrorBoundary>
          <QueryClientProvider client={queryClient}>
            <GestureHandlerRootView>
              <KeyboardProvider>
                <TrackerProvider>
                  {/* 2. Wrapped RootLayoutNav with VocabProvider */}
                  <VocabProvider> 
                    <RootLayoutNav />
                  </VocabProvider>
                </TrackerProvider>
              </KeyboardProvider>
            </GestureHandlerRootView>
          </QueryClientProvider>
        </ErrorBoundary>
      </SettingsProvider>
    </SafeAreaProvider>
  );
}