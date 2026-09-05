import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { importedLogs, ImportedLog } from '@/data/importedLogs';
import { activityColors } from '@/constants/colors';

export type { ImportedLog };

export type ActivityType = keyof typeof activityColors;
export type ActivityMode = 'Active' | 'Freeflow' | 'Passive';

export interface NewLogInput {
  languageCode: string;
  activityTypes: ActivityType[];
  activityMode: ActivityMode;
  activityName: string;
  durationMinutes: number;
  note?: string;
}

interface TrackerContextValue {
  logs: ImportedLog[];
  isLoading: boolean;
  addLog: (input: NewLogInput) => void;
  updateLog: (id: string, input: NewLogInput) => void;
  removeLog: (id: string) => void;
}

const STORAGE_KEY = 'language-time-tracker-logs-v1';
const TrackerContext = createContext<TrackerContextValue | null>(null);

export const languageNames: Record<string, string> = {
  pt: 'Portuguese',
  es: 'Spanish',
  en: 'English',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  ja: 'Japanese',
  zh: 'Chinese',
  ko: 'Korean',
  nl: 'Dutch',
  other: 'Other',
};

export const languageColors: Record<string, string> = {
  pt: '#1C9A72',
  es: '#E2A62B',
  en: '#4A8FE7',
  fr: '#8765D8',
  de: '#F56B5D',
  it: '#D46192',
  ja: '#2FA789',
  zh: '#DE765A',
  ko: '#6887D6',
  nl: '#C98742',
  other: '#788493',
};

export function getLanguageName(code: string) {
  return languageNames[code] ?? code.toUpperCase();
}

export function getLanguageColor(code: string) {
  return languageColors[code] ?? languageColors.other;
}

export function getActivityType(activityName: string): ActivityType {
  const name = activityName.toLowerCase();
  if (name.includes('read') || name.includes('film')) return 'Reading';
  if (
    name.includes('listen') ||
    name.includes('audio') ||
    name.includes('podcast') ||
    name.includes('video')
  ) {
    return 'Listening';
  }
  if (
    name.includes('speak') ||
    name.includes('conversation') ||
    name.includes('talk') ||
    name.includes('chat')
  ) {
    return 'Speaking';
  }
  if (
    name.includes('vocab') ||
    name.includes('word') ||
    name.includes('anki') ||
    name.includes('flash')
  ) {
    return 'Vocabulary';
  }
  if (name.includes('grammar')) return 'Grammar';
  if (name.includes('writ')) return 'Writing';
  return 'Practice';
}

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getWeekStart(dateInput: Date | string) {
  const date =
    typeof dateInput === 'string'
      ? new Date(`${dateInput.slice(0, 10)}T12:00:00`)
      : new Date(dateInput);
  const day = date.getDay();
  const distanceFromMonday = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + distanceFromMonday);
  return toDateKey(date);
}

export function formatDuration(durationMs: number) {
  const minutes = Math.max(0, Math.round(durationMs / 60000));
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

export function formatCompactDuration(durationMs: number) {
  const minutes = Math.max(0, Math.round(durationMs / 60000));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
}

export function formatLogDate(dateKey: string) {
  const date = new Date(`${dateKey.slice(0, 10)}T12:00:00`);
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function formatWeekRange(weekStart: string) {
  const start = new Date(`${weekStart}T12:00:00`);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  const formatter = new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
  });
  return `${formatter.format(start)} – ${formatter.format(end)}`;
}

export function formatClock(time: string) {
  if (!time) return '';
  const date = time.includes('T') ? new Date(time) : null;
  if (date && !Number.isNaN(date.getTime())) {
    return date.toLocaleTimeString(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    });
  }
  return time.slice(0, 5);
}

export function TrackerProvider({ children }: { children: ReactNode }) {
  const [logs, setLogs] = useState<ImportedLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (!mounted) return;
        if (stored) {
          try {
            const parsed = JSON.parse(stored) as ImportedLog[];
            setLogs(Array.isArray(parsed) ? parsed : importedLogs);
          } catch {
            setLogs(importedLogs);
          }
        } else {
          setLogs(importedLogs);
        }
        setIsLoading(false);
      })
      .catch(() => {
        if (mounted) {
          setLogs(importedLogs);
          setIsLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!isLoading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(logs)).catch(() => undefined);
    }
  }, [isLoading, logs]);

  const addLog = useCallback((input: NewLogInput) => {
    const now = new Date();
    const start = new Date(now.getTime() - input.durationMinutes * 60000);
    const newLog: ImportedLog = {
      id: `manual-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      languageCode: input.languageCode,
      attributedDate: toDateKey(now),
      durationMs: Math.round(input.durationMinutes * 60000),
      startTime: start.toISOString(),
      activityName: input.activityName.trim() || input.activityTypes.join(' + ') || 'Language practice',
      nickname: 'Added today',
      note: input.note?.trim() ?? '',
      activityTypes: input.activityTypes,
      activityMode: input.activityMode,
    };
    setLogs((current) => [newLog, ...current]);
  }, []);

  const updateLog = useCallback((id: string, input: NewLogInput) => {
    setLogs((current) =>
      current.map((log) =>
        log.id === id
          ? {
              ...log,
              languageCode: input.languageCode,
              durationMs: Math.round(input.durationMinutes * 60000),
              activityName:
                input.activityName.trim() ||
                input.activityTypes.join(' + ') ||
                'Language practice',
              note: input.note?.trim() ?? '',
              activityTypes: input.activityTypes,
              activityMode: input.activityMode,
            }
          : log,
      ),
    );
  }, []);

  const removeLog = useCallback((id: string) => {
    setLogs((current) => current.filter((log) => log.id !== id));
  }, []);

  const value = useMemo(
    () => ({ logs, isLoading, addLog, updateLog, removeLog }),
    [addLog, isLoading, logs, removeLog, updateLog],
  );

  return <TrackerContext.Provider value={value}>{children}</TrackerContext.Provider>;
}

export function useTracker() {
  const context = useContext(TrackerContext);
  if (!context) throw new Error('useTracker must be used within TrackerProvider');
  return context;
}