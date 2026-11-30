import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

export type ThemeMode = 'light' | 'dark' | 'midnight' | 'custom';

interface Settings {
  accent: string;
  themeMode: ThemeMode;
  milestoneTargetHours: number;
  customBg: string;
  customCard: string;
  customText: string;
}

interface SettingsContextValue extends Settings {
  isDark: boolean;
  setAccent: (accent: string) => void;
  setThemeMode: (themeMode: ThemeMode) => void;
  setMilestoneTargetHours: (hours: number) => void;
  setCustomThemeColors: (colors: { bg?: string; card?: string; text?: string }) => void;
}

const STORAGE_KEY = 'intrack-settings-v2';
const defaultSettings: Settings = {
  accent: 'coral',
  themeMode: 'dark',
  milestoneTargetHours: 600,
  customBg: '#000000',
  customCard: '#111111',
  customText: '#FFFFFF',
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored) {
          try {
            const parsed = JSON.parse(stored) as Partial<Settings>;
            setSettings({
              accent: parsed.accent || defaultSettings.accent,
              themeMode: ['light', 'dark', 'midnight', 'custom'].includes(parsed.themeMode as string)
                ? parsed.themeMode as ThemeMode
                : defaultSettings.themeMode,
              milestoneTargetHours: typeof parsed.milestoneTargetHours === 'number' && parsed.milestoneTargetHours > 0
                  ? parsed.milestoneTargetHours
                  : defaultSettings.milestoneTargetHours,
              customBg: parsed.customBg || defaultSettings.customBg,
              customCard: parsed.customCard || defaultSettings.customCard,
              customText: parsed.customText || defaultSettings.customText,
            });
          } catch {
            setSettings(defaultSettings);
          }
        }
        setIsLoaded(true);
      })
      .catch(() => setIsLoaded(true));
  }, []);

  useEffect(() => {
    if (isLoaded) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings)).catch(() => undefined);
  }, [isLoaded, settings]);

  const setAccent = useCallback((accent: string) => setSettings((current) => ({ ...current, accent })), []);
  const setThemeMode = useCallback((themeMode: ThemeMode) => setSettings((current) => ({ ...current, themeMode })), []);
  const setMilestoneTargetHours = useCallback((hours: number) => {
    if (Number.isFinite(hours) && hours > 0) setSettings((current) => ({ ...current, milestoneTargetHours: Math.min(100000, Math.round(hours)) }));
  }, []);
  const setCustomThemeColors = useCallback((colors: { bg?: string; card?: string; text?: string }) => {
    setSettings((current) => ({ ...current, customBg: colors.bg ?? current.customBg, customCard: colors.card ?? current.customCard, customText: colors.text ?? current.customText }));
  }, []);

  const isDark = settings.themeMode === 'dark' || settings.themeMode === 'midnight' || settings.themeMode === 'custom' || (settings.themeMode as any === 'system' && systemScheme === 'dark');
  const value = useMemo(
    () => ({ ...settings, isDark, setAccent, setThemeMode, setMilestoneTargetHours, setCustomThemeColors }),
    [isDark, setAccent, setMilestoneTargetHours, setThemeMode, setCustomThemeColors, settings],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
}