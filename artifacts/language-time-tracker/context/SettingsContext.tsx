import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { AccentKey } from '@/constants/colors';

export type ThemeMode = 'system' | 'light' | 'dark';

interface Settings {
  accent: AccentKey;
  themeMode: ThemeMode;
  milestoneTargetHours: number;
}

interface SettingsContextValue extends Settings {
  isDark: boolean;
  setAccent: (accent: AccentKey) => void;
  setThemeMode: (themeMode: ThemeMode) => void;
  setMilestoneTargetHours: (hours: number) => void;
}

const STORAGE_KEY = 'intrack-settings-v1';
const defaultSettings: Settings = {
  accent: 'coral',
  themeMode: 'system',
  milestoneTargetHours: 600,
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
              accent: parsed.accent && parsed.accent in { coral: 1, ocean: 1, violet: 1, mint: 1, amber: 1, rose: 1 }
                ? parsed.accent
                : defaultSettings.accent,
              themeMode: parsed.themeMode === 'light' || parsed.themeMode === 'dark' || parsed.themeMode === 'system'
                ? parsed.themeMode
                : defaultSettings.themeMode,
              milestoneTargetHours:
                typeof parsed.milestoneTargetHours === 'number' && parsed.milestoneTargetHours > 0
                  ? parsed.milestoneTargetHours
                  : defaultSettings.milestoneTargetHours,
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

  const setAccent = useCallback((accent: AccentKey) => {
    setSettings((current) => ({ ...current, accent }));
  }, []);

  const setThemeMode = useCallback((themeMode: ThemeMode) => {
    setSettings((current) => ({ ...current, themeMode }));
  }, []);

  const setMilestoneTargetHours = useCallback((hours: number) => {
    if (!Number.isFinite(hours) || hours <= 0) return;
    setSettings((current) => ({
      ...current,
      milestoneTargetHours: Math.min(100000, Math.round(hours)),
    }));
  }, []);

  const isDark = settings.themeMode === 'dark' || (settings.themeMode === 'system' && systemScheme === 'dark');
  const value = useMemo(
    () => ({ ...settings, isDark, setAccent, setThemeMode, setMilestoneTargetHours }),
    [isDark, setAccent, setMilestoneTargetHours, setThemeMode, settings],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
}