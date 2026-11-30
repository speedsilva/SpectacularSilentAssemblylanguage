import React, { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useSettings } from '@/context/SettingsContext';
import { Feather } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Tabs, router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TabBarProvider, useTabBarVisibility } from '@/context/TabBarContext';
import { VocabProvider } from '@/context/VocabContext';


function TabLayoutContent() {
  const colors = useColors();
  const { isDark } = useSettings();
  const insets = useSafeAreaInsets();
  const isIOS = Platform.OS === 'ios';
  const isWeb = Platform.OS === 'web';

  const { isTabBarVisible } = useTabBarVisibility();

  // Create an animated value: 1 means fully visible, 0 means hidden
  const tabAnim = useRef(new Animated.Value(1)).current;

  // Animate the value whenever the visibility state changes
  useEffect(() => {
    Animated.timing(tabAnim, {
      toValue: isTabBarVisible ? 1 : 0,
      duration: 250, // Smooth slide duration
      useNativeDriver: true,
    }).start();
  }, [isTabBarVisible, tabAnim]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Tabs
        safeAreaInsets={{ bottom: 0 }}
        screenOptions={{
          animation: 'fade',
          sceneStyle: { backgroundColor: colors.background },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.mutedForeground,
          headerShown: false,
          tabBarStyle: {
            position: 'absolute',
            // Animate opacity and Y-axis slide
            opacity: tabAnim,
            transform: [
              {
                translateY: tabAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [100, 0], // Slides down 100 pixels when hidden
                }),
              },
            ],
            bottom: isWeb ? 20 : Math.max(insets.bottom + 10, 20),
            left: 35, 
            right: 35,
            backgroundColor: isIOS ? 'transparent' : colors.card,
            borderRadius: 36,
            borderTopWidth: 0,
            borderWidth: isIOS ? 0 : 1,
            borderColor: colors.border,
            elevation: 8,
            height: 64,
            paddingBottom: 0, 
            paddingTop: 0,    
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
          },
          tabBarItemStyle: {
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 4,
          },
          tabBarLabelStyle: {
            fontFamily: 'Inter_600SemiBold',
            fontSize: 10,
            marginTop: 1,
          },
          tabBarBackground: () =>
            isIOS ? (
              <BlurView
                intensity={100}
                tint={isDark ? 'dark' : 'light'}
                style={[StyleSheet.absoluteFill, { borderRadius: 36, overflow: 'hidden' }]}
              />
            ) : null,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) =>
              isIOS ? <SymbolView name="house" tintColor={color} size={22} /> : <Feather name="home" size={20} color={color} />,
          }}
        />
        <Tabs.Screen
          name="activities"
          options={{
            title: 'Activities',
            tabBarIcon: ({ color }) =>
              isIOS ? <SymbolView name="list.bullet" tintColor={color} size={22} /> : <Feather name="list" size={20} color={color} />,
          }}
        />
        <Tabs.Screen
          name="stats"
          options={{
            title: 'Stats',
            tabBarIcon: ({ color }) =>
              isIOS ? <SymbolView name="chart.bar" tintColor={color} size={22} /> : <Feather name="bar-chart-2" size={20} color={color} />,
          }}
        />
        <Tabs.Screen
          name="vocab"
          options={{
            title: 'Vocab',
            tabBarIcon: ({ color }) =>
              isIOS ? <SymbolView name="book.closed" tintColor={color} size={22} /> : <Feather name="book-open" size={20} color={color} />,
          }}
        />

        <Tabs.Screen
          name="add-log-proxy"
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              router.push('/add-log');
            },
          }}
          options={{
            title: 'Log',
            tabBarIcon: () => (
              <View 
                style={{ 
                  backgroundColor: colors.primary, 
                  borderRadius: 14, 
                  width: 28, 
                  height: 28, 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  marginTop: 4
                }}
              >
                <Feather name="plus" size={18} color={colors.primaryForeground} />
              </View>
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

export default function TabLayout() {
  return (
    <VocabProvider>
      <TabBarProvider>
        <TabLayoutContent />
      </TabBarProvider>
    </VocabProvider>
  );
}